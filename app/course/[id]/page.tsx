'use client';

import { Sidebar } from '@/components/sidebar';
import { ProgressBar } from '@/components/progress-bar';
import { Button } from '@/components/ui/button';
import { ChevronRight, BookOpen, CheckCircle2, Clock } from 'lucide-react';
import { useState } from 'react';

export default function CourseDetailPage({ params }: { params: { id: string } }) {
  const [selectedModule, setSelectedModule] = useState(0);

  const courseData = {
    id: params.id,
    title: 'Web Security Basics',
    description: 'Learn the fundamentals of web security and how to protect applications from common attacks',
    progress: 67,
    modules: 12,
    difficulty: 'Beginner',
    instructor: 'John Doe',
    rating: 4.8,
  };

  const modules = [
    { id: 1, title: 'Introduction to Web Security', lessons: 3, duration: '2h 30m', completed: true },
    { id: 2, title: 'OWASP Top 10', lessons: 4, duration: '3h 15m', completed: true },
    { id: 3, title: 'SQL Injection Attacks', lessons: 5, duration: '4h', completed: true },
    { id: 4, title: 'Cross-Site Scripting (XSS)', lessons: 4, duration: '3h 45m', completed: false },
    { id: 5, title: 'CSRF Protection', lessons: 3, duration: '2h 20m', completed: false },
    { id: 6, title: 'Authentication & Authorization', lessons: 5, duration: '4h 30m', completed: false },
  ];

  const lessonContent = [
    { title: 'Lesson 1: What is XSS?', content: 'Learn about Cross-Site Scripting vulnerabilities and how they work' },
    { title: 'Lesson 2: XSS Attack Vectors', content: 'Understanding different types of XSS attacks (Stored, Reflected, DOM)' },
    { title: 'Lesson 3: Preventing XSS', content: 'Best practices and techniques to prevent XSS vulnerabilities' },
    { title: 'Lesson 4: XSS in Real World', content: 'Real-world examples and case studies of XSS vulnerabilities' },
  ];

  return (
    <div className="flex min-h-screen">
      <Sidebar />

      <div className="flex-1 overflow-auto">
        {/* Header */}
        <div className="bg-gradient-to-r from-primary/20 to-secondary/20 border-b border-border">
          <div className="px-6 py-8">
            <h1 className="text-3xl font-bold mb-2">{courseData.title}</h1>
            <p className="text-muted-foreground mb-4">{courseData.description}</p>
            <div className="flex gap-4 text-sm text-muted-foreground mb-6">
              <span className="flex items-center gap-1">Instructor: {courseData.instructor}</span>
              <span className="flex items-center gap-1">⭐ {courseData.rating}</span>
            </div>
            <div className="max-w-2xl">
              <ProgressBar value={courseData.progress} color="#06b6d4" />
            </div>
          </div>
        </div>

        <div className="flex">
          {/* Modules Sidebar */}
          <div className="w-80 border-r border-border bg-card p-4 max-h-screen overflow-y-auto">
            <h2 className="font-semibold mb-4">Course Modules</h2>
            <div className="space-y-2">
              {modules.map((module, idx) => (
                <button
                  key={module.id}
                  onClick={() => setSelectedModule(idx)}
                  className={`w-full text-left p-3 rounded-lg transition-colors ${
                    selectedModule === idx
                      ? 'bg-primary/20 border border-primary'
                      : 'hover:bg-muted'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {module.completed ? (
                      <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                    ) : (
                      <BookOpen className="w-5 h-5 text-muted-foreground flex-shrink-0 mt-0.5" />
                    )}
                    <div className="flex-1">
                      <p className="text-sm font-medium">{module.title}</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {module.lessons} lessons • {module.duration}
                      </p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1 p-6 max-h-screen overflow-y-auto">
            <div className="max-w-3xl">
              <h3 className="text-2xl font-bold mb-6">{modules[selectedModule].title}</h3>

              {/* Lesson List */}
              <div className="space-y-4 mb-8">
                {lessonContent.map((lesson, idx) => (
                  <div
                    key={idx}
                    className="bg-card rounded-lg p-4 border border-border hover:border-primary transition-colors cursor-pointer"
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="font-medium mb-1">{lesson.title}</h4>
                        <p className="text-sm text-muted-foreground">{lesson.content}</p>
                      </div>
                      <ChevronRight className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                    </div>
                  </div>
                ))}
              </div>

              {/* Module Navigation */}
              <div className="flex gap-4">
                <Button
                  variant="outline"
                  disabled={selectedModule === 0}
                  onClick={() => setSelectedModule(selectedModule - 1)}
                >
                  Previous
                </Button>
                <Button
                  onClick={() => setSelectedModule(Math.min(selectedModule + 1, modules.length - 1))}
                  disabled={selectedModule === modules.length - 1}
                >
                  Next Module
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
