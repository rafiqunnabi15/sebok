import { GraduationCap, Briefcase, Users, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HotlineButton from "@/components/HotlineButton";
import JobCard from "@/components/JobCard";

const jobs = [
  {
    title: "Software Developer",
    company: "River Silicon City IT Hub",
    location: "Rajshahi",
    type: "Full-time",
    salary: "৳ 40-60K/month",
  },
  {
    title: "Data Entry Operator",
    company: "Hi-Tech Park",
    location: "Rajshahi",
    type: "Part-time",
    salary: "৳ 15-20K/month",
  },
  {
    title: "Customer Service Executive",
    company: "Digital Bangladesh Center",
    location: "Rajshahi",
    type: "Full-time",
    salary: "৳ 25-35K/month",
  },
  {
    title: "Quality Control Inspector",
    company: "EPZ Factory",
    location: "Rajshahi EPZ",
    type: "Full-time",
    salary: "৳ 30-45K/month",
  },
];

const programs = [
  {
    title: "Women Entrepreneur Training",
    titleBn: "নারী উদ্যোক্তা প্রশিক্ষণ",
    description: "6-week program covering business fundamentals, digital marketing, and financial literacy",
    duration: "6 Weeks",
    icon: Users,
  },
  {
    title: "IT Skills Bootcamp",
    titleBn: "আইটি দক্ষতা বুটক্যাম্প",
    description: "Learn web development, mobile apps, and data analysis. Job placement assistance included.",
    duration: "12 Weeks",
    icon: Briefcase,
  },
  {
    title: "Silk Craft Revival Workshop",
    titleBn: "রেশম শিল্প পুনরুজ্জীবন কর্মশালা",
    description: "Traditional silk weaving techniques combined with modern design principles",
    duration: "4 Weeks",
    icon: GraduationCap,
  },
];

const YouthHub = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        {/* Hero */}
        <section className="bg-gradient-to-br from-primary to-civic-light text-primary-foreground py-8">
          <div className="mobile-container md:max-w-4xl text-center">
            <h1 className="text-2xl md:text-3xl font-bold mb-2">
              Youth & Entrepreneur Hub
              <span className="block text-lg font-normal opacity-80 mt-1">যুব ও উদ্যোক্তা কেন্দ্র</span>
            </h1>
            <p className="text-sm opacity-70 max-w-md mx-auto">
              Empowering the next generation of Rajshahi with skills, jobs, and opportunities
            </p>
          </div>
        </section>

        {/* Stats */}
        <section className="py-6 border-b border-border">
          <div className="mobile-container md:max-w-4xl">
            <div className="flex items-center justify-around">
              <div className="text-center">
                <span className="block text-2xl font-bold text-primary">500+</span>
                <span className="text-xs text-muted-foreground">Jobs Available</span>
              </div>
              <div className="w-px h-10 bg-border" />
              <div className="text-center">
                <span className="block text-2xl font-bold text-secondary">1,200</span>
                <span className="text-xs text-muted-foreground">Trained This Year</span>
              </div>
              <div className="w-px h-10 bg-border" />
              <div className="text-center">
                <span className="block text-2xl font-bold text-civic">85%</span>
                <span className="text-xs text-muted-foreground">Placement Rate</span>
              </div>
            </div>
          </div>
        </section>

        {/* Jobs Section */}
        <section className="py-8">
          <div className="mobile-container md:max-w-4xl">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-foreground">
                Job Opportunities
                <span className="block text-sm font-normal text-muted-foreground mt-1">চাকরির সুযোগ</span>
              </h2>
              <Button variant="ghost" size="sm" className="text-primary">
                View All
                <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              {jobs.map((job, index) => (
                <JobCard key={index} {...job} />
              ))}
            </div>
          </div>
        </section>

        {/* Training Programs */}
        <section className="py-8 bg-muted/30">
          <div className="mobile-container md:max-w-4xl">
            <h2 className="text-xl font-bold text-foreground mb-6">
              Training Programs
              <span className="block text-sm font-normal text-muted-foreground mt-1">প্রশিক্ষণ কর্মসূচি</span>
            </h2>

            <div className="space-y-4">
              {programs.map((program, index) => (
                <div
                  key={index}
                  className="bg-card rounded-2xl p-5 card-shadow border border-border
                             hover:border-primary/30 transition-all duration-300"
                >
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-accent rounded-xl shrink-0">
                      <program.icon className="w-6 h-6 text-accent-foreground" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <div>
                          <h4 className="font-semibold text-foreground">{program.title}</h4>
                          <p className="text-sm text-muted-foreground">{program.titleBn}</p>
                        </div>
                        <span className="shrink-0 px-3 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full">
                          {program.duration}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {program.description}
                      </p>
                      <Button variant="link" className="px-0 mt-2 h-auto text-primary">
                        Register Now
                        <ArrowRight className="w-4 h-4 ml-1" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-10">
          <div className="mobile-container md:max-w-4xl">
            <div className="bg-secondary/10 rounded-2xl p-6 text-center border border-secondary/20">
              <h3 className="text-xl font-bold text-foreground mb-2">
                Are you a woman entrepreneur?
              </h3>
              <p className="text-muted-foreground mb-4">
                আপনি কি নারী উদ্যোক্তা? বিনামূল্যে প্রশিক্ষণ ও সহায়তা পান
              </p>
              <Button size="lg" className="gap-2">
                <Users className="w-5 h-5" />
                Register for Free Training
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <HotlineButton />
    </div>
  );
};

export default YouthHub;
