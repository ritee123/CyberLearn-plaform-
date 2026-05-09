'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { ArrowRight, Search, BookOpen, Zap, Shield, Users, Award, Brain, Code, TrendingUp, Eye, Lock, Laptop, CheckCircle2, Package, Trophy, Globe, Beaker, Headphones } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white text-foreground">
      {/* Navigation */}
      <nav className="border-b border-border sticky top-0 bg-white/95 backdrop-blur-sm z-50">
        <div className="px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded flex items-center justify-center border-2 border-primary bg-primary/10">
              <span className="text-primary font-bold text-xs">✓</span>
            </div>
            <span className="font-bold text-base">CyberLearn</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            <a href="#" className="text-sm text-foreground hover:text-primary transition-colors border-b-2 border-primary pb-1">Home</a>
            <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">Courses</a>
            <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">Roadmaps</a>
            <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">Practice</a>
            <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">Cyber Awareness</a>
            <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">About</a>
          </div>

          <div className="flex items-center gap-4">
            <button className="text-muted-foreground hover:text-foreground transition-colors">
              <Search className="w-5 h-5" />
            </button>
            <Button variant="outline" size="sm" asChild className="text-xs h-9 border-blue-300">
              <Link href="/login">Log In</Link>
            </Button>
            <Button size="sm" asChild className="text-xs h-9 bg-blue-600 hover:bg-blue-700">
              <Link href="/signup">Sign Up</Link>
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="px-8 py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
            {/* Left */}
            <div>
              <div className="flex items-center gap-2 mb-6">
                <Zap className="w-4 h-4 text-chart-1" />
                <p className="text-sm text-muted-foreground font-medium">Learn, Practice, Protect.</p>
              </div>
              
              <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
                Build Your
                <br />
                <span className="text-primary">Cybersecurity</span>
                <br />
                Future
              </h1>
              <p className="text-muted-foreground text-base mb-8 max-w-md">
                Learn from industry experts, practice in hands-on labs, and stay ahead of real-world cyber threats.
              </p>

              <div className="flex gap-4 mb-10">
                <Button size="lg" className="bg-primary hover:bg-primary/90 gap-2" asChild>
                  <Link href="/signup">
                    Start Learning Now <ArrowRight className="w-4 h-4" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link href="/courses">Explore Courses</Link>
                </Button>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex -space-x-2">
                  {[...Array(4)].map((_, i) => (
                    <div key={i} className="w-8 h-8 rounded-full bg-gray-300 border-2 border-white" />
                  ))}
                </div>
                <p className="text-xs text-muted-foreground">Trusted by 10,000+ learners worldwide</p>
              </div>
            </div>

            {/* Right - Laptop Image with Floating Cards */}
            <div className="hidden md:flex items-center justify-center relative h-96">
              <Image
                src="/placeholder.jpg"
                alt="Cybersecurity hacker"
                width={350}
                height={300}
                className="rounded-lg object-contain"
              />
              
              {/* Floating cards */}
              <div className="absolute -top-4 -left-4 bg-green-50 rounded-lg p-4 border border-border shadow-lg w-40">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-6 h-6 rounded bg-green-100 flex items-center justify-center">
                    <Beaker className="w-4 h-4 text-green-600" />
                  </div>
                  <p className="text-xs font-semibold">Hands-on Labs</p>
                </div>
                <p className="text-xs text-muted-foreground">Practice real attacks</p>
              </div>
              
              <div className="absolute -bottom-4 -left-4 bg-orange-50 rounded-lg p-4 border border-border shadow-lg w-40">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-6 h-6 rounded bg-orange-100 flex items-center justify-center">
                    <Users className="w-4 h-4 text-orange-600" />
                  </div>
                  <p className="text-xs font-semibold">Expert Guidance</p>
                </div>
                <p className="text-xs text-muted-foreground">Learn from industry professionals</p>
              </div>

              <div className="absolute -top-4 -right-4 bg-purple-50 rounded-lg p-4 border border-border shadow-lg w-40">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-6 h-6 rounded bg-purple-100 flex items-center justify-center">
                    <Code className="w-4 h-4 text-purple-600" />
                  </div>
                  <p className="text-xs font-semibold">Real-world Practice</p>
                </div>
                <p className="text-xs text-muted-foreground">Get practical cybersecurity skills</p>
              </div>

              <div className="absolute -bottom-4 -right-4 bg-blue-50 rounded-lg p-4 border border-border shadow-lg w-40">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-6 h-6 rounded bg-blue-100 flex items-center justify-center">
                    <Globe className="w-4 h-4 text-blue-600" />
                  </div>
                  <p className="text-xs font-semibold">Career Roadmaps</p>
                </div>
                <p className="text-xs text-muted-foreground">Pursue your path to a successful career</p>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="bg-white rounded-lg p-8 shadow-lg border border-border mt-16">
            <div className="grid grid-cols-5 gap-6">
            <div className="text-center">
              <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-chart-1/10 mx-auto mb-2">
                <Users className="w-5 h-5 text-chart-1" />
              </div>
              <p className="text-xl font-bold">10K+</p>
              <p className="text-xs text-muted-foreground">Active Learners</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10 mx-auto mb-2">
                <BookOpen className="w-5 h-5 text-primary" />
              </div>
              <p className="text-xl font-bold">50+</p>
              <p className="text-xs text-muted-foreground">Courses</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-yellow-100 mx-auto mb-2">
                <Beaker className="w-5 h-5 text-yellow-600" />
              </div>
              <p className="text-xl font-bold">100+</p>
              <p className="text-xs text-muted-foreground">Hands-on Labs</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-purple-100 mx-auto mb-2">
                <Trophy className="w-5 h-5 text-purple-600" />
              </div>
              <p className="text-xl font-bold">200+</p>
              <p className="text-xs text-muted-foreground">Practice Challenges</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-cyan-100 mx-auto mb-2">
                <Headphones className="w-5 h-5 text-cyan-600" />
              </div>
              <p className="text-xl font-bold">24/7</p>
              <p className="text-xs text-muted-foreground">Community Support</p>
            </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-8 py-20 bg-card border-t border-border">
        <div className="max-w-7xl mx-auto">
          <p className="text-center text-sm text-primary font-semibold tracking-wide mb-2">A COMPLETE LEARNING EXPERIENCE</p>
          <h2 className="text-3xl font-bold text-center mb-4">Everything You Need to Master Cybersecurity</h2>
          <div className="w-20 h-1 bg-primary mx-auto mb-16"></div>
          
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            {[
              { icon: BookOpen, title: 'Structured Learning', desc: 'Step-by-step courses from basics to advanced levels.', bgColor: 'bg-blue-100', iconColor: 'text-blue-600' },
              { icon: Zap, title: 'Hands-on Practice', desc: 'Practice in real environments and build practical skills.', bgColor: 'bg-green-100', iconColor: 'text-green-600' },
              { icon: Shield, title: 'Cyber Awareness', desc: 'Stay informed about the latest threats and attack techniques.', bgColor: 'bg-purple-100', iconColor: 'text-purple-600' },
              { icon: Trophy, title: 'Career Guidance', desc: 'Detailed roadmaps, skills and resources to achieve your goals.', bgColor: 'bg-orange-100', iconColor: 'text-orange-600' },
              { icon: Award, title: 'Certifications', desc: 'Earn certificates and showcase your achievements.', bgColor: 'bg-cyan-100', iconColor: 'text-cyan-600' }
            ].map((feature, i) => {
              const Icon = feature.icon;
              return (
                <div key={i} className="text-center">
                  <div className={`flex items-center justify-center w-16 h-16 rounded-lg mx-auto mb-4 ${feature.bgColor}`}>
                    <Icon className={`w-8 h-8 ${feature.iconColor}`} />
                  </div>
                  <h3 className="font-bold text-sm mb-2">{feature.title}</h3>
                  <p className="text-xs text-muted-foreground">{feature.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Popular Learning Paths */}
      <section className="px-8 py-20">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-12">
            <div>
              <p className="text-sm text-primary font-semibold tracking-wide mb-2">CHOOSE YOUR PATH</p>
              <h2 className="text-3xl font-bold">Popular Learning Paths</h2>
            </div>
            <a href="#" className="text-primary text-sm font-semibold flex items-center gap-1 hover:gap-2 transition-all">
              View All Paths <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {[
              { icon: Users, title: 'Beginner Path', desc: 'Start your journey in cybersecurity.', level: 'Beginner', modules: 12, iconBg: 'bg-green-100', iconColor: 'text-green-600', levelBg: 'bg-green-100', levelText: 'text-green-700', barColor: 'bg-green-500' },
              { icon: Shield, title: 'Cybersecurity Fundamentals', desc: 'Learn core concepts and building blocks.', level: 'Beginner', modules: 18, iconBg: 'bg-blue-100', iconColor: 'text-blue-600', levelBg: 'bg-blue-100', levelText: 'text-blue-700', barColor: 'bg-blue-500' },
              { icon: Laptop, title: 'Web Security', desc: 'Learn to find and fix web application vulnerabilities.', level: 'Intermediate', modules: 16, iconBg: 'bg-purple-100', iconColor: 'text-purple-600', levelBg: 'bg-purple-100', levelText: 'text-purple-700', barColor: 'bg-purple-500' },
              { icon: Code, title: 'Ethical Hacking', desc: 'Learn hacking techniques legally and ethically.', level: 'Advanced', modules: 24, iconBg: 'bg-orange-100', iconColor: 'text-orange-600', levelBg: 'bg-red-100', levelText: 'text-red-700', barColor: 'bg-red-500' },
              { icon: TrendingUp, title: 'Incident Response', desc: 'Handle and respond to security incidents.', level: 'Advanced', modules: 12, iconBg: 'bg-cyan-100', iconColor: 'text-cyan-600', levelBg: 'bg-cyan-100', levelText: 'text-cyan-700', barColor: 'bg-cyan-500' }
            ].map((path, i) => {
              const PathIcon = path.icon;
              return (
                <div key={i} className="bg-white rounded-lg p-5 border border-border hover:shadow-md transition-shadow">
                  <div className="flex items-start gap-3 mb-4">
                    <div className={`w-8 h-8 rounded flex items-center justify-center flex-shrink-0 ${path.iconBg}`}>
                      <PathIcon className={`w-4 h-4 ${path.iconColor}`} />
                    </div>
                    <div>
                      <h3 className="font-bold text-sm mb-1">{path.title}</h3>
                      <p className="text-xs text-muted-foreground">{path.desc}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
                    <span className={`text-xs px-2 py-1 rounded-full font-medium ${path.levelBg} ${path.levelText}`}>
                      {path.level}
                    </span>
                    <span className="text-xs text-muted-foreground">{path.modules} Modules</span>
                  </div>
                  <div className="mt-3 w-full h-1 bg-border rounded-full overflow-hidden">
                    <div className={`h-full ${path.barColor}`} style={{width: `${(path.modules / 24) * 100}%`}}></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>


      {/* Cyber Awareness & News */}
      <section className="px-8 py-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Cyber Awareness */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-bold">Cyber Awareness</h2>
              <span className="text-xs bg-orange-100 text-orange-700 px-2 py-1 rounded-full font-semibold">New</span>
            </div>
            
            <div className="bg-orange-50 rounded-lg border border-border overflow-hidden">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/%7BAB2733FC-C117-4A6F-A7BA-7D58E5473DF5%7D-Frn62gnMrjqQiRDd7nMcS87JfpbevR.png"
                alt="Phishing awareness"
                width={300}
                height={180}
                className="w-full h-40 object-cover"
              />
              <div className="p-6">
                <h3 className="font-bold text-sm mb-2">Phishing Attack: Email Scam</h3>
                <p className="text-xs text-muted-foreground mb-6">Learn how attackers trick you into revealing sensitive information to protect yourself.</p>
                <Button className="bg-red-600 hover:bg-red-700 text-white text-xs h-9 w-full font-semibold">Learn More</Button>
              </div>
            </div>
          </div>

          {/* Latest Cyber News */}
          <div className="md:col-span-2">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-bold">Latest Cyber News</h2>
              <a href="#" className="text-primary text-xs font-semibold hover:underline">View All News →</a>
            </div>

            <div className="space-y-4">
              {[
                { 
                  title: 'Critical Vulnerability Discovered in Microsoft Office',
                  desc: 'Security researchers find zero-day exploit affecting millions of users worldwide.',
                  time: '2h ago',
                  image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/%7BAB2733FC-C117-4A6F-A7BA-7D58E5473DF5%7D-Frn62gnMrjqQiRDd7nMcS87JfpbevR.png'
                },
                { 
                  title: 'Global Phishing Campaign Targets Financial Users',
                  desc: 'Sophisticated attack campaign impersonates major banking institutions.',
                  time: '5h ago',
                  image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/%7BAB2733FC-C117-4A6F-A7BA-7D58E5473DF5%7D-Frn62gnMrjqQiRDd7nMcS87JfpbevR.png'
                },
                { 
                  title: 'New Ransomware Group Emerges',
                  desc: 'Cybercriminal group claims responsibility for recent attacks on healthcare systems.',
                  time: '1d ago',
                  image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/%7BAB2733FC-C117-4A6F-A7BA-7D58E5473DF5%7D-Frn62gnMrjqQiRDd7nMcS87JfpbevR.png'
                }
              ].map((news, i) => (
                <div key={i} className="bg-white rounded-lg p-4 border border-border hover:shadow-sm transition-shadow cursor-pointer flex gap-4">
                  <Image
                    src={news.image}
                    alt={news.title}
                    width={100}
                    height={80}
                    className="w-24 h-20 object-cover rounded flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-sm mb-1 text-foreground">{news.title}</h3>
                    <p className="text-xs text-muted-foreground mb-2">{news.desc}</p>
                    <p className="text-xs text-muted-foreground">{news.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Career Roadmaps */}
      <section className="px-8 py-20 bg-white border-t border-border">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-sm text-primary font-semibold tracking-wide mb-2">CAREER ROADMAPS</p>
            <h2 className="text-3xl font-bold mb-2">Explore Top Cybersecurity Careers</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { 
                icon: Lock, 
                title: 'Penetration Tester', 
                skills: ['Network Security', 'Web Testing', 'Vulnerability Assessment'],
                iconBg: 'bg-blue-100',
                iconColor: 'text-blue-600',
                image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/%7BAB2733FC-C117-4A6F-A7BA-7D58E5473DF5%7D-Frn62gnMrjqQiRDd7nMcS87JfpbevR.png'
              },
              { 
                icon: Shield, 
                title: 'SOC Analyst', 
                skills: ['Security Monitoring', 'Incident Response', 'Threat Analysis'],
                iconBg: 'bg-blue-100',
                iconColor: 'text-blue-600',
                image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/%7BAB2733FC-C117-4A6F-A7BA-7D58E5473DF5%7D-Frn62gnMrjqQiRDd7nMcS87JfpbevR.png'
              },
              { 
                icon: Globe, 
                title: 'Network Security Engineer', 
                skills: ['Firewall Management', 'VPN Configuration', 'Network Architecture'],
                iconBg: 'bg-blue-100',
                iconColor: 'text-blue-600',
                image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/%7BAB2733FC-C117-4A6F-A7BA-7D58E5473DF5%7D-Frn62gnMrjqQiRDd7nMcS87JfpbevR.png'
              },
              { 
                icon: Eye, 
                title: 'Forensic Analyst', 
                skills: ['Digital Forensics', 'Evidence Collection', 'Malware Analysis'],
                iconBg: 'bg-blue-100',
                iconColor: 'text-blue-600',
                image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/%7BAB2733FC-C117-4A6F-A7BA-7D58E5473DF5%7D-Frn62gnMrjqQiRDd7nMcS87JfpbevR.png'
              }
            ].map((career, i) => {
              const CareerIcon = career.icon;
              return (
                <div key={i} className="bg-white rounded-lg border border-border hover:shadow-md transition-shadow overflow-hidden">
                  <Image
                    src={career.image}
                    alt={career.title}
                    width={300}
                    height={180}
                    className="w-full h-40 object-cover"
                  />
                  <div className="p-6">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-4 ${career.iconBg}`}>
                      <CareerIcon className={`w-5 h-5 ${career.iconColor}`} />
                    </div>
                    <h3 className="font-bold text-sm mb-4">{career.title}</h3>
                    <ul className="space-y-2 mb-6">
                      {career.skills.map((skill, j) => (
                        <li key={j} className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0" />
                          <span className="text-xs text-muted-foreground">{skill}</span>
                        </li>
                      ))}
                    </ul>
                    <a href="#" className="text-primary text-xs font-semibold flex items-center gap-1 hover:gap-2 transition-all">
                      View Roadmap <ArrowRight className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="px-8 py-20 bg-primary relative overflow-hidden">
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <div className="flex items-center justify-center w-20 h-20 rounded-full bg-white/20 mx-auto mb-6">
            <Shield className="w-10 h-10 text-white" />
          </div>
          
          <h2 className="text-4xl font-bold text-white mb-4">Ready to Start Your Cybersecurity Journey?</h2>
          <p className="text-white/90 mb-8 max-w-2xl mx-auto">
            Join thousands of learners and start building your secure future today.
          </p>
          <Button size="lg" className="bg-white text-primary hover:bg-gray-100 gap-2" asChild>
            <Link href="/signup">
              Start Learning Now <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-white">
        <div className="px-8 py-16">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-5 gap-8 mb-8">
              {/* Brand */}
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-6 h-6 rounded flex items-center justify-center border-2 border-primary bg-primary/10">
                    <span className="text-primary font-bold text-xs">✓</span>
                  </div>
                  <span className="font-bold">CyberLearn</span>
                </div>
                <p className="text-xs text-muted-foreground mb-4">Empowering the next generation of cybersecurity professionals.</p>
                <div className="flex gap-3">
                  {['twitter', 'linkedin', 'github', 'youtube'].map((social) => (
                    <a key={social} href="#" className="text-muted-foreground hover:text-primary transition-colors">
                      <div className="w-4 h-4 border border-muted-foreground rounded" />
                    </a>
                  ))}
                </div>
              </div>

              {/* Platform */}
              <div>
                <h3 className="font-bold text-sm mb-4">Platform</h3>
                <ul className="space-y-2">
                  {['Courses', 'Roadmaps', 'Practice', 'Labs', 'Cyber Awareness'].map((link) => (
                    <li key={link}><a href="#" className="text-xs text-muted-foreground hover:text-primary transition-colors">{link}</a></li>
                  ))}
                </ul>
              </div>

              {/* Resources */}
              <div>
                <h3 className="font-bold text-sm mb-4">Resources</h3>
                <ul className="space-y-2">
                  {['Blog', 'Documentation', 'Community', 'Support', 'Help Center'].map((link) => (
                    <li key={link}><a href="#" className="text-xs text-muted-foreground hover:text-primary transition-colors">{link}</a></li>
                  ))}
                </ul>
              </div>

              {/* Company */}
              <div>
                <h3 className="font-bold text-sm mb-4">Company</h3>
                <ul className="space-y-2">
                  {['About Us', 'Careers', 'Contact Us', 'Privacy Policy', 'Terms of Service'].map((link) => (
                    <li key={link}><a href="#" className="text-xs text-muted-foreground hover:text-primary transition-colors">{link}</a></li>
                  ))}
                </ul>
              </div>

              {/* Newsletter */}
              <div>
                <h3 className="font-bold text-sm mb-4">Newsletter</h3>
                <p className="text-xs text-muted-foreground mb-4">Subscribe to get the latest updates, news and special offers.</p>
                <div className="flex gap-2">
                  <input 
                    type="email" 
                    placeholder="Enter your email" 
                    className="flex-1 bg-input border border-border rounded px-3 py-2 text-xs placeholder-muted-foreground focus:outline-none focus:border-primary"
                  />
                  <Button size="sm" className="bg-primary hover:bg-primary/90 px-3">Subscribe</Button>
                </div>
              </div>
            </div>

            <div className="border-t border-border pt-8">
              <p className="text-xs text-muted-foreground text-center">
                © 2024 CyberLearn. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
