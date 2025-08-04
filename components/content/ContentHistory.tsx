'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { 
  History, 
  Search, 
  Save, 
  Eye, 
  Download, 
  Trash2, 
  Edit3, 
  Calendar,
  BarChart3,
  TrendingUp,
  BookOpen,
  Tag,
  Filter,
  Plus,
  Loader2
} from 'lucide-react';
import { format } from 'date-fns';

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

interface ContentHistoryProps {
  onLoadVersion?: (version: ContentVersion) => void;
  currentContent?: { [platform: string]: string };
  currentPlatform?: string;
}

const SaveContentDialog = ({ 
  onSave, 
  content, 
  platform 
}: { 
  onSave: (data: any) => void;
  content?: { [platform: string]: string };
  platform?: string;
}) => {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [tags, setTags] = useState('');
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    if (!title.trim()) return;

    setSaving(true);
    try {
      await onSave({
        title: title.trim(),
        description: description.trim(),
        tags: tags.split(',').map(tag => tag.trim()).filter(tag => tag.length > 0),
        content,
        platform: platform || 'amazon'
      });
      
      setOpen(false);
      setTitle('');
      setDescription('');
      setTags('');
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="w-full">
          <Save className="h-4 w-4 mr-2" />
          Save Current Version
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Save Content Version</DialogTitle>
          <DialogDescription>
            Save the current content as a new version for future reference.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="title" className="text-right">
              Title
            </Label>
            <Input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="col-span-3"
              placeholder="e.g., Final Draft v1"
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="description" className="text-right">
              Description
            </Label>
            <Textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="col-span-3"
              placeholder="Brief description of this version..."
              rows={3}
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="tags" className="text-right">
              Tags
            </Label>
            <Input
              id="tags"
              value={tags}
              onChange={(e) => setTags(e.target.value)}
              className="col-span-3"
              placeholder="tag1, tag2, tag3"
            />
          </div>
        </div>
        <div className="flex justify-end space-x-2">
          <Button variant="outline" onClick={() => setOpen(false)}>
            Cancel
          </Button>
          <Button onClick={handleSave} disabled={!title.trim() || saving}>
            {saving && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
            Save Version
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

const VersionCard = ({ 
  version, 
  onLoad, 
  onDelete, 
  onPreview 
}: { 
  version: ContentVersion;
  onLoad: (version: ContentVersion) => void;
  onDelete: (id: string) => void;
  onPreview: (version: ContentVersion) => void;
}) => {
  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    if (score >= 40) return 'text-orange-600';
    return 'text-red-600';
  };

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <CardTitle className="text-lg">{version.title}</CardTitle>
            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <Calendar className="h-3 w-3" />
              <span>{format(new Date(version.metadata.created), 'MMM d, yyyy')}</span>
              <Badge variant="outline" className="ml-2">
                {version.metadata.platform}
              </Badge>
            </div>
          </div>
          <div className="flex space-x-1">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onPreview(version)}
            >
              <Eye className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onDelete(version.id)}
              className="text-red-600 hover:text-red-700"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        {version.metadata.description && (
          <p className="text-sm text-muted-foreground">
            {version.metadata.description}
          </p>
        )}
        
        {version.analytics && (
          <div className="flex space-x-4 text-xs">
            <div className="flex items-center space-x-1">
              <BookOpen className="h-3 w-3" />
              <span>{version.analytics.wordCount} words</span>
            </div>
            <div className="flex items-center space-x-1">
              <Eye className="h-3 w-3" />
              <span className={getScoreColor(version.analytics.readabilityScore)}>
                {Math.round(version.analytics.readabilityScore)}% readable
              </span>
            </div>
            <div className="flex items-center space-x-1">
              <TrendingUp className="h-3 w-3" />
              <span className={getScoreColor(version.analytics.seoScore)}>
                {Math.round(version.analytics.seoScore)}% SEO
              </span>
            </div>
          </div>
        )}

        {version.metadata.tags.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {version.metadata.tags.map((tag, index) => (
              <Badge key={index} variant="secondary" className="text-xs">
                {tag}
              </Badge>
            ))}
          </div>
        )}

        <Button
          onClick={() => onLoad(version)}
          className="w-full"
          size="sm"
        >
          Load This Version
        </Button>
      </CardContent>
    </Card>
  );
};

