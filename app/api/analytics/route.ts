import { NextRequest, NextResponse } from 'next/server';

interface ContentAnalytics {
  readabilityScore: number;
  wordCount: number;
  sentenceCount: number;
  paragraphCount: number;
  avgWordsPerSentence: number;
  keywordDensity: { [key: string]: number };
  seoScore: number;
  platformOptimization: {
    amazon: number;
    etsy: number;
    shopify: number;
  };
  suggestions: string[];
}

function calculateReadabilityScore(content: string): number {
  const sentences = content.split(/[.!?]+/).filter(s => s.trim().length > 0);
  const words = content.split(/\s+/).filter(w => w.length > 0);
  const syllables = words.reduce((count, word) => {
    return count + countSyllables(word);
  }, 0);

  if (sentences.length === 0 || words.length === 0) return 0;

  // Flesch Reading Ease Score
  const avgSentenceLength = words.length / sentences.length;
  const avgSyllablesPerWord = syllables / words.length;
  
  const score = 206.835 - (1.015 * avgSentenceLength) - (84.6 * avgSyllablesPerWord);
  return Math.max(0, Math.min(100, score));
}

function countSyllables(word: string): number {
  const vowels = 'aeiouy';
  let count = 0;
  let previousWasVowel = false;
  
  for (let i = 0; i < word.length; i++) {
    const isVowel = vowels.includes(word[i].toLowerCase());
    if (isVowel && !previousWasVowel) {
      count++;
    }
    previousWasVowel = isVowel;
  }
  
  // Handle silent 'e' at the end
  if (word.endsWith('e') && count > 1) {
    count--;
  }
  
  return Math.max(1, count);
}

function extractKeywords(content: string): { [key: string]: number } {
  const words = content.toLowerCase()
    .replace(/[^\w\s]/g, ' ')
    .split(/\s+/)
    .filter(word => word.length > 3);
  
  const stopWords = new Set([
    'the', 'and', 'for', 'are', 'but', 'not', 'you', 'all', 'can', 'had', 'her', 'was', 'one', 'our', 'out', 'day', 'get', 'has', 'him', 'how', 'man', 'new', 'now', 'old', 'see', 'two', 'way', 'who', 'boy', 'did', 'its', 'let', 'put', 'say', 'she', 'too', 'use'
  ]);
  
  const wordCount: { [key: string]: number } = {};
  
  words.forEach(word => {
    if (!stopWords.has(word)) {
      wordCount[word] = (wordCount[word] || 0) + 1;
    }
  });
  
  // Return top 10 keywords with their density
  const totalWords = words.length;
  const sortedWords = Object.entries(wordCount)
    .sort(([,a], [,b]) => b - a)
    .slice(0, 10);
  
  const keywordDensity: { [key: string]: number } = {};
  sortedWords.forEach(([word, count]) => {
    keywordDensity[word] = (count / totalWords) * 100;
  });
  
  return keywordDensity;
}

function calculateSEOScore(content: string, keywords: { [key: string]: number }): number {
  let score = 0;
  
  // Check content length (300-2000 words is optimal)
  const wordCount = content.split(/\s+/).length;
  if (wordCount >= 300 && wordCount <= 2000) {
    score += 25;
  } else if (wordCount >= 200) {
    score += 15;
  }
  
  // Check keyword density (2-3% is optimal)
  const topKeywordDensity = Math.max(...Object.values(keywords));
  if (topKeywordDensity >= 2 && topKeywordDensity <= 3) {
    score += 25;
  } else if (topKeywordDensity >= 1 && topKeywordDensity <= 5) {
    score += 15;
  }
  
  // Check for headers (basic check for structure)
  const hasHeaders = /^#+\s/m.test(content) || /<h[1-6]>/i.test(content);
  if (hasHeaders) score += 20;
  
  // Check for bullet points or lists
  const hasLists = /^\s*[-*+]\s/m.test(content) || /^\s*\d+\.\s/m.test(content);
  if (hasLists) score += 15;
  
  // Check readability
  const readability = calculateReadabilityScore(content);
  if (readability >= 60) {
    score += 15;
  } else if (readability >= 30) {
    score += 10;
  }
  
  return Math.min(100, score);
}

