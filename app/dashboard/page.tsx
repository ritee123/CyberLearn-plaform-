'use client';

import { Sidebar } from '@/components/sidebar';
import { CourseCard } from '@/components/course-card';
import { ProgressBar } from '@/components/progress-bar';
import { currentUser } from '@/lib/data/users';
import { courses } from '@/lib/data/courses';
import { ArrowRight, TrendingUp, Award, Flame } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen">
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 overflow-auto bg-background">
        {/* Header */}
        <div className="bg-card border-b border-border sticky top-0 z-10">
          <div className="px-6 py-4 flex items-center justify-between">
            <div>
              <h1 className="text-xl font-bold">Welcome back, {currentUser.name.split(' ')[0]}! 👋</h1>
              <p className="text-xs text-muted-foreground">From beginner to expert - Learn in-demand skills</p>
            </div>
            <div className="hidden md:block">
              <img
                src={currentUser.avatar}
                alt={currentUser.name}
                className="w-10 h-10 rounded-full"
              />
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 max-w-7xl">
          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
            <div className="bg-card rounded-lg p-3 border border-border">
              <div className="flex items-center justify-between mb-2">
                <p className="text-muted-foreground text-xs">Your Progress</p>
                <TrendingUp className="w-4 h-4 text-primary" />
              </div>
              <p className="text-2xl font-bold">67%</p>
              <p className="text-xs text-muted-foreground mt-1">Overall completion</p>
            </div>

            <div className="bg-card rounded-lg p-3 border border-border">
              <div className="flex items-center justify-between mb-2">
                <p className="text-muted-foreground text-xs">Total Points</p>
                <Award className="w-4 h-4 text-secondary" />
              </div>
              <p className="text-2xl font-bold">{currentUser.totalPoints.toLocaleString()}</p>
              <p className="text-xs text-muted-foreground mt-1">Points earned</p>
            </div>

            <div className="bg-card rounded-lg p-3 border border-border">
              <div className="flex items-center justify-between mb-2">
                <p className="text-muted-foreground text-xs">Learning Streak</p>
                <Flame className="w-4 h-4 text-destructive" />
              </div>
              <p className="text-2xl font-bold">{currentUser.streakDays} days</p>
              <p className="text-xs text-muted-foreground mt-1">Keep it going!</p>
            </div>

            <div className="bg-card rounded-lg p-3 border border-border">
              <div className="flex items-center justify-between mb-2">
                <p className="text-muted-foreground text-xs">Courses</p>
                <div className="w-5 h-5 rounded-full bg-accent/20 flex items-center justify-center">
                  <span className="text-xs">📚</span>
                </div>
              </div>
              <p className="text-2xl font-bold">{currentUser.coursesEnrolled}</p>
              <p className="text-xs text-muted-foreground mt-1">Enrolled</p>
            </div>
          </div>

          {/* Your Progress Section */}
          <div className="bg-card rounded-lg p-5 border border-border mb-8">
            <h2 className="text-lg font-bold mb-5">Your Progress</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {courses.slice(0, 2).map((course) => (
                <div key={course.id}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-medium">{course.title}</span>
                    <span className="text-xs text-muted-foreground">{course.progress}%</span>
                  </div>
                  <ProgressBar value={course.progress} color={course.color} />
                </div>
              ))}
            </div>
          </div>

          {/* Recent Achievements */}
          <div className="bg-card rounded-lg p-5 border border-border mb-8">
            <h2 className="text-lg font-bold mb-5">Recent Achievements</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[
                { title: 'First Step', icon: '🎯' },
                { title: 'SQL Master', icon: '⭐' },
                { title: 'Ethical Hacker', icon: '🔓' },
                { title: 'Quick Learner', icon: '⚡' },
              ].map((badge, i) => (
                <div key={i} className="bg-background rounded-lg p-4 text-center border border-border/50">
                  <p className="text-2xl mb-1">{badge.icon}</p>
                  <p className="text-xs font-medium text-center">{badge.title}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Recommended For You */}
          <div>
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-lg font-bold">Recommended For You</h2>
              <Button variant="ghost" size="sm" className="gap-2 text-xs h-8">
                View All <ArrowRight className="w-3 h-3" />
              </Button>
            </div>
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
        </div>
      </div>
    </div>
  );
}
