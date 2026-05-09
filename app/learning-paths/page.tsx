'use client';

import { Sidebar } from '@/components/sidebar';
import { ProgressBar } from '@/components/progress-bar';
import { learningPaths } from '@/lib/data/index';
import { Button } from '@/components/ui/button';
import { ChevronRight } from 'lucide-react';

export default function LearningPathsPage() {
  return (
    <div className="flex min-h-screen">
      <Sidebar />

      <div className="flex-1 overflow-auto bg-background">
        {/* Header */}
        <div className="bg-card border-b border-border sticky top-0 z-10">
          <div className="px-6 py-4">
            <h1 className="text-lg font-bold mb-1">Choose Your Learning Path</h1>
            <p className="text-xs text-muted-foreground">Structured paths to take you from beginner to expert</p>
          </div>
        </div>

        <div className="p-6 max-w-7xl">
          {/* Learning Paths Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            {learningPaths.slice(0, 3).map((path) => (
              <div
                key={path.id}
                className="bg-card rounded-lg p-4 border border-border hover:border-primary transition-colors cursor-pointer"
              >
                <div className="mb-4 flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center text-lg">
                    {path.id === 1 ? '🎯' : path.id === 2 ? '🛡️' : '🔒'}
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold">{path.title}</h3>
                    <p className="text-xs text-muted-foreground">Difficulty: {path.difficulty}</p>
                  </div>
                </div>

                <p className="text-xs text-muted-foreground mb-4 line-clamp-2">{path.description}</p>

                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">{path.modules} Modules</span>
                  <Button size="sm" className="text-xs h-7">
                    Explore <ChevronRight className="w-3 h-3 ml-1" />
                  </Button>
                </div>
              </div>
            ))}
          </div>

          {/* Popular Paths Section */}
          <div className="mt-12">
            <h2 className="text-xl font-bold mb-6">Popular Learning Paths</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  title: 'Beginner Path',
                  desc: 'Perfect for newcomers',
                  progress: 40,
                  modules: 12,
                  color: '#10b981',
                },
                {
                  title: 'Cybersecurity Specialist',
                  desc: 'Build strong foundations',
                  progress: 60,
                  modules: 16,
                  color: '#06b6d4',
                },
                {
                  title: 'Penetration Tester',
                  desc: 'Advanced ethical hacking',
                  progress: 20,
                  modules: 20,
                  color: '#f59e0b',
                },
              ].map((item, i) => (
                <div key={i} className="bg-card rounded-lg p-6 border border-border">
                  <h3 className="font-semibold mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground mb-4">{item.desc}</p>
                  <ProgressBar value={item.progress} color={item.color} />
                  <p className="text-xs text-muted-foreground mt-4">{item.modules} Modules</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
