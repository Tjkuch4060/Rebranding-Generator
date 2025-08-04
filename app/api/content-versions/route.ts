import { NextRequest, NextResponse } from 'next/server';

interface ContentVersion {
  id: string;
  title: string;
  content: {
    [platform: string]: string;
  };
  analytics?: {
    readabilityScore: number;
    seoScore: number;
    wordCount: number;
  };
  metadata: {
    created: string;
    platform: string;
    tags: string[];
    description: string;
  };
}

// In a real application, this would be stored in a database
// For now, we'll use in-memory storage (will reset on server restart)
let contentVersions: ContentVersion[] = [];

export async function GET(request: NextRequest) {
  try {
    const url = new URL(request.url);
    const limit = parseInt(url.searchParams.get('limit') || '10');
    const platform = url.searchParams.get('platform');
    const search = url.searchParams.get('search');

    let filteredVersions = [...contentVersions];

    // Filter by platform
    if (platform) {
      filteredVersions = filteredVersions.filter(
        version => version.metadata.platform === platform
      );
    }

    // Search in title and description
    if (search) {
      const searchLower = search.toLowerCase();
      filteredVersions = filteredVersions.filter(
        version => 
          version.title.toLowerCase().includes(searchLower) ||
          version.metadata.description.toLowerCase().includes(searchLower) ||
          version.metadata.tags.some(tag => tag.toLowerCase().includes(searchLower))
      );
    }

    // Sort by creation date (newest first)
    filteredVersions.sort((a, b) => 
      new Date(b.metadata.created).getTime() - new Date(a.metadata.created).getTime()
    );

    // Limit results
    const limitedVersions = filteredVersions.slice(0, limit);

    return NextResponse.json({
      versions: limitedVersions,
      total: filteredVersions.length
    });

  } catch (error) {
    console.error('Error fetching content versions:', error);
    return NextResponse.json(
      { error: 'Failed to fetch content versions' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const { title, content, platform, tags = [], description = '' } = await request.json();

    if (!title || !content || !platform) {
      return NextResponse.json(
        { error: 'Title, content, and platform are required' },
        { status: 400 }
      );
    }

    // Generate analytics for the content
    let analytics;
    try {
      const analyticsResponse = await fetch(`${request.nextUrl.origin}/api/analytics`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
          content: typeof content === 'string' ? content : content[platform] || Object.values(content)[0],
          platform 
        }),
      });

      if (analyticsResponse.ok) {
        const analyticsData = await analyticsResponse.json();
        analytics = {
          readabilityScore: analyticsData.analytics.readabilityScore,
          seoScore: analyticsData.analytics.seoScore,
          wordCount: analyticsData.analytics.wordCount
        };
      }
    } catch (error) {
      console.warn('Failed to generate analytics for content version:', error);
    }

    const newVersion: ContentVersion = {
      id: `version_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      title,
      content: typeof content === 'string' ? { [platform]: content } : content,
      analytics,
      metadata: {
        created: new Date().toISOString(),
        platform,
        tags: Array.isArray(tags) ? tags : [],
        description
      }
    };

    contentVersions.unshift(newVersion);

    // Keep only the last 100 versions to prevent memory issues
    if (contentVersions.length > 100) {
      contentVersions = contentVersions.slice(0, 100);
    }

    return NextResponse.json({ 
      message: 'Content version saved successfully',
      version: newVersion 
    });

  } catch (error) {
    console.error('Error saving content version:', error);
    return NextResponse.json(
      { error: 'Failed to save content version' },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest) {
  try {
    const { id, title, tags, description } = await request.json();

    if (!id) {
      return NextResponse.json(
        { error: 'Version ID is required' },
        { status: 400 }
      );
    }

    const versionIndex = contentVersions.findIndex(v => v.id === id);
    
    if (versionIndex === -1) {
      return NextResponse.json(
        { error: 'Content version not found' },
        { status: 404 }
      );
    }

    // Update the version
    if (title) contentVersions[versionIndex].title = title;
    if (tags) contentVersions[versionIndex].metadata.tags = tags;
    if (description !== undefined) contentVersions[versionIndex].metadata.description = description;

    return NextResponse.json({
      message: 'Content version updated successfully',
      version: contentVersions[versionIndex]
    });

  } catch (error) {
    console.error('Error updating content version:', error);
    return NextResponse.json(
      { error: 'Failed to update content version' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const url = new URL(request.url);
    const id = url.searchParams.get('id');

    if (!id) {
      return NextResponse.json(
        { error: 'Version ID is required' },
        { status: 400 }
      );
    }

    const versionIndex = contentVersions.findIndex(v => v.id === id);
    
    if (versionIndex === -1) {
      return NextResponse.json(
        { error: 'Content version not found' },
        { status: 404 }
      );
    }

    contentVersions.splice(versionIndex, 1);

    return NextResponse.json({
      message: 'Content version deleted successfully'
    });

  } catch (error) {
    console.error('Error deleting content version:', error);
    return NextResponse.json(
      { error: 'Failed to delete content version' },
      { status: 500 }
    );
  }
}
