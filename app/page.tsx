"use client";

import { useState } from "react";
import {
  Wand2,
  Layers,
  Video,
  MousePointerClick,
  Upload,
  Download,
  Sparkles,
  Check,
  ArrowRight,
  Zap,
  Users,
  Clock,
} from "lucide-react";

// Navbar
function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-surface border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-primary">BackdropAI</span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-muted hover:text-primary transition-colors text-sm font-medium">
              Features
            </a>
            <a href="#gallery" className="text-muted hover:text-primary transition-colors text-sm font-medium">
              Gallery
            </a>
            <a href="#pricing" className="text-muted hover:text-primary transition-colors text-sm font-medium">
              Pricing
            </a>
            <a
              href="#pricing"
              className="bg-secondary text-white px-5 py-2.5 rounded-lg font-semibold text-sm hover:opacity-90 transition-opacity"
            >
              Try Free
            </a>
          </div>

          <button
            className="md:hidden p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {mobileOpen && (
          <div className="md:hidden pb-4 flex flex-col gap-4">
            <a href="#features" className="text-muted hover:text-primary text-sm font-medium">Features</a>
            <a href="#gallery" className="text-muted hover:text-primary text-sm font-medium">Gallery</a>
            <a href="#pricing" className="text-muted hover:text-primary text-sm font-medium">Pricing</a>
            <a href="#pricing" className="bg-secondary text-white px-5 py-2.5 rounded-lg font-semibold text-sm text-center w-full">
              Try Free
            </a>
          </div>
        )}
      </div>
    </nav>
  );
}

// Hero Section
function Hero() {
  return (
    <section className="relative overflow-hidden py-20 lg:py-32">
      <div className="absolute inset-0 bg-gradient-to-br from-violet-50 via-bg to-white pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 bg-violet-100 text-secondary px-4 py-1.5 rounded-full text-sm font-medium mb-6 animate-fade-in-up">
          <Zap className="w-4 h-4" />
          AI-Powered Background Editing
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-primary leading-tight mb-6 animate-fade-in-up stagger-1" style={{ opacity: 0 }}>
          No green screen.<br />No problem.
        </h1>

        <p className="text-lg sm:text-xl text-muted max-w-2xl mx-auto mb-10 animate-fade-in-up stagger-2" style={{ opacity: 0 }}>
          Remove or replace any background in one click. AI precision meets a library of trending b-roll backdrops — for creators who move fast.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up stagger-3" style={{ opacity: 0 }}>
          <a
            href="#pricing"
            className="inline-flex items-center justify-center gap-2 bg-secondary text-white px-8 py-4 rounded-xl font-semibold text-lg hover:opacity-90 transition-opacity shadow-lg shadow-violet-200"
          >
            Start Free <ArrowRight className="w-5 h-5" />
          </a>
          <a
            href="#gallery"
            className="inline-flex items-center justify-center gap-2 bg-surface text-primary border border-border px-8 py-4 rounded-xl font-semibold text-lg hover:shadow-md transition-shadow"
          >
            See Examples
          </a>
        </div>
      </div>
    </section>
  );
}

