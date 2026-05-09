'use client';

import { Sidebar } from '@/components/sidebar';
import { newsItems } from '@/lib/data/index';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Newspaper, TrendingUp, AlertTriangle } from 'lucide-react';

export default function NewsPage() {
  return (
    <div className="flex min-h-screen">
      <Sidebar />

      <div className="flex-1 overflow-auto bg-background">
        {/* Header */}
        <div className="bg-card border-b border-border sticky top-0 z-10">
          <div className="px-6 py-4">
            <h1 className="text-lg font-bold mb-1">Cyber News</h1>
            <p className="text-xs text-muted-foreground">Latest updates from the world of cybersecurity</p>
          </div>
        </div>

        <div className="p-6 max-w-7xl">
          {/* Featured News */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-bold">Featured News</h2>
              <a href="#" className="text-xs text-primary hover:underline">View All</a>
            </div>
            <div className="bg-gradient-to-r from-primary/20 to-secondary/20 rounded-lg border border-border p-6 mb-6">
              <div className="flex items-start gap-4">
                <AlertTriangle className="w-8 h-8 text-destructive flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-lg font-semibold mb-2">Critical Zero-Day Discovered in Apache</h3>
                  <p className="text-muted-foreground mb-4">
                    A critical security vulnerability has been discovered in Apache web servers affecting versions 2.4.49 and earlier. This vulnerability allows remote code execution without authentication.
                  </p>
                  <div className="flex gap-2">
                    <Badge className="bg-destructive/20 text-destructive border-destructive/50">Critical</Badge>
                    <Badge variant="outline">Security News</Badge>
                    <span className="text-xs text-muted-foreground">2 hours ago</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* News Categories */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            {[
              { icon: TrendingUp, label: 'Top Stories', count: 12 },
              { icon: AlertTriangle, label: 'Security Threats', count: 8 },
              { icon: Newspaper, label: 'All News', count: 24 },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <button key={i} className="bg-card rounded-lg p-4 border border-border hover:border-primary transition-colors text-left">
                  <Icon className="w-6 h-6 text-primary mb-2" />
                  <p className="font-semibold">{item.label}</p>
                  <p className="text-sm text-muted-foreground">{item.count} articles</p>
                </button>
              );
            })}
          </div>

          {/* News Items */}
          <h2 className="text-lg font-bold mb-4">Latest News</h2>
          <div className="space-y-4">
            {newsItems.map((news) => (
              <div
                key={news.id}
                className="bg-card rounded-lg border border-border p-6 hover:border-primary transition-colors cursor-pointer"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <Badge
                        variant="outline"
                        className={
                          news.severity === 'Critical'
                            ? 'bg-destructive/10 text-destructive border-destructive/50'
                            : 'bg-primary/10 text-primary border-primary/50'
                        }
                      >
                        {news.severity}
                      </Badge>
                      <Badge variant="outline">{news.category}</Badge>
                      <span className="text-xs text-muted-foreground ml-auto">{news.date}</span>
                    </div>
                    <h3 className="text-lg font-semibold mb-2">{news.title}</h3>
                    <p className="text-muted-foreground text-sm mb-4">{news.description}</p>
                    <Button variant="ghost" size="sm" className="gap-2">
                      Read Full Article
                      <span>→</span>
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* More News */}
          <div className="text-center mt-8">
            <Button variant="outline">Load More News</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
