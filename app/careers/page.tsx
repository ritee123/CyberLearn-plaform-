'use client';

import { Sidebar } from '@/components/sidebar';
import { careers as careerPaths } from '@/lib/data/index';
import { Button } from '@/components/ui/button';
import { ProgressBar } from '@/components/progress-bar';
import { ChevronRight, Badge } from 'lucide-react';

export default function CareersPage() {
  return (
    <div className="flex min-h-screen">
      <Sidebar />

      <div className="flex-1 overflow-auto bg-background">
        {/* Header */}
        <div className="bg-card border-b border-border sticky top-0 z-10">
          <div className="px-6 py-4">
            <h1 className="text-lg font-bold mb-1">Career Roadmaps</h1>
            <p className="text-xs text-muted-foreground">Plan your cybersecurity career path</p>
          </div>
        </div>

        <div className="p-6 max-w-7xl">
          {/* Career Selection */}
          <div className="mb-8">
            <h2 className="text-sm font-bold mb-4">Choose Your Career Path</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
              {[
                { title: 'Security Analyst', desc: 'Monitor and respond to security incidents' },
                { title: 'Penetration Tester', desc: 'Ethical hacker specializing in security testing' },
                { title: 'Security Architect', desc: 'Design secure systems and infrastructure' },
                { title: 'CISO', desc: 'Chief Information Security Officer' },
                { title: 'Threat Hunter', desc: 'Hunt for threats and vulnerabilities' },
                { title: 'Incident Responder', desc: 'Respond to security incidents and breaches' },
              ].map((path, i) => (
                <button key={i} className="bg-card rounded-lg p-4 border border-border hover:border-primary transition-colors text-left">
                  <h3 className="font-semibold mb-1">{path.title}</h3>
                  <p className="text-sm text-muted-foreground">{path.desc}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Penetration Tester Roadmap */}
          <h2 className="text-lg font-bold mb-6">Penetration Tester Roadmap</h2>
          <div className="space-y-4 mb-8">
            {careerPaths.map((step) => (
              <div
                key={step.id}
                className="bg-card rounded-lg border border-border p-6 hover:border-primary transition-colors"
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center text-2xl border border-primary/50">
                      {step.icon}
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-lg font-semibold">{step.title}</h3>
                      <span className="text-xs px-2 py-1 rounded-full bg-muted text-muted-foreground">
                        Step {step.step}
                      </span>
                    </div>
                    <p className="text-muted-foreground text-sm mb-3">{step.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {step.skills.map((skill, idx) => (
                        <span
                          key={idx}
                          className="text-xs px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/30"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-muted-foreground flex-shrink-0 mt-2" />
                </div>
              </div>
            ))}
          </div>

          {/* Timeline */}
          <h2 className="text-lg font-bold mb-6">Learning Timeline</h2>
          <div className="bg-card rounded-lg p-6 border border-border">
            <div className="space-y-4">
              {[
                { duration: 'Months 1-3', title: 'Foundation', skills: 'Networking, Linux, Security Basics' },
                { duration: 'Months 4-6', title: 'Web Security', skills: 'OWASP, Web Vulnerabilities, Testing' },
                { duration: 'Months 7-9', title: 'Advanced Topics', skills: 'Exploitation, Post-Exploitation, Reporting' },
                { duration: 'Months 10-12', title: 'Certification', skills: 'CEH, OSCP, GPEN' },
              ].map((phase, i) => (
                <div key={i} className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-24 text-sm font-semibold text-primary">{phase.duration}</div>
                  </div>
                  <div className="flex-1 pb-4 border-l border-muted pl-6">
                    <h4 className="font-semibold mb-1">{phase.title}</h4>
                    <p className="text-sm text-muted-foreground">{phase.skills}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div className="mt-8">
            <h2 className="text-lg font-bold mb-4">Recommended Certifications</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                { name: 'CEH', provider: 'EC-Council', level: 'Intermediate' },
                { name: 'OSCP', provider: 'Offensive Security', level: 'Advanced' },
                { name: 'GPEN', provider: 'GIAC', level: 'Advanced' },
              ].map((cert, i) => (
                <div key={i} className="bg-card rounded-lg p-4 border border-border">
                  <h4 className="font-semibold mb-2">{cert.name}</h4>
                  <p className="text-sm text-muted-foreground mb-3">{cert.provider}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary">
                      {cert.level}
                    </span>
                    <Button size="sm" variant="outline">Learn More</Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