// Backdrop Preview Section
function BackdropPreview() {
  return (
    <section className="py-20 bg-surface" id="gallery">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-primary mb-4">Watch the magic happen</h2>
          <p className="text-muted text-lg">From raw footage to polished content in seconds</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          {/* Step 1 */}
          <div className="bg-bg rounded-2xl p-8 text-center border border-border">
            <div className="w-16 h-16 mx-auto mb-6 bg-violet-100 rounded-2xl flex items-center justify-center">
              <Upload className="w-8 h-8 text-secondary" />
            </div>
            <h3 className="text-xl font-semibold text-primary mb-2">Upload</h3>
            <p className="text-muted">Drop in any video or image. JPG, PNG, MP4 — we handle it all.</p>
          </div>

          {/* Arrow */}
          <div className="hidden md:flex justify-center">
            <div className="w-12 h-12 bg-violet-100 rounded-full items-center justify-center flex animate-pulse-glow">
              <ArrowRight className="w-6 h-6 text-secondary" />
            </div>
          </div>

          {/* Step 2 */}
          <div className="bg-bg rounded-2xl p-8 text-center border border-border relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-tr from-violet-50 to-transparent pointer-events-none" />
            <div className="relative">
              <div className="w-16 h-16 mx-auto mb-6 bg-violet-100 rounded-2xl flex items-center justify-center">
                <Wand2 className="w-8 h-8 text-secondary" />
              </div>
              <h3 className="text-xl font-semibold text-primary mb-2">AI Processing</h3>
              <p className="text-muted">Our AI detects and removes or replaces your background instantly.</p>
              <div className="mt-4 inline-flex items-center gap-1 text-sm text-secondary font-medium">
                <Sparkles className="w-4 h-4" />
                Powered by Vision AI
              </div>
            </div>
          </div>

          {/* Arrow 2 */}
          <div className="hidden md:flex justify-center md:col-start-3">
            <div className="w-12 h-12 bg-violet-100 rounded-full items-center justify-center flex animate-pulse-glow" style={{ animationDelay: "0.5s" }}>
              <ArrowRight className="w-6 h-6 text-secondary" />
            </div>
          </div>

          {/* Step 3 */}
          <div className="md:col-start-3 bg-bg rounded-2xl p-8 text-center border border-border">
            <div className="w-16 h-16 mx-auto mb-6 bg-green-100 rounded-2xl flex items-center justify-center">
              <Download className="w-8 h-8 text-success" />
            </div>
            <h3 className="text-xl font-semibold text-primary mb-2">Download</h3>
            <p className="text-muted">Get your finished content in HD. Ready to post anywhere.</p>
          </div>
        </div>

        {/* Mock Visual */}
        <div className="mt-16 bg-gradient-to-r from-violet-100 via-bg to-green-100 rounded-3xl p-8 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
            <div className="bg-surface rounded-2xl p-4 shadow-lg border border-border">
              <div className="aspect-video bg-gradient-to-br from-gray-200 to-gray-300 rounded-xl flex items-center justify-center mb-3">
                <div className="bg-gray-400 w-16 h-16 rounded-full opacity-50" />
              </div>
              <p className="text-sm text-muted font-medium text-center">Original Footage</p>
            </div>

            <div className="bg-surface rounded-2xl p-4 shadow-lg border-2 border-secondary">
              <div className="aspect-video bg-gradient-to-br from-violet-400 to-purple-600 rounded-xl flex items-center justify-center mb-3 relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="bg-gray-300 w-16 h-16 rounded-full opacity-80" />
                </div>
                <div className="absolute top-2 right-2 bg-success text-white text-xs px-2 py-1 rounded-full font-semibold">
                  AI Processed
                </div>
              </div>
              <p className="text-sm text-secondary font-medium text-center">Background Removed</p>
            </div>

            <div className="bg-surface rounded-2xl p-4 shadow-lg border border-border">
              <div className="aspect-video bg-gradient-to-br from-blue-400 to-cyan-500 rounded-xl flex items-center justify-center mb-3 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                <div className="bg-gray-200 w-16 h-16 rounded-full" />
              </div>
              <p className="text-sm text-muted font-medium text-center">With B-Roll Background</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Features Grid
function Features() {
  const features = [
    {
      icon: Wand2,
      title: "AI Background Removal",
      description:
        "Pixel-perfect background detection and removal using state-of-the-art vision AI. Works on any subject — people, products, pets.",
    },
    {
      icon: Layers,
      title: "B-Roll Background Library",
      description:
        "Access hundreds of trending backdrops — city skylines, abstract gradients, aesthetic rooms, nature scenes. Updated weekly.",
    },
    {
      icon: Video,
      title: "Video Support",
      description:
        "Not just images. Process entire videos and replace backgrounds frame-by-frame with consistent, smooth results.",
    },
    {
      icon: MousePointerClick,
      title: "One-Click Replace",
      description:
        "Select a background, click replace. That's it. No manual masking, no complex tools — just results.",
    },
    {
      icon: Upload,
      title: "Custom Background Upload",
      description:
        "Have a specific look in mind? Upload your own images and use them as backgrounds for complete creative control.",
    },
    {
      icon: Zap,
      title: "Batch Processing",
      description:
        "Process multiple files at once. Save hours of editing time with our powerful batch queue system.",
    },
  ];

  return (
    <section className="py-20" id="features">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-primary mb-4">
            Everything you need to stand out
          </h2>
          <p className="text-muted text-lg max-w-2xl mx-auto">
            Built for creators who want professional results without the professional learning curve.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <div
              key={feature.title}
              className={`bg-surface border border-border rounded-2xl p-8 hover:shadow-xl hover:border-violet-200 transition-all duration-300 animate-fade-in-up stagger-${i + 1}`}
              style={{ opacity: 0 }}
            >
              <div className="w-12 h-12 bg-violet-100 rounded-xl flex items-center justify-center mb-6">
                <feature.icon className="w-6 h-6 text-secondary" />
              </div>
              <h3 className="text-xl font-semibold text-primary mb-3">{feature.title}</h3>
              <p className="text-muted leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// How It Works
function HowItWorks() {
  const steps = [
    {
      number: "01",
      title: "Upload your footage",
      description: "Drag and drop your video or image. We support all major formats.",
    },
    {
      number: "02",
      title: "Choose your backdrop",
      description:
        "Pick from our library or upload your own. Preview in real-time.",
    },
    {
      number: "03",
      title: "Download & post",
      description:
        "Get HD output ready for YouTube, TikTok, Instagram — anywhere.",
    },
  ];

  return (
    <section className="py-20 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-primary mb-4">How it works</h2>
          <p className="text-muted text-lg">Three steps from raw to ready</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, i) => (
            <div key={step.number} className="text-center relative">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-secondary text-white rounded-2xl text-2xl font-bold mb-6">
                {step.number}
              </div>
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-8 left-[60%] w-[80%] h-0.5 bg-border" />
              )}
              <h3 className="text-xl font-semibold text-primary mb-2">{step.title}</h3>
              <p className="text-muted">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Stats Bar
function StatsBar() {
  const stats = [
    { icon: Users, value: "50K+", label: "Creators worldwide" },
    { icon: Clock, value: "2M+", label: "Backgrounds removed" },
    { icon: Sparkles, value: "4.9/5", label: "Average rating" },
  ];

  return (
    <section className="py-16 bg-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <stat.icon className="w-8 h-8 text-violet-400 mx-auto mb-3" />
              <div className="text-4xl font-bold text-white mb-1">{stat.value}</div>
              <div className="text-gray-400">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Testimonials
function Testimonials() {
  const testimonials = [
    {
      quote:
        "I used to spend 2 hours per video on green screen work. With BackdropAI, it's done in 30 seconds. My content output tripled.",
      name: "Marcus Chen",
      role: "YouTube Creator · 340K subscribers",
      stat: "3x content output",
    },
    {
      quote:
        "The b-roll library is insane. Every background looks premium. My videos look like they have a whole production team behind them.",
      name: "Aaliyah Torres",
      role: "Instagram Reels Creator",
      stat: "40% more engagement",
    },
    {
      quote:
        "Batch processing saves me hours every week. I can knock out a week's worth of content in one afternoon now.",
      name: "Jake Williams",
      role: "TikTok Creator · 890K followers",
      stat: "8hrs saved/week",
    },
  ];

  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-primary mb-4">
            Creators who made the switch
          </h2>
          <p className="text-muted text-lg">Real results from real creators</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="bg-surface border border-border rounded-2xl p-8 hover:shadow-xl transition-shadow"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-yellow-400 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-primary text-lg mb-6 leading-relaxed">"{t.quote}"</p>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-primary">{t.name}</p>
                  <p className="text-muted text-sm">{t.role}</p>
                </div>
                <div className="bg-violet-100 text-secondary text-sm font-semibold px-3 py-1 rounded-full">
                  {t.stat}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Pricing
function Pricing() {
  const tiers = [
    {
      name: "Starter",
      price: "$0",
      period: "/mo",
      description: "Perfect for trying things out",
      features: ["5 edits per month", "Image support", "Standard backgrounds", "720p exports"],
      cta: "Get Started",
      highlighted: false,
    },
    {
      name: "Growth",
      price: "$15",
      period: "/mo",
      description: "For creators who are serious about content",
      features: [
        "50 edits per month",
        "Video support",
        "B-roll background library",
        "Custom background upload",
        "1080p exports",
        "Priority processing",
      ],
      cta: "Start Free Trial",
      highlighted: true,
    },
    {
      name: "Pro",
      price: "$35",
      period: "/mo",
      description: "For professionals and teams",
      features: [
        "Unlimited edits",
        "Video support",
        "B-roll background library",
        "Custom background upload",
        "4K exports",
        "Batch processing",
        "Commercial rights",
        "Dedicated support",
      ],
      cta: "Contact Sales",
      highlighted: false,
    },
  ];

  return (
    <section className="py-20 bg-surface" id="pricing">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-primary mb-4">Simple, transparent pricing</h2>
          <p className="text-muted text-lg">Start free, upgrade when you're ready</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={`rounded-2xl p-8 border-2 transition-all ${
                tier.highlighted
                  ? "border-secondary bg-white shadow-xl shadow-violet-100"
                  : "border-border bg-bg hover:border-violet-200"
              }`}
            >
              {tier.highlighted && (
                <div className="bg-secondary text-white text-xs font-bold px-3 py-1 rounded-full inline-block mb-4">
                  MOST POPULAR
                </div>
              )}
              <h3 className="text-xl font-bold text-primary mb-2">{tier.name}</h3>
              <p className="text-muted text-sm mb-6">{tier.description}</p>
              <div className="mb-6">
                <span className="text-4xl font-bold text-primary">{tier.price}</span>
                <span className="text-muted">{tier.period}</span>
              </div>
              <ul className="space-y-3 mb-8">
                {tier.features.map((f) => (
                  <li key={f} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-success flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-primary">{f}</span>
                  </li>
                ))}
              </ul>
              <button
                className={`w-full py-3 rounded-xl font-semibold transition-all ${
                  tier.highlighted
                    ? "bg-secondary text-white hover:opacity-90"
                    : "bg-surface border border-border text-primary hover:border-violet-300 hover:bg-violet-50"
                }`}
              >
                {tier.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// CTA Section
function CTASection() {
  return (
    <section className="py-24 bg-gradient-to-br from-violet-600 to-purple-700 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-72 h-72 bg-white rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-300 rounded-full blur-3xl" />
      </div>
      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl sm:text-5xl font-bold text-white mb-6">
          Ready to ditch the green screen?
        </h2>
        <p className="text-violet-100 text-xl mb-10 max-w-2xl mx-auto">
          Join 50,000+ creators who produce studio-quality content in minutes, not hours.
        </p>
        <a
          href="#pricing"
          className="inline-flex items-center gap-2 bg-white text-secondary px-8 py-4 rounded-xl font-bold text-lg hover:bg-violet-50 transition-colors shadow-xl"
        >
          Start Free Today <ArrowRight className="w-5 h-5" />
        </a>
      </div>
    </section>
  );
}

// Footer
function Footer() {
  return (
    <footer className="bg-primary text-gray-400 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white">BackdropAI</span>
            </div>
            <p className="text-sm">AI-powered background editing for video creators.</p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Product</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#features" className="hover:text-white transition-colors">Features</a></li>
              <li><a href="#pricing" className="hover:text-white transition-colors">Pricing</a></li>
              <li><a href="#" className="hover:text-white transition-colors">API</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">About</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Privacy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Cookies</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-sm">
          <p>&copy; 2026 BackdropAI. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

// Main Page
export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <BackdropPreview />
      <Features />
      <HowItWorks />
      <StatsBar />
      <Testimonials />
      <Pricing />
      <CTASection />
      <Footer />
    </main>
  );
}