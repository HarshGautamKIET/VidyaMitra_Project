import { Link } from "react-router-dom";
import {
  FileText, Mic, Map, Brain, Zap, BookOpen, Target, TrendingUp,
  CheckCircle, ArrowRight, Star, Users, Award, BarChart3,
  ChevronRight, GraduationCap, Briefcase, Sparkles, Play,
  Shield, Globe, Clock,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

// ─── Data ────────────────────────────────────────────────────────────────────

const SCENARIOS = [
  {
    icon: FileText,
    badge: "Resume AI",
    badgeColor: "bg-violet-100 text-violet-700",
    gradient: "from-violet-500 to-indigo-600",
    lightBg: "bg-violet-50",
    borderColor: "border-violet-100",
    hoverBorder: "hover:border-violet-300",
    title: "Personalized Resume Evaluation",
    tagline: "Scenario 1",
    description:
      "A final-year engineering student uploads her resume for AI evaluation. VidyaMitra identifies skill gaps — such as data visualization and cloud fundamentals — and suggests targeted courses to enhance her employability.",
    highlights: ["Instant AI skill gap detection", "Course recommendations", "Industry-aligned feedback"],
  },
  {
    icon: Mic,
    badge: "Mock Interview",
    badgeColor: "bg-emerald-100 text-emerald-700",
    gradient: "from-emerald-500 to-teal-600",
    lightBg: "bg-emerald-50",
    borderColor: "border-emerald-100",
    hoverBorder: "hover:border-emerald-300",
    title: "AI-Driven Mock Interview",
    tagline: "Scenario 2",
    description:
      "An MBA graduate uses VidyaMitra's AI interview simulator for realistic mock interviews. The system evaluates tone, confidence, and accuracy — delivering personalised feedback to sharpen communication and interview readiness.",
    highlights: ["Realistic AI interview rounds", "Tone & confidence analysis", "Personalised improvement plan"],
  },
  {
    icon: Map,
    badge: "Career Planner",
    badgeColor: "bg-orange-100 text-orange-700",
    gradient: "from-orange-500 to-rose-500",
    lightBg: "bg-orange-50",
    borderColor: "border-orange-100",
    hoverBorder: "hover:border-orange-300",
    title: "Career Path & Upskilling Planner",
    tagline: "Scenario 3",
    description:
      "A working professional exploring data science uses VidyaMitra to analyse transferable strengths, discover learning paths and certifications, and build a step-by-step roadmap for a smooth career transition.",
    highlights: ["Transferable skill mapping", "Certification recommendations", "Week-by-week roadmap"],
  },
];

const FEATURES = [
  { icon: Brain,     title: "AI-Powered Analysis",       desc: "GPT-4 driven intelligence parses and evaluates every aspect of your profile.",         color: "text-violet-600",  bg: "bg-violet-50"  },
  { icon: Target,    title: "Skill Gap Identification",   desc: "Precise mapping between your current skills and industry-required competencies.",       color: "text-indigo-600",  bg: "bg-indigo-50"  },
  { icon: BookOpen,  title: "Adaptive Learning Plans",    desc: "Personalised week-by-week training plans generated from your unique skill profile.",    color: "text-blue-600",    bg: "bg-blue-50"    },
  { icon: Zap,       title: "Instant Quiz Assessments",   desc: "Adaptive quizzes that measure comprehension and adjust difficulty in real time.",        color: "text-emerald-600", bg: "bg-emerald-50" },
  { icon: Mic,       title: "Voice-Enabled Interviews",   desc: "Speak your answers — our AI transcribes, analyses, and scores your responses live.",    color: "text-teal-600",    bg: "bg-teal-50"    },
  { icon: BarChart3, title: "Progress Analytics",         desc: "Rich dashboards track every milestone from resume upload to interview readiness.",       color: "text-orange-600",  bg: "bg-orange-50"  },
];

const STEPS = [
  { step: "01", icon: FileText, title: "Upload Your Resume",     desc: "Drop your PDF or DOCX resume. Our AI extracts skills, experience, and education automatically.",                                color: "from-violet-500 to-indigo-500" },
  { step: "02", icon: Target,   title: "Define Your Goal",       desc: "Choose a target job role or career path. VidyaMitra maps your readiness score against industry benchmarks.",                  color: "from-indigo-500 to-blue-500"   },
  { step: "03", icon: TrendingUp, title: "Follow Your Roadmap",  desc: "Execute a personalised training plan, pass adaptive quizzes, and ace mock interviews — all in one platform.",                 color: "from-blue-500 to-emerald-500"  },
];

const STATS = [
  { value: "98%",  label: "Skill Gap Accuracy",       icon: Target    },
  { value: "10K+", label: "Students Empowered",        icon: Users     },
  { value: "500+", label: "Career Paths Covered",      icon: Map       },
  { value: "4.9★", label: "Average User Rating",       icon: Star      },
];

const TESTIMONIALS = [
  { name: "Priya Sharma",   role: "Software Engineer @ Infosys",    avatar: "PS", quote: "VidyaMitra spotted the exact gaps in my resume that I had overlooked for months. Within six weeks I landed my dream role.", color: "bg-violet-100 text-violet-700" },
  { name: "Rahul Gupta",    role: "Data Analyst @ Flipkart",        avatar: "RG", quote: "The mock interview AI felt eerily real. The feedback on my tone and confidence was more detailed than any human coach gave me.", color: "bg-emerald-100 text-emerald-700" },
  { name: "Neha Verma",     role: "Product Manager @ Razorpay",     avatar: "NV", quote: "The career roadmap feature helped me pivot from MechE to Product Management with total clarity and zero guesswork.", color: "bg-orange-100 text-orange-700" },
];

// ─── Sub-components ──────────────────────────────────────────────────────────

function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border/40 bg-white/80 backdrop-blur-md">
      <div className="container flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-600 to-violet-600">
            <GraduationCap className="h-5 w-5 text-white" />
          </div>
          <span className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
            VidyaMitra
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-6 text-sm font-medium text-muted-foreground">
          {["Features", "Scenarios", "How It Works", "Testimonials"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replace(/\s+/g, "-")}`}
              className="transition-colors hover:text-foreground"
            >
              {item}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <Link to="/login">
            <Button variant="ghost" size="sm">Sign In</Button>
          </Link>
          <Link to="/register">
            <Button size="sm" className="bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white shadow-md">
              Get Started <ArrowRight className="ml-1 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>
    </nav>
  );
}

function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-indigo-50/40 to-white py-24 md:py-32">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-32 h-96 w-96 rounded-full bg-indigo-200/30 blur-3xl" />
        <div className="absolute -bottom-20 -left-32 h-80 w-80 rounded-full bg-violet-200/30 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-64 w-64 rounded-full bg-blue-100/20 blur-3xl" />
      </div>

      <div className="container relative text-center">
        <Badge
          className="mb-6 inline-flex items-center gap-1.5 rounded-full bg-indigo-50 border-indigo-200 text-indigo-700 px-4 py-1.5 text-sm font-medium"
        >
          <Sparkles className="h-3.5 w-3.5" />
          Powered by GPT-4 · Built for India's future workforce
        </Badge>

        <h1 className="mx-auto max-w-4xl text-5xl md:text-7xl font-extrabold tracking-tight leading-[1.1] mb-6">
          Your{" "}
          <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-600 bg-clip-text text-transparent animate-gradient-x">
            AI Career Companion
          </span>
          {" "}for the Digital Age
        </h1>

        <p className="mx-auto max-w-2xl text-lg md:text-xl text-muted-foreground leading-relaxed mb-10">
          VidyaMitra evaluates your resume, detects skill gaps, generates personalised learning
          plans, runs AI mock interviews, and maps your career path — all in one intelligent platform.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <Link to="/register">
            <Button size="lg" className="h-12 px-8 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white shadow-lg shadow-indigo-200 text-base font-semibold">
              Start for Free <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
          <a href="#scenarios">
            <Button size="lg" variant="outline" className="h-12 px-8 text-base font-semibold border-2 gap-2">
              <Play className="h-4 w-4 fill-current" /> See Scenarios
            </Button>
          </a>
        </div>

        {/* Stats bar */}
        <div className="inline-flex flex-wrap justify-center gap-x-10 gap-y-4 rounded-2xl border border-border/60 bg-white/70 backdrop-blur px-8 py-5 shadow-sm">
          {STATS.map(({ value, label, icon: Icon }) => (
            <div key={label} className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-50">
                <Icon className="h-4 w-4 text-indigo-600" />
              </div>
              <div className="text-left">
                <p className="text-lg font-bold text-foreground leading-none">{value}</p>
                <p className="text-xs text-muted-foreground">{label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ScenariosSection() {
  return (
    <section id="scenarios" className="py-24 bg-white">
      <div className="container">
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-indigo-50 border-indigo-200 text-indigo-700">Real-World Use Cases</Badge>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Three paths, one platform
          </h2>
          <p className="max-w-2xl mx-auto text-muted-foreground text-lg">
            Whether you're a fresh graduate, a postgrad, or a professional pivoting careers —
            VidyaMitra has an AI-powered journey crafted for you.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {SCENARIOS.map(({ icon: Icon, badge, badgeColor, gradient, lightBg, borderColor, hoverBorder, title, tagline, description, highlights }) => (
            <Card
              key={title}
              className={cn(
                "relative overflow-hidden border-2 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl",
                borderColor,
                hoverBorder
              )}
            >
              {/* Top gradient strip */}
              <div className={cn("h-1.5 w-full bg-gradient-to-r", gradient)} />

              <CardHeader className="pb-4">
                <div className="flex items-start justify-between mb-3">
                  <div className={cn("flex h-12 w-12 items-center justify-center rounded-xl", lightBg)}>
                    <Icon className={cn("h-6 w-6", `bg-gradient-to-br ${gradient} bg-clip-text`)} strokeWidth={1.5} />
                  </div>
                  <span className={cn("text-xs font-medium px-2 py-1 rounded-full", badgeColor)}>
                    {tagline}
                  </span>
                </div>
                <span className={cn("inline-block text-xs font-semibold px-2 py-0.5 rounded-full mb-2", badgeColor)}>
                  {badge}
                </span>
                <CardTitle className="text-xl leading-snug">{title}</CardTitle>
                <CardDescription className="text-sm leading-relaxed pt-1">{description}</CardDescription>
              </CardHeader>

              <CardContent>
                <ul className="space-y-2">
                  {highlights.map((h) => (
                    <li key={h} className="flex items-center gap-2 text-sm text-foreground">
                      <CheckCircle className="h-4 w-4 shrink-0 text-emerald-500" />
                      {h}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function FeaturesSection() {
  return (
    <section id="features" className="py-24 bg-slate-50">
      <div className="container">
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-emerald-50 border-emerald-200 text-emerald-700">Platform Capabilities</Badge>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Everything you need to succeed
          </h2>
          <p className="max-w-2xl mx-auto text-muted-foreground text-lg">
            A complete AI toolkit — from resume parsing to career analytics — designed to
            accelerate your professional growth at every stage.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map(({ icon: Icon, title, desc, color, bg }) => (
            <Card key={title} className="group border border-border hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5">
              <CardHeader className="pb-3">
                <div className={cn("mb-3 flex h-11 w-11 items-center justify-center rounded-xl transition-transform group-hover:scale-110", bg)}>
                  <Icon className={cn("h-5 w-5", color)} strokeWidth={1.5} />
                </div>
                <CardTitle className="text-lg">{title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-24 bg-white">
      <div className="container">
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-orange-50 border-orange-200 text-orange-700">Simple Process</Badge>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Three steps to transformation
          </h2>
          <p className="max-w-2xl mx-auto text-muted-foreground text-lg">
            Get from confused to confident in a structured, AI-guided journey that takes
            minutes to start and a career to complete.
          </p>
        </div>

        <div className="relative">
          {/* Connector line */}
          <div className="absolute top-16 left-1/2 -translate-x-1/2 hidden lg:block w-2/3 h-px bg-gradient-to-r from-violet-300 via-blue-300 to-emerald-300" />

          <div className="grid lg:grid-cols-3 gap-10">
            {STEPS.map(({ step, icon: Icon, title, desc, color }) => (
              <div key={step} className="relative flex flex-col items-center text-center group">
                <div className={cn(
                  "relative z-10 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-lg shadow-indigo-200/50 mb-6 transition-transform group-hover:scale-110",
                  color
                )}>
                  <Icon className="h-7 w-7" strokeWidth={1.5} />
                  <span className="absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full bg-white border-2 border-indigo-200 text-xs font-bold text-indigo-600">
                    {step}
                  </span>
                </div>
                <h3 className="text-xl font-bold mb-3">{title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed max-w-xs">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-24 bg-gradient-to-b from-slate-50 to-indigo-50/40">
      <div className="container">
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-violet-50 border-violet-200 text-violet-700">Student Stories</Badge>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Trusted by learners across India
          </h2>
          <p className="max-w-xl mx-auto text-muted-foreground text-lg">
            Real results from real students who let VidyaMitra guide their career journeys.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {TESTIMONIALS.map(({ name, role, avatar, quote, color }) => (
            <Card key={name} className="border border-border hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <CardHeader className="pb-4">
                <div className="flex items-center gap-3">
                  <div className={cn("flex h-10 w-10 items-center justify-center rounded-full font-bold text-sm", color)}>
                    {avatar}
                  </div>
                  <div>
                    <p className="font-semibold text-sm">{name}</p>
                    <p className="text-xs text-muted-foreground">{role}</p>
                  </div>
                </div>
                <div className="flex gap-0.5 mt-2">
                  {Array(5).fill(null).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground leading-relaxed italic">"{quote}"</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function TrustBannerSection() {
  const items = [
    { icon: Shield, label: "Enterprise-grade security" },
    { icon: Globe,  label: "Available across India"    },
    { icon: Clock,  label: "24/7 AI assistance"        },
    { icon: Award,  label: "Recognised by IIT alumni"  },
    { icon: Briefcase, label: "500+ hiring partners"   },
  ];
  return (
    <div className="border-y border-border bg-white py-4">
      <div className="container">
        <div className="flex flex-wrap justify-center gap-x-10 gap-y-3">
          {items.map(({ icon: Icon, label }) => (
            <div key={label} className="flex items-center gap-2 text-sm text-muted-foreground">
              <Icon className="h-4 w-4 text-indigo-500" />
              {label}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function CTASection() {
  return (
    <section className="py-24 bg-gradient-to-br from-indigo-600 via-violet-600 to-purple-700 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 h-64 w-64 rounded-full bg-white/5 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-white/5 blur-3xl" />
      </div>
      <div className="container relative text-center text-white">
        <div className="flex justify-center mb-6">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10 backdrop-blur border border-white/20">
            <GraduationCap className="h-8 w-8 text-white" />
          </div>
        </div>
        <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">
          Ready to own your career?
        </h2>
        <p className="text-indigo-200 text-lg md:text-xl max-w-xl mx-auto mb-10">
          Join thousands of learners who are closing skill gaps, acing interviews, and
          landing roles they love — with VidyaMitra as their guide.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link to="/register">
            <Button size="lg" className="h-12 px-10 bg-white text-indigo-700 hover:bg-indigo-50 font-bold text-base shadow-lg">
              Create Free Account <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
          <Link to="/login">
            <Button size="lg" variant="outline" className="h-12 px-10 border-white/40 text-white hover:bg-white/10 bg-transparent font-semibold text-base">
              Sign In
            </Button>
          </Link>
        </div>
        <p className="mt-6 text-sm text-indigo-300">No credit card required · Free forever for students</p>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border bg-white py-12">
      <div className="container">
        <div className="flex flex-col md:flex-row items-start justify-between gap-8">
          <div className="max-w-xs">
            <Link to="/" className="flex items-center gap-2 mb-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-600 to-violet-600">
                <GraduationCap className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
                VidyaMitra
              </span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed">
              AI-powered career guidance platform designed to empower every student and
              professional in India's digital economy.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-8 text-sm">
            <div>
              <p className="font-semibold mb-3">Platform</p>
              <ul className="space-y-2 text-muted-foreground">
                {["Resume Evaluation", "Mock Interviews", "Training Plans", "Skill Quizzes"].map((l) => (
                  <li key={l}><Link to="/register" className="hover:text-foreground transition-colors">{l}</Link></li>
                ))}
              </ul>
            </div>
            <div>
              <p className="font-semibold mb-3">Company</p>
              <ul className="space-y-2 text-muted-foreground">
                {["About", "Careers", "Blog", "Press"].map((l) => (
                  <li key={l}><a href="#" className="hover:text-foreground transition-colors">{l}</a></li>
                ))}
              </ul>
            </div>
            <div>
              <p className="font-semibold mb-3">Account</p>
              <ul className="space-y-2 text-muted-foreground">
                <li><Link to="/login"    className="hover:text-foreground transition-colors">Sign In</Link></li>
                <li><Link to="/register" className="hover:text-foreground transition-colors">Register</Link></li>
                <li><Link to="/dashboard" className="hover:text-foreground transition-colors">Dashboard</Link></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-border pt-6 text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} VidyaMitra. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-foreground transition-colors">Privacy</a>
            <a href="#" className="hover:text-foreground transition-colors">Terms</a>
            <a href="#" className="hover:text-foreground transition-colors">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

// ─── Page ────────────────────────────────────────────────────────────────────

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <TrustBannerSection />
        <ScenariosSection />
        <FeaturesSection />
        <HowItWorksSection />
        <TestimonialsSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
