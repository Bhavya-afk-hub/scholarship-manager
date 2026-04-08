import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Search, FileText, BarChart3, ArrowRight, Star, Users, Award, GraduationCap, LogIn } from "lucide-react";
import heroImage from "@/assets/hero-illustration.jpg";

const Index = () => {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 border-b bg-card/80 backdrop-blur-lg">
        <div className="container flex h-16 items-center justify-between">
          <Link to="/" className="flex items-center gap-2 font-display text-xl font-bold">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
              <GraduationCap className="h-5 w-5 text-primary-foreground" />
            </div>
            ScholarTrack
          </Link>
          <div className="flex items-center gap-2">
            <Link to="/login">
              <Button variant="ghost">
                <LogIn className="mr-2 h-4 w-4" /> Login
              </Button>
            </Link>
            <Link to="/register">
              <Button variant="hero" size="sm">Get Started</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden" style={{ background: "var(--hero-gradient)" }}>
        <div className="container relative z-10 flex flex-col items-center gap-8 py-20 text-center lg:flex-row lg:py-28 lg:text-left">
          <div className="flex-1 space-y-6">
            <h1 className="font-display text-4xl font-extrabold tracking-tight text-primary-foreground md:text-5xl lg:text-6xl animate-fade-in">
              Fund Your Future,<br />
              <span className="opacity-90">One Scholarship at a Time</span>
            </h1>
            <p className="mx-auto max-w-lg text-lg text-primary-foreground/80 lg:mx-0 animate-fade-in" style={{ animationDelay: "0.1s" }}>
              Discover thousands of scholarships, track your applications, and manage financial aid — all in one place.
            </p>
            <div className="flex flex-wrap justify-center gap-3 lg:justify-start animate-fade-in" style={{ animationDelay: "0.2s" }}>
              <Link to="/register">
                <Button variant="hero-outline" size="lg" className="text-base">
                  Get Started Free <ArrowRight className="ml-1 h-4 w-4" />
                </Button>
              </Link>
              <Link to="/login">
                <Button variant="hero-outline" size="lg" className="text-base">
                  Sign In
                </Button>
              </Link>
            </div>
          </div>
          <div className="flex-1 animate-fade-in" style={{ animationDelay: "0.3s" }}>
            <img src={heroImage} alt="Scholarships and education illustration" width={1280} height={720} className="w-full max-w-lg rounded-2xl shadow-2xl mx-auto" />
          </div>
        </div>
        <div className="absolute -bottom-20 left-1/2 h-40 w-[120%] -translate-x-1/2 bg-background rounded-[50%]" />
      </section>

      {/* Stats */}
      <section className="container -mt-8 relative z-10">
        <div className="grid gap-4 md:grid-cols-3">
          {[
            { icon: Award, label: "Scholarships Listed", value: "2,500+" },
            { icon: Users, label: "Students Helped", value: "50,000+" },
            { icon: Star, label: "Total Awarded", value: "$12M+" },
          ].map((stat) => (
            <Card key={stat.label} className="text-center shadow-[var(--card-shadow)]">
              <CardContent className="flex flex-col items-center gap-2 p-6">
                <stat.icon className="h-8 w-8 text-primary" />
                <p className="font-display text-2xl font-bold">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="container py-20">
        <div className="mb-12 text-center">
          <h2 className="font-display text-3xl font-bold">How It Works</h2>
          <p className="mt-2 text-muted-foreground">Three simple steps to start your scholarship journey</p>
        </div>
        <div className="grid gap-8 md:grid-cols-3">
          {[
            { icon: Search, title: "Search & Discover", desc: "Browse scholarships filtered by category, amount, and eligibility." },
            { icon: FileText, title: "Apply with Ease", desc: "Submit applications directly through our streamlined platform." },
            { icon: BarChart3, title: "Track Progress", desc: "Monitor application statuses and upcoming deadlines in your dashboard." },
          ].map((step, i) => (
            <div key={step.title} className="flex flex-col items-center text-center space-y-4 animate-fade-in" style={{ animationDelay: `${i * 0.1}s` }}>
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10">
                <step.icon className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-display text-xl font-semibold">{step.title}</h3>
              <p className="text-sm text-muted-foreground max-w-xs">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Demo credentials */}
      <section className="bg-secondary/50 py-16">
        <div className="container text-center space-y-6">
          <h2 className="font-display text-3xl font-bold">Try the Demo</h2>
          <p className="text-muted-foreground">Use these credentials to explore the platform</p>
          <div className="grid gap-4 md:grid-cols-2 max-w-2xl mx-auto">
            <Card>
              <CardContent className="p-6 space-y-2">
                <p className="font-display font-semibold text-lg">Student Account</p>
                <p className="text-sm text-muted-foreground">student@scholartrack.com</p>
                <p className="text-sm text-muted-foreground">Password: student123</p>
                <Link to="/login"><Button className="mt-2 w-full">Login as Student</Button></Link>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 space-y-2">
                <p className="font-display font-semibold text-lg">Admin Account</p>
                <p className="text-sm text-muted-foreground">admin@scholartrack.com</p>
                <p className="text-sm text-muted-foreground">Password: admin123</p>
                <Link to="/login"><Button variant="outline" className="mt-2 w-full">Login as Admin</Button></Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container py-20 text-center">
        <div className="mx-auto max-w-2xl space-y-6">
          <h2 className="font-display text-3xl font-bold">Ready to Fund Your Education?</h2>
          <p className="text-muted-foreground">Join thousands of students who have found their perfect scholarship match.</p>
          <Link to="/register">
            <Button variant="hero" size="lg" className="text-base">
              Get Started Today <ArrowRight className="ml-1 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-card">
        <div className="container py-8 text-center text-sm text-muted-foreground">
          © 2026 ScholarTrack. All rights reserved.
        </div>
      </footer>
    </div>
  );
};

export default Index;
