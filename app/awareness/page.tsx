'use client';

import { Sidebar } from '@/components/sidebar';
import { awarenessTopics } from '@/lib/data/index';
import { Button } from '@/components/ui/button';
import { AlertCircle, Shield, Lightbulb } from 'lucide-react';

export default function AwarenessPage() {
  return (
    <div className="flex min-h-screen">
      <Sidebar />

      <div className="flex-1 overflow-auto bg-background">
        {/* Header */}
        <div className="bg-card border-b border-border sticky top-0 z-10">
          <div className="px-6 py-4">
            <h1 className="text-lg font-bold mb-1">Cyber Awareness</h1>
            <p className="text-xs text-muted-foreground">Stay informed about the latest threats and best practices</p>
          </div>
        </div>

        <div className="p-6 max-w-7xl">
          {/* Featured Topics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            {[
              {
                icon: AlertCircle,
                title: 'Latest Threats',
                desc: 'Stay updated on emerging security threats',
                color: 'text-destructive',
                bgColor: 'bg-destructive/10',
              },
              {
                icon: Shield,
                title: 'Best Practices',
                desc: 'Learn security best practices and standards',
                color: 'text-green-500',
                bgColor: 'bg-green-500/10',
              },
              {
                icon: Lightbulb,
                title: 'Security Tips',
                desc: 'Quick tips to improve your security posture',
                color: 'text-secondary',
                bgColor: 'bg-secondary/10',
              },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <div key={i} className={`${item.bgColor} rounded-lg p-6 border border-border`}>
                  <Icon className={`w-8 h-8 ${item.color} mb-4`} />
                  <h3 className="font-semibold mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              );
            })}
          </div>

          {/* Awareness Topics */}
          <h2 className="text-xl font-bold mb-6">Awareness Topics</h2>
          <div className="space-y-4 mb-8">
            {awarenessTopics.map((topic) => (
              <div
                key={topic.id}
                className="bg-card rounded-lg border border-border overflow-hidden hover:border-primary transition-colors"
              >
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <div className="text-3xl mb-2">{topic.icon}</div>
                      <h3 className="text-lg font-semibold mb-2">{topic.title}</h3>
                      <p className="text-muted-foreground">{topic.description}</p>
                    </div>
                  </div>

                  {/* Examples or Content */}
                  {topic.examples && (
                    <div className="mt-4 p-4 bg-muted/50 rounded-lg">
                      <p className="text-sm font-semibold mb-2">Common Examples:</p>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        {topic.examples.map((example, idx) => (
                          <li key={idx}>• {example}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Tips */}
                  {topic.tips && (
                    <div className="mt-4 p-4 bg-green-500/10 rounded-lg border border-green-500/20">
                      <p className="text-sm font-semibold mb-2 text-green-400">Protection Tips:</p>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        {topic.tips.map((tip, idx) => (
                          <li key={idx}>✓ {tip}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Recommendations */}
                  {topic.recommendations && (
                    <div className="mt-4 p-4 bg-secondary/10 rounded-lg border border-secondary/20">
                      <p className="text-sm font-semibold mb-2 text-secondary">Recommendations:</p>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        {topic.recommendations.map((rec, idx) => (
                          <li key={idx}>• {rec}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="mt-4">
                    <Button size="sm">Learn More</Button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Quick Tips */}
          <h2 className="text-xl font-bold mb-6">Daily Security Checklist</h2>
          <div className="bg-card rounded-lg p-6 border border-border">
            <div className="space-y-3">
              {[
                'Check if your software is up to date',
                'Review recent account activity',
                'Verify no suspicious emails',
                'Keep backup of important files',
                'Use strong, unique passwords',
              ].map((item, i) => (
                <label key={i} className="flex items-center gap-3 cursor-pointer">
                  <input type="checkbox" className="w-5 h-5 rounded" />
                  <span className="text-sm">{item}</span>
                </label>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
