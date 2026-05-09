'use client';

import { Sidebar } from '@/components/sidebar';
import { labs } from '@/lib/data/index';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Beaker, Play, CheckCircle2 } from 'lucide-react';

export default function LabsPage() {
  return (
    <div className="flex min-h-screen">
      <Sidebar />

      <div className="flex-1 overflow-auto bg-background">
        {/* Header */}
        <div className="bg-card border-b border-border sticky top-0 z-10">
          <div className="px-6 py-4">
            <h1 className="text-lg font-bold mb-1">Practice Labs</h1>
            <p className="text-xs text-muted-foreground">Hands-on labs and challenges to improve your skills</p>
          </div>
        </div>

        <div className="p-6 max-w-7xl">
          {/* Lab Categories */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-3 mb-8">
            {[
              { label: 'All Labs', count: 24, icon: Beaker },
              { label: 'CTF Challenges', count: 8, icon: Beaker },
              { label: 'Skill Practice', count: 12, icon: Beaker },
              { label: 'Beginner', count: 6, icon: Beaker },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <button key={i} className="bg-card rounded-lg p-4 border border-border hover:border-primary transition-colors">
                  <Icon className="w-6 h-6 text-primary mb-2" />
                  <p className="font-semibold text-sm">{item.label}</p>
                  <p className="text-xs text-muted-foreground">{item.count} available</p>
                </button>
              );
            })}
          </div>

          {/* All Labs */}
          <h2 className="text-lg font-bold mb-4">Available Labs</h2>
          <div className="space-y-4">
            {labs.map((lab) => (
              <div
                key={lab.id}
                className="bg-card rounded-lg border border-border p-6 hover:border-primary transition-colors"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-lg font-semibold">{lab.title}</h3>
                      <Badge
                        variant="outline"
                        className={
                          lab.difficulty === 'Beginner'
                            ? 'bg-green-500/10 text-green-400 border-green-500/30'
                            : lab.difficulty === 'Intermediate'
                              ? 'bg-amber-500/10 text-amber-400 border-amber-500/30'
                              : 'bg-destructive/10 text-destructive border-destructive/30'
                        }
                      >
                        {lab.difficulty}
                      </Badge>
                    </div>
                    <p className="text-muted-foreground text-sm mb-3">{lab.description}</p>

                    {/* Lab Stats */}
                    <div className="flex flex-wrap gap-4 text-sm">
                      <span className="text-muted-foreground">
                        Category: <span className="text-foreground font-medium">{lab.labs}</span>
                      </span>
                      <span className="text-muted-foreground">
                        Status: <span className="text-foreground font-medium">{lab.status}</span>
                      </span>
                    </div>
                  </div>

                  <div className="flex-shrink-0 ml-4">
                    {lab.status === 'Completed' ? (
                      <CheckCircle2 className="w-6 h-6 text-green-500" />
                    ) : (
                      <Button size="sm" className="gap-2">
                        <Play className="w-4 h-4" />
                        Launch Lab
                      </Button>
                    )}
                  </div>
                </div>

                {/* Progress */}
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full"
                    style={{
                      width: lab.status === 'Completed' ? '100%' : lab.status === 'In Progress' ? '60%' : '0%',
                      backgroundColor: lab.color,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Featured Lab Detail */}
          <div className="mt-12">
            <h2 className="text-lg font-bold mb-4">Featured Lab: SQL Injection</h2>
            <div className="bg-card rounded-lg border border-border p-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="md:col-span-2">
                  <h3 className="text-xl font-bold mb-4">SQL Injection Lab</h3>
                  <p className="text-muted-foreground mb-6">
                    Learn how SQL injection attacks work and how to prevent them. This hands-on lab will guide you through:
                  </p>

                  <ul className="space-y-3 mb-6">
                    {[
                      'Understanding SQL syntax and database queries',
                      'Identifying vulnerable input fields',
                      'Performing basic SQL injection attacks',
                      'Implementing input validation and parameterized queries',
                      'Using prepared statements for protection',
                    ].map((item, i) => (
                      <li key={i} className="flex gap-2">
                        <span className="text-primary">✓</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <Button className="gap-2">
                    <Play className="w-4 h-4" />
                    Start Lab Now
                  </Button>
                </div>

                <div className="space-y-4">
                  <div className="bg-muted/30 rounded-lg p-4 border border-border">
                    <p className="text-xs text-muted-foreground font-medium mb-2">DIFFICULTY</p>
                    <p className="text-lg font-bold">Beginner</p>
                  </div>

                  <div className="bg-muted/30 rounded-lg p-4 border border-border">
                    <p className="text-xs text-muted-foreground font-medium mb-2">DURATION</p>
                    <p className="text-lg font-bold">2-3 hours</p>
                  </div>

                  <div className="bg-muted/30 rounded-lg p-4 border border-border">
                    <p className="text-xs text-muted-foreground font-medium mb-2">COMPLETION RATE</p>
                    <p className="text-lg font-bold">87%</p>
                  </div>

                  <div className="bg-muted/30 rounded-lg p-4 border border-border">
                    <p className="text-xs text-muted-foreground font-medium mb-2">PREREQUISITES</p>
                    <p className="text-sm">Web Basics course</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
