import Link from "next/link";
import { ArrowLeft, Home, BookOpen, HelpCircle, Briefcase } from "lucide-react";
import { SectionContainer } from "@/components/ui/SectionContainer";

export const metadata = {
  title: "404 - Page Not Found | RupeeValcore",
  description: "The page you are looking for could not be found. Explore RupeeValcore financial education programs, assessment tools, or career opportunities.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center py-20 px-4">
      <SectionContainer className="max-w-2xl text-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent/10 border border-accent/25 text-accent text-xs font-mono font-semibold uppercase tracking-wider mb-6">
          Error 404
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl font-heading font-black text-foreground tracking-tight mb-4">
          Page Not Found
        </h1>

        <p className="text-muted-foreground text-base sm:text-lg max-w-lg mx-auto mb-10 leading-relaxed">
          The link you followed may be broken, or the page may have been moved.
          Explore our primary educational offerings or return to the homepage.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 max-w-lg mx-auto mb-8 text-left">
          <Link
            href="/"
            className="p-4 rounded-2xl border border-white/10 bg-white/[0.02] hover:bg-white/[0.05] hover:border-accent/40 transition-all group flex items-center gap-3.5"
          >
            <div className="p-2.5 rounded-xl bg-accent/15 text-accent group-hover:bg-accent group-hover:text-accent-foreground transition-colors shrink-0">
              <Home className="w-5 h-5" />
            </div>
            <div>
              <div className="font-heading font-bold text-sm text-foreground group-hover:text-accent transition-colors">
                Homepage
              </div>
              <div className="text-xs text-muted-foreground">
                Return to RupeeValcore overview
              </div>
            </div>
          </Link>

          <Link
            href="/tools/financial-knowledge"
            className="p-4 rounded-2xl border border-white/10 bg-white/[0.02] hover:bg-white/[0.05] hover:border-accent/40 transition-all group flex items-center gap-3.5"
          >
            <div className="p-2.5 rounded-xl bg-accent/15 text-accent group-hover:bg-accent group-hover:text-accent-foreground transition-colors shrink-0">
              <HelpCircle className="w-5 h-5" />
            </div>
            <div>
              <div className="font-heading font-bold text-sm text-foreground group-hover:text-accent transition-colors">
                Knowledge Quiz
              </div>
              <div className="text-xs text-muted-foreground">
                10-question financial check
              </div>
            </div>
          </Link>

          <Link
            href="/schools"
            className="p-4 rounded-2xl border border-white/10 bg-white/[0.02] hover:bg-white/[0.05] hover:border-accent/40 transition-all group flex items-center gap-3.5"
          >
            <div className="p-2.5 rounded-xl bg-accent/15 text-accent group-hover:bg-accent group-hover:text-accent-foreground transition-colors shrink-0">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <div className="font-heading font-bold text-sm text-foreground group-hover:text-accent transition-colors">
                School Programs
              </div>
              <div className="text-xs text-muted-foreground">
                Student financial capability & life-skills development
              </div>
            </div>
          </Link>

          <Link
            href="/careers"
            className="p-4 rounded-2xl border border-white/10 bg-white/[0.02] hover:bg-white/[0.05] hover:border-accent/40 transition-all group flex items-center gap-3.5"
          >
            <div className="p-2.5 rounded-xl bg-accent/15 text-accent group-hover:bg-accent group-hover:text-accent-foreground transition-colors shrink-0">
              <Briefcase className="w-5 h-5" />
            </div>
            <div>
              <div className="font-heading font-bold text-sm text-foreground group-hover:text-accent transition-colors">
                Careers & Hiring
              </div>
              <div className="text-xs text-muted-foreground">
                Join our educator team
              </div>
            </div>
          </Link>
        </div>

        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-accent text-accent-foreground font-heading font-bold text-sm hover:opacity-95 transition-opacity"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
        </div>
      </SectionContainer>
    </div>
  );
}