export default function ContentHistory({ onLoadVersion, currentContent, currentPlatform }: ContentHistoryProps) {
  const [versions, setVersions] = useState<ContentVersion[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [platformFilter, setPlatformFilter] = useState('');
  const [previewVersion, setPreviewVersion] = useState<ContentVersion | null>(null);

  const fetchVersions = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (searchQuery) params.set('search', searchQuery);
      if (platformFilter) params.set('platform', platformFilter);
      params.set('limit', '20');

      const response = await fetch(`/api/content-versions?${params}`);
      if (response.ok) {
        const data = await response.json();
        setVersions(data.versions);
      }
    } catch (error) {
      console.error('Failed to fetch versions:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVersions();
  }, [searchQuery, platformFilter]);

  const handleSaveVersion = async (data: any) => {
    try {
      const response = await fetch('/api/content-versions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        fetchVersions(); // Refresh the list
      }
    } catch (error) {
      console.error('Failed to save version:', error);
    }
  };

  const handleDeleteVersion = async (id: string) => {
    if (!confirm('Are you sure you want to delete this version?')) return;

    try {
      const response = await fetch(`/api/content-versions?id=${id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        fetchVersions(); // Refresh the list
      }
    } catch (error) {
      console.error('Failed to delete version:', error);
    }
  };

  const handleLoadVersion = (version: ContentVersion) => {
    if (onLoadVersion) {
      onLoadVersion(version);
    }
  };

  const uniquePlatforms = Array.from(new Set(versions.map(v => v.metadata.platform)));

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <History className="h-5 w-5" />
          <h2 className="text-xl font-semibold">Content History</h2>
        </div>
        {currentContent && (
          <SaveContentDialog
            onSave={handleSaveVersion}
            content={currentContent}
            platform={currentPlatform}
          />
        )}
      </div>

      {/* Search and Filters */}
      <div className="flex space-x-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search versions..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <select
          value={platformFilter}
          onChange={(e) => setPlatformFilter(e.target.value)}
          className="px-3 py-2 border rounded-md text-sm"
        >
          <option value="">All Platforms</option>
          {uniquePlatforms.map(platform => (
            <option key={platform} value={platform}>
              {platform.charAt(0).toUpperCase() + platform.slice(1)}
            </option>
          ))}
        </select>
      </div>

      {/* Versions Grid */}
      {loading ? (
        <div className="flex justify-center py-8">
          <Loader2 className="h-6 w-6 animate-spin" />
        </div>
      ) : versions.length === 0 ? (
        <Card>
          <CardContent className="p-8 text-center">
            <History className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
            <h3 className="text-lg font-medium mb-2">No Saved Versions</h3>
            <p className="text-muted-foreground mb-4">
              {searchQuery || platformFilter 
                ? "No versions match your search criteria." 
                : "Save your content versions to access them later."
              }
            </p>
            {currentContent && (
              <SaveContentDialog
                onSave={handleSaveVersion}
                content={currentContent}
                platform={currentPlatform}
              />
            )}
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {versions.map((version) => (
            <VersionCard
              key={version.id}
              version={version}
              onLoad={handleLoadVersion}
              onDelete={handleDeleteVersion}
              onPreview={setPreviewVersion}
            />
          ))}
        </div>
      )}

      {/* Preview Dialog */}
      <Dialog open={!!previewVersion} onOpenChange={() => setPreviewVersion(null)}>
        <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{previewVersion?.title}</DialogTitle>
            <DialogDescription>
              Created on {previewVersion && format(new Date(previewVersion.metadata.created), 'MMMM d, yyyy')}
            </DialogDescription>
          </DialogHeader>
          {previewVersion && (
            <div className="space-y-4">
              {previewVersion.metadata.description && (
                <div>
                  <h4 className="font-medium mb-2">Description</h4>
                  <p className="text-sm text-muted-foreground">
                    {previewVersion.metadata.description}
                  </p>
                </div>
              )}
              
              <Tabs defaultValue={Object.keys(previewVersion.content)[0]}>
                <TabsList>
                  {Object.keys(previewVersion.content).map(platform => (
                    <TabsTrigger key={platform} value={platform}>
                      {platform.charAt(0).toUpperCase() + platform.slice(1)}
                    </TabsTrigger>
                  ))}
                </TabsList>
                {Object.entries(previewVersion.content).map(([platform, content]) => (
                  <TabsContent key={platform} value={platform}>
                    <div className="bg-muted p-4 rounded-lg max-h-96 overflow-y-auto">
                      <pre className="whitespace-pre-wrap text-sm">{content}</pre>
                    </div>
                  </TabsContent>
                ))}
              </Tabs>

              <div className="flex justify-end space-x-2">
                <Button
                  variant="outline"
                  onClick={() => setPreviewVersion(null)}
                >
                  Close
                </Button>
                <Button
                  onClick={() => {
                    handleLoadVersion(previewVersion);
                    setPreviewVersion(null);
                  }}
                >
                  Load This Version
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
