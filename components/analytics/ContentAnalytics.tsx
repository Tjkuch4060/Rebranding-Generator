'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  BarChart3, 
  TrendingUp, 
  Eye, 
  Target, 
  AlertCircle, 
  CheckCircle2,
  Loader2,
  RefreshCw
} from 'lucide-react';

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

interface ContentAnalyticsProps {
  content: string;
  platform?: string;
}

const ScoreCard = ({ 
  title, 
  score, 
  icon: Icon, 
  description, 
  color = 'blue' 
}: {
  title: string;
  score: number;
  icon: React.ElementType;
  description: string;
  color?: 'blue' | 'green' | 'yellow' | 'red';
}) => {
  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    if (score >= 40) return 'text-orange-600';
    return 'text-red-600';
  };

  const getProgressColor = (score: number) => {
    if (score >= 80) return 'bg-green-500';
    if (score >= 60) return 'bg-yellow-500';
    if (score >= 40) return 'bg-orange-500';
    return 'bg-red-500';
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <Icon className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold mb-2">
          <span className={getScoreColor(score)}>{Math.round(score)}</span>
          <span className="text-sm text-muted-foreground ml-1">/ 100</span>
        </div>
        <Progress value={score} className="mb-2" />
        <p className="text-xs text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  );
};

const KeywordChart = ({ keywords }: { keywords: { [key: string]: number } }) => {
  const sortedKeywords = Object.entries(keywords)
    .sort(([,a], [,b]) => b - a)
    .slice(0, 5);

  return (
    <div className="space-y-3">
      {sortedKeywords.map(([keyword, density]) => (
        <div key={keyword} className="flex items-center space-x-3">
          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium text-gray-900 dark:text-gray-100 truncate">
              {keyword}
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-20">
              <Progress value={density * 10} className="h-2" />
            </div>
            <span className="text-xs text-muted-foreground min-w-[3rem] text-right">
              {density.toFixed(1)}%
            </span>
          </div>
        </div>
      ))}
    </div>
  );
};

const PlatformOptimization = ({ 
  scores 
}: { 
  scores: { amazon: number; etsy: number; shopify: number } 
}) => {
  const platforms = [
    { name: 'Amazon KDP', key: 'amazon', color: 'bg-orange-500' },
    { name: 'Etsy', key: 'etsy', color: 'bg-orange-600' },
    { name: 'Shopify', key: 'shopify', color: 'bg-green-600' }
  ];

  return (
    <div className="space-y-4">
      {platforms.map(({ name, key, color }) => (
        <div key={key} className="space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-sm font-medium">{name}</span>
            <span className="text-sm text-muted-foreground">
              {Math.round(scores[key as keyof typeof scores])}%
            </span>
          </div>
          <Progress 
            value={scores[key as keyof typeof scores]} 
            className="h-2"
          />
        </div>
      ))}
    </div>
  );
};

export default function ContentAnalytics({ content, platform }: ContentAnalyticsProps) {
  const [analytics, setAnalytics] = useState<ContentAnalytics | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const analyzeContent = async () => {
    if (!content || content.trim().length === 0) {
      setError('No content to analyze');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/analytics', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ content, platform }),
      });

      if (!response.ok) {
        throw new Error('Failed to analyze content');
      }

      const data = await response.json();
      setAnalytics(data.analytics);
    } catch (err) {
      setError('Failed to analyze content. Please try again.');
      console.error('Analytics error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (content && content.trim().length > 0) {
      analyzeContent();
    }
  }, [content, platform]);

  if (loading) {
    return (
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-center space-x-2">
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>Analyzing content...</span>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (error) {
    return (
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2 text-red-600">
              <AlertCircle className="h-4 w-4" />
              <span>{error}</span>
            </div>
            <Button onClick={analyzeContent} variant="outline" size="sm">
              <RefreshCw className="h-4 w-4 mr-2" />
              Retry
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!analytics) {
    return (
      <Card>
        <CardContent className="p-6">
          <div className="text-center text-muted-foreground">
            <BarChart3 className="h-8 w-8 mx-auto mb-2" />
            <p>Generate or paste content to see analytics</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <ScoreCard
          title="Readability Score"
          score={analytics.readabilityScore}
          icon={Eye}
          description="How easy your content is to read"
        />
        <ScoreCard
          title="SEO Score"
          score={analytics.seoScore}
          icon={TrendingUp}
          description="Search engine optimization rating"
        />
        <ScoreCard
          title="Word Count"
          score={Math.min(100, (analytics.wordCount / 1000) * 100)}
          icon={BarChart3}
          description={`${analytics.wordCount} words total`}
        />
        <ScoreCard
          title="Avg Words/Sentence"
          score={Math.max(0, 100 - (analytics.avgWordsPerSentence - 15) * 5)}
          icon={Target}
          description={`${Math.round(analytics.avgWordsPerSentence)} words per sentence`}
        />
      </div>

      {/* Detailed Analytics */}
      <Tabs defaultValue="keywords" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="keywords">Keywords</TabsTrigger>
          <TabsTrigger value="platforms">Platform Optimization</TabsTrigger>
          <TabsTrigger value="suggestions">Suggestions</TabsTrigger>
        </TabsList>

        <TabsContent value="keywords" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Top Keywords</CardTitle>
              <CardDescription>
                Most frequent keywords and their density in your content
              </CardDescription>
            </CardHeader>
            <CardContent>
              <KeywordChart keywords={analytics.keywordDensity} />
            </CardContent>
          </Card>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Card>
              <CardContent className="p-4">
                <div className="text-2xl font-bold">{analytics.wordCount}</div>
                <p className="text-xs text-muted-foreground">Total Words</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="text-2xl font-bold">{analytics.sentenceCount}</div>
                <p className="text-xs text-muted-foreground">Sentences</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="text-2xl font-bold">{analytics.paragraphCount}</div>
                <p className="text-xs text-muted-foreground">Paragraphs</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="text-2xl font-bold">
                  {Math.round(analytics.avgWordsPerSentence)}
                </div>
                <p className="text-xs text-muted-foreground">Avg Words/Sentence</p>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="platforms" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Platform Optimization</CardTitle>
              <CardDescription>
                How well your content is optimized for different platforms
              </CardDescription>
            </CardHeader>
            <CardContent>
              <PlatformOptimization scores={analytics.platformOptimization} />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="suggestions" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Improvement Suggestions</CardTitle>
              <CardDescription>
                Recommendations to enhance your content
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {analytics.suggestions.length > 0 ? (
                  analytics.suggestions.map((suggestion, index) => (
                    <div key={index} className="flex items-start space-x-3 p-3 bg-blue-50 dark:bg-blue-950/20 rounded-lg">
                      <AlertCircle className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                      <p className="text-sm text-blue-800 dark:text-blue-200">{suggestion}</p>
                    </div>
                  ))
                ) : (
                  <div className="flex items-center space-x-3 p-3 bg-green-50 dark:bg-green-950/20 rounded-lg">
                    <CheckCircle2 className="h-4 w-4 text-green-600" />
                    <p className="text-sm text-green-800 dark:text-green-200">
                      Great job! Your content looks well-optimized.
                    </p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Refresh Button */}
      <div className="flex justify-center">
        <Button onClick={analyzeContent} variant="outline" disabled={loading}>
          <RefreshCw className={`h-4 w-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
          Refresh Analysis
        </Button>
      </div>
    </div>
  );
}