function calculatePlatformOptimization(content: string): { amazon: number; etsy: number; shopify: number } {
  const lowerContent = content.toLowerCase();
  
  // Amazon KDP optimization
  let amazonScore = 0;
  const amazonKeywords = ['benefits', 'practical', 'step-by-step', 'guide', 'learn', 'master', 'complete', 'ultimate'];
  amazonKeywords.forEach(keyword => {
    if (lowerContent.includes(keyword)) amazonScore += 12.5;
  });
  
  // Etsy optimization
  let etsyScore = 0;
  const etsyKeywords = ['unique', 'handmade', 'creative', 'diy', 'craft', 'personalized', 'custom', 'artisan'];
  etsyKeywords.forEach(keyword => {
    if (lowerContent.includes(keyword)) etsyScore += 12.5;
  });
  
  // Shopify optimization
  let shopifyScore = 0;
  const shopifyKeywords = ['quality', 'premium', 'professional', 'business', 'solution', 'effective', 'proven', 'results'];
  shopifyKeywords.forEach(keyword => {
    if (lowerContent.includes(keyword)) shopifyScore += 12.5;
  });
  
  return {
    amazon: Math.min(100, amazonScore),
    etsy: Math.min(100, etsyScore),
    shopify: Math.min(100, shopifyScore)
  };
}

function generateSuggestions(analytics: ContentAnalytics): string[] {
  const suggestions: string[] = [];
  
  if (analytics.readabilityScore < 30) {
    suggestions.push("Consider using shorter sentences and simpler words to improve readability.");
  }
  
  if (analytics.wordCount < 300) {
    suggestions.push("Content is quite short. Consider adding more detailed information to improve SEO.");
  } else if (analytics.wordCount > 2000) {
    suggestions.push("Content is quite long. Consider breaking it into sections or multiple pieces.");
  }
  
  if (analytics.avgWordsPerSentence > 25) {
    suggestions.push("Try to keep sentences shorter (under 20 words) for better readability.");
  }
  
  const topKeywordDensity = Math.max(...Object.values(analytics.keywordDensity));
  if (topKeywordDensity > 5) {
    suggestions.push("Keyword density is high. Vary your vocabulary to avoid over-optimization.");
  } else if (topKeywordDensity < 1) {
    suggestions.push("Consider using your main keywords more frequently throughout the content.");
  }
  
  if (analytics.seoScore < 50) {
    suggestions.push("Add headers, bullet points, and structure to improve SEO score.");
  }
  
  // Platform-specific suggestions
  const platformScores = analytics.platformOptimization;
  if (Math.max(...Object.values(platformScores)) < 50) {
    suggestions.push("Consider adding platform-specific keywords to better optimize for your target marketplace.");
  }
  
  return suggestions;
}

export async function POST(request: NextRequest) {
  try {
    const { content, platform } = await request.json();
    
    if (!content) {
      return NextResponse.json(
        { error: 'Content is required' },
        { status: 400 }
      );
    }
    
    const sentences = content.split(/[.!?]+/).filter((s: string) => s.trim().length > 0);
    const words = content.split(/\s+/).filter((w: string) => w.length > 0);
    const paragraphs = content.split(/\n\s*\n/).filter((p: string) => p.trim().length > 0);
    
    const analytics: ContentAnalytics = {
      readabilityScore: calculateReadabilityScore(content),
      wordCount: words.length,
      sentenceCount: sentences.length,
      paragraphCount: paragraphs.length,
      avgWordsPerSentence: sentences.length > 0 ? words.length / sentences.length : 0,
      keywordDensity: extractKeywords(content),
      seoScore: 0, // Will be calculated after keywords
      platformOptimization: calculatePlatformOptimization(content),
      suggestions: []
    };
    
    analytics.seoScore = calculateSEOScore(content, analytics.keywordDensity);
    analytics.suggestions = generateSuggestions(analytics);
    
    return NextResponse.json({ analytics });
    
  } catch (error) {
    console.error('Analytics API error:', error);
    return NextResponse.json(
      { error: 'Failed to analyze content' },
      { status: 500 }
    );
  }
}
