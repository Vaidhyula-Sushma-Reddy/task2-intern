import { Link } from "wouter";
import { ArrowRight, Users, Shield, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="border-b bg-white">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 text-primary">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="none" className="w-8 h-8">
              <rect width="256" height="256" rx="64" fill="currentColor"/>
              <path d="M64 128H96L112 64L144 192L160 128H192" stroke="white" strokeWidth="24" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span className="font-bold text-xl text-foreground">TeamPulse</span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/sign-in">
              <Button variant="ghost" className="font-medium">Sign in</Button>
            </Link>
            <Link href="/sign-up">
              <Button className="font-medium">Get Started</Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1 flex flex-col">
        <section className="py-24 px-4 text-center flex flex-col items-center justify-center bg-gradient-to-b from-white to-gray-50 flex-1">
          <div className="max-w-3xl mx-auto space-y-8">
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-foreground leading-[1.1]">
              Manage your team with <span className="text-primary">confidence</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              The modern employee management system designed for HR leaders who care about craft. Fast, reliable, and beautifully designed.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8">
              <Link href="/sign-up">
                <Button size="lg" className="h-14 px-8 text-lg font-medium group">
                  Start for free
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
              <Link href="/sign-in">
                <Button size="lg" variant="outline" className="h-14 px-8 text-lg font-medium">
                  Sign in
                </Button>
              </Link>
            </div>
          </div>
        </section>

        <section className="py-24 bg-white px-4 border-t">
          <div className="max-w-5xl mx-auto">
            <div className="grid md:grid-cols-3 gap-12">
              <div className="space-y-4">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                  <Users className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold">Centralized Directory</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Keep all your employee data in one beautifully organized place. Search, filter, and manage with lightning speed.
                </p>
              </div>
              <div className="space-y-4">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                  <Shield className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold">Secure & Private</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Enterprise-grade security built-in. Granular access controls ensure sensitive HR data stays strictly confidential.
                </p>
              </div>
              <div className="space-y-4">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                  <Zap className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold">Instant Insights</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Real-time analytics on your organization's structure, payroll, and growth. Make decisions backed by data.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t py-8 bg-white text-center">
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} TeamPulse. Built with precision.
        </p>
      </footer>
    </div>
  );
}
