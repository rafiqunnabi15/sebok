import { AlertCircle, BarChart3, Users, Stethoscope } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HotlineButton from "@/components/HotlineButton";
import QuickLinkCard from "@/components/QuickLinkCard";

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="civic-gradient text-primary-foreground py-12 md:py-20">
          <div className="mobile-container md:max-w-4xl text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/15 rounded-full text-sm font-medium mb-6 animate-fade-in">
              <Stethoscope className="w-4 h-4" />
              <span>Rajshahi-2 Constituency</span>
            </div>
            
            <h1 className="text-3xl md:text-5xl font-bold leading-tight mb-4 animate-slide-up">
              রাজশাহী বদলে যাবে,
              <br />
              <span className="text-white/90">ডক্টর সাব-এর হাতে</span>
            </h1>
            
            <p className="text-lg md:text-xl text-white/80 max-w-lg mx-auto mb-8 animate-slide-up" style={{ animationDelay: "0.1s" }}>
              Rajshahi will change with Doctor Sab. Your voice matters - report issues, track development, and build our future together.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up" style={{ animationDelay: "0.2s" }}>
              <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-2xl px-6 py-4">
                <div className="text-center">
                  <span className="block text-2xl font-bold">1,200+</span>
                  <span className="text-sm text-white/70">Issues Resolved</span>
                </div>
                <div className="w-px h-10 bg-white/30" />
                <div className="text-center">
                  <span className="block text-2xl font-bold">5</span>
                  <span className="text-sm text-white/70">Major Projects</span>
                </div>
                <div className="w-px h-10 bg-white/30" />
                <div className="text-center">
                  <span className="block text-2xl font-bold">98%</span>
                  <span className="text-sm text-white/70">Satisfaction</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Quick Links Section */}
        <section className="py-10 md:py-16">
          <div className="mobile-container md:max-w-4xl">
            <h2 className="text-xl font-bold text-foreground mb-6">
              Quick Services
              <span className="block text-sm font-normal text-muted-foreground mt-1">দ্রুত সেবা</span>
            </h2>
            
            <div className="grid gap-4 md:grid-cols-2">
              <QuickLinkCard
                to="/report"
                icon={AlertCircle}
                title="Report an Issue"
                titleBn="সমস্যা জানান"
                description="Submit complaints about traffic, waste, healthcare, or security concerns in your area."
                variant="primary"
              />
              
              <QuickLinkCard
                to="/master-plan"
                icon={BarChart3}
                title="Track Development"
                titleBn="উন্নয়ন দেখুন"
                description="Monitor the progress of major projects including RMCH expansion, Hi-Tech Park, and EPZ."
                variant="secondary"
              />
              
              <QuickLinkCard
                to="/youth-hub"
                icon={Users}
                title="Youth Portal"
                titleBn="যুব পোর্টাল"
                description="Explore job opportunities in River Silicon City and training programs for entrepreneurs."
                variant="accent"
              />
              
              <QuickLinkCard
                to="/youth-hub"
                icon={Stethoscope}
                title="Healthcare Updates"
                titleBn="স্বাস্থ্য সেবা"
                description="Latest news on RMCH expansion and new healthcare facilities in the constituency."
                variant="primary"
              />
            </div>
          </div>
        </section>

        {/* Recent Activity */}
        <section className="py-10 md:py-16 bg-muted/30">
          <div className="mobile-container md:max-w-4xl">
            <h2 className="text-xl font-bold text-foreground mb-6">
              Recent Updates
              <span className="block text-sm font-normal text-muted-foreground mt-1">সাম্প্রতিক আপডেট</span>
            </h2>
            
            <div className="space-y-4">
              {[
                {
                  date: "Feb 1, 2024",
                  title: "RMCH Emergency Wing Construction Started",
                  titleBn: "আরএমসিএইচ জরুরি বিভাগ নির্মাণ শুরু",
                },
                {
                  date: "Jan 28, 2024",
                  title: "New Traffic Signal at Shaheb Bazaar",
                  titleBn: "সাহেব বাজারে নতুন ট্রাফিক সিগন্যাল",
                },
                {
                  date: "Jan 25, 2024",
                  title: "Women Entrepreneur Training Program Launched",
                  titleBn: "নারী উদ্যোক্তা প্রশিক্ষণ কর্মসূচি চালু",
                },
              ].map((update, index) => (
                <div
                  key={index}
                  className="bg-card rounded-2xl p-5 card-shadow border border-border
                             hover:border-primary/30 transition-all duration-300"
                >
                  <span className="text-xs text-muted-foreground">{update.date}</span>
                  <h4 className="font-medium text-foreground mt-1">{update.title}</h4>
                  <p className="text-sm text-muted-foreground mt-0.5">{update.titleBn}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <HotlineButton />
    </div>
  );
};

export default Index;
