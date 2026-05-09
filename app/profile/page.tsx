'use client';

import { Sidebar } from '@/components/sidebar';
import { BadgeCard } from '@/components/badge-card';
import { ProgressBar } from '@/components/progress-bar';
import { currentUser, achievements } from '@/lib/data/index';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Mail, Calendar, MapPin, Trophy, Flame, Award } from 'lucide-react';
import { useState } from 'react';

export default function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false);

  return (
    <div className="flex min-h-screen">
      <Sidebar />

      <div className="flex-1 overflow-auto bg-background">
        {/* Header */}
        <div className="bg-card border-b border-border sticky top-0 z-10">
          <div className="px-6 py-4">
            <h1 className="text-lg font-bold mb-1">My Profile</h1>
            <p className="text-xs text-muted-foreground">View and manage your profile and achievements</p>
          </div>
        </div>

        <div className="p-6 max-w-7xl">
          {/* Profile Card */}
          <div className="bg-card rounded-lg p-5 border border-border mb-8">
            <div className="flex items-start justify-between gap-6">
              <div className="flex gap-4 flex-1">
                <img
                  src={currentUser.avatar}
                  alt={currentUser.name}
                  className="w-20 h-20 rounded-lg border border-primary flex-shrink-0"
                />
                <div className="flex-1">
                  <h1 className="text-lg font-bold mb-1">{currentUser.name}</h1>
                  <p className="text-xs text-muted-foreground mb-3">{currentUser.level} Learner</p>
                  <div className="grid grid-cols-3 gap-3">
                    <div>
                      <p className="text-lg font-bold text-primary">{currentUser.totalPoints}</p>
                      <p className="text-xs text-muted-foreground">Points</p>
                    </div>
                    <div>
                      <p className="text-lg font-bold text-secondary">{currentUser.streakDays}</p>
                      <p className="text-xs text-muted-foreground">Streak Days</p>
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-accent">{currentUser.coursesEnrolled}</p>
                      <p className="text-sm text-muted-foreground">Courses</p>
                    </div>
                  </div>
                </div>
              </div>
              <Button onClick={() => setIsEditing(!isEditing)}>
                {isEditing ? 'Save' : 'Edit Profile'}
              </Button>
            </div>
          </div>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Personal Information */}
              <div className="bg-card rounded-lg border border-border p-6">
                <h2 className="text-xl font-bold mb-4">Personal Information</h2>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium block mb-2">Full Name</label>
                    <Input
                      value={currentUser.name}
                      disabled={!isEditing}
                      className="disabled:opacity-70"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium block mb-2">Email Address</label>
                    <Input
                      type="email"
                      value={currentUser.email}
                      disabled={!isEditing}
                      className="disabled:opacity-70"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium block mb-2">Level</label>
                    <Input
                      value={currentUser.level}
                      disabled={!isEditing}
                      className="disabled:opacity-70"
                    />
                  </div>
                </div>
              </div>

              {/* Learning Statistics */}
              <div className="bg-card rounded-lg border border-border p-6">
                <h2 className="text-xl font-bold mb-6">Learning Statistics</h2>
                <div className="space-y-6">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">Overall Progress</span>
                      <span className="text-sm text-muted-foreground">67%</span>
                    </div>
                    <ProgressBar value={67} color="#7c3aed" />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-muted/30 rounded-lg p-4 border border-border">
                      <p className="text-sm text-muted-foreground mb-1">Courses Completed</p>
                      <p className="text-2xl font-bold">8</p>
                    </div>
                    <div className="bg-muted/30 rounded-lg p-4 border border-border">
                      <p className="text-sm text-muted-foreground mb-1">Quizzes Passed</p>
                      <p className="text-2xl font-bold">24</p>
                    </div>
                    <div className="bg-muted/30 rounded-lg p-4 border border-border">
                      <p className="text-sm text-muted-foreground mb-1">Labs Completed</p>
                      <p className="text-2xl font-bold">12</p>
                    </div>
                    <div className="bg-muted/30 rounded-lg p-4 border border-border">
                      <p className="text-sm text-muted-foreground mb-1">Certifications</p>
                      <p className="text-2xl font-bold">2</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Recent Activity */}
              <div className="bg-card rounded-lg border border-border p-6">
                <h2 className="text-xl font-bold mb-4">Recent Activity</h2>
                <div className="space-y-3">
                  {[
                    { action: 'Completed Course', title: 'Web Security Basics', time: '2 days ago' },
                    { action: 'Passed Quiz', title: 'OWASP Top 10', time: '3 days ago' },
                    { action: 'Started Course', title: 'Network Security', time: '1 week ago' },
                    { action: 'Earned Badge', title: 'Quick Learner', time: '2 weeks ago' },
                  ].map((activity, i) => (
                    <div key={i} className="flex items-center justify-between pb-3 border-b border-border last:border-0">
                      <div>
                        <p className="text-sm font-medium">{activity.action}</p>
                        <p className="text-xs text-muted-foreground">{activity.title}</p>
                      </div>
                      <span className="text-xs text-muted-foreground">{activity.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Quick Stats */}
              <div className="bg-card rounded-lg border border-border p-6">
                <h3 className="font-bold mb-4">Quick Stats</h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Trophy className="w-5 h-5 text-primary" />
                    <div>
                      <p className="text-sm font-medium">Achievements</p>
                      <p className="text-xs text-muted-foreground">4 earned</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Flame className="w-5 h-5 text-destructive" />
                    <div>
                      <p className="text-sm font-medium">Current Streak</p>
                      <p className="text-xs text-muted-foreground">{currentUser.streakDays} days</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Award className="w-5 h-5 text-secondary" />
                    <div>
                      <p className="text-sm font-medium">Total Points</p>
                      <p className="text-xs text-muted-foreground">{currentUser.totalPoints}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Achievements */}
              <div className="bg-card rounded-lg border border-border p-6">
                <h3 className="font-bold mb-4">Achievements</h3>
                <div className="grid grid-cols-2 gap-3">
                  {achievements.map((achievement) => (
                    <BadgeCard
                      key={achievement.id}
                      name={achievement.name}
                      icon={achievement.icon}
                      earned={achievement.earned}
                    />
                  ))}
                </div>
              </div>

              {/* Account Settings */}
              <div className="bg-card rounded-lg border border-border p-6">
                <h3 className="font-bold mb-4">Account</h3>
                <div className="space-y-2">
                  <Button variant="outline" className="w-full justify-start">
                    Change Password
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    Privacy Settings
                  </Button>
                  <Button variant="outline" className="w-full justify-start text-destructive">
                    Delete Account
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
