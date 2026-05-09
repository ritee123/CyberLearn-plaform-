'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  BookOpen,
  Grid3x3,
  Zap,
  AlertCircle,
  Newspaper,
  MapPin,
  FlaskConical,
  User,
  Settings,
  LogOut,
} from 'lucide-react';

export function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = () => {
    router.push('/');
  };

  const navItems = [
    { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/learning-paths', label: 'Learning Paths', icon: BookOpen },
    { href: '/courses', label: 'Courses', icon: Grid3x3 },
    { href: '/quizzes', label: 'Quizzes', icon: Zap },
    { href: '/awareness', label: 'Cyber Awareness', icon: AlertCircle },
    { href: '/news', label: 'Cyber News', icon: Newspaper },
    { href: '/careers', label: 'Career Roadmaps', icon: MapPin },
    { href: '/labs', label: 'Practice Labs', icon: FlaskConical },
    { href: '/profile', label: 'Profile', icon: User },
  ];

  return (
    <div className="w-56 bg-sidebar border-r border-sidebar-border min-h-screen flex flex-col sticky top-0">
      {/* Header */}
      <div className="p-4 border-b border-sidebar-border">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-primary flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-sm">C</span>
          </div>
          <span className="font-bold text-sm text-sidebar-foreground">CyberLearn</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-colors text-xs ${
                isActive
                  ? 'bg-primary/20 text-primary'
                  : 'text-sidebar-foreground hover:bg-sidebar-accent/10'
              }`}
            >
              <Icon className="w-4 h-4 flex-shrink-0" />
              <span className="font-medium">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-3 border-t border-sidebar-border space-y-1">
        <button className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sidebar-foreground hover:bg-sidebar-accent/10 transition-colors text-xs">
          <Settings className="w-4 h-4" />
          <span className="font-medium">Settings</span>
        </button>
        <button onClick={handleLogout} className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sidebar-foreground hover:bg-destructive/10 transition-colors text-xs">
          <LogOut className="w-4 h-4" />
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </div>
  );
}
