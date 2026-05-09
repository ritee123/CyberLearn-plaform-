'use client';

import { Sidebar } from '@/components/sidebar';
import { CourseCard } from '@/components/course-card';
import { courses } from '@/lib/data/courses';
import { Button } from '@/components/ui/button';
import { Search, Filter } from 'lucide-react';
import { Input } from '@/components/ui/input';

export default function CoursesPage() {
  return (
    <div className="flex min-h-screen">
      <Sidebar />

      <div className="flex-1 overflow-auto bg-background">
        {/* Header */}
        <div className="bg-card border-b border-border sticky top-0 z-10">
          <div className="px-6 py-4">
            <h1 className="text-lg font-bold mb-3">Courses</h1>
            <div className="flex gap-3">
              <div className="flex-1 relative">
                <Search className="w-3 h-3 absolute left-3 top-3 text-muted-foreground" />
                <Input
                  placeholder="Search courses..."
                  className="pl-9 text-xs h-8"
                />
              </div>
              <Button variant="outline" size="sm" className="gap-2 text-xs h-8">
                <Filter className="w-3 h-3" />
                Filter
              </Button>
            </div>
          </div>
        </div>

        <div className="p-6 max-w-7xl">
          {/* All Courses */}
          <div className="mb-8">
            <h2 className="text-sm font-semibold mb-4">All Courses</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {courses.map((course) => (
                <CourseCard
                  key={course.id}
                  title={course.title}
                  description={course.description}
                  progress={course.progress}
                  modules={course.modules}
                  difficulty={course.difficulty}
                  color={course.color}
                  icon={course.icon}
                />
              ))}
            </div>
          </div>

          {/* Featured Courses */}
          <div>
            <h2 className="text-lg font-semibold mb-4">Featured Courses</h2>
            <div className="grid grid-cols-1 gap-4">
              {courses.map((course) => (
                <div
                  key={`featured-${course.id}`}
                  className="bg-card rounded-lg p-6 border border-border hover:border-primary transition-colors flex items-center justify-between cursor-pointer"
                >
                  <div className="flex-1">
                    <h3 className="font-semibold mb-2">{course.title}</h3>
                    <p className="text-sm text-muted-foreground mb-3">{course.description}</p>
                    <div className="flex gap-4 text-sm">
                      <span className="text-muted-foreground">{course.modules} Modules</span>
                      <span
                        className="px-2 py-1 rounded-full text-xs"
                        style={{
                          backgroundColor: `${course.color}20`,
                          color: course.color,
                        }}
                      >
                        {course.difficulty}
                      </span>
                    </div>
                  </div>
                  <Button>Enroll Now</Button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
