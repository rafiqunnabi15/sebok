import { TrendingUp, Wallet, Building2 } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HotlineButton from "@/components/HotlineButton";
import ProgressCard from "@/components/ProgressCard";

const projects = [
  {
    title: "RMCH 3,000 Bed Expansion",
    titleBn: "আরএমসিএইচ ৩,০০০ শয্যা সম্প্রসারণ",
    progress: 45,
    budget: "৳ 850 Crore",
    target: "Dec 2025",
  },
  {
    title: "Hi-Tech Park Production",
    titleBn: "হাই-টেক পার্ক উৎপাদন",
    progress: 68,
    budget: "৳ 250 Crore",
    target: "Jun 2025",
  },
  {
    title: "Establishment of EPZ",
    titleBn: "ইপিজেড স্থাপন",
    progress: 25,
    budget: "৳ 1,200 Crore",
    target: "Dec 2026",
  },
  {
    title: "River Silicon City Development",
    titleBn: "রিভার সিলিকন সিটি উন্নয়ন",
    progress: 35,
    budget: "৳ 500 Crore",
    target: "Mar 2026",
  },
  {
    title: "Padma Water Supply Project",
    titleBn: "পদ্মা পানি সরবরাহ প্রকল্প",
    progress: 82,
    budget: "৳ 180 Crore",
    target: "Mar 2025",
  },
];

const budgetAllocation = [
  { sector: "Healthcare", amount: "৳ 1,100 Cr", percentage: 35 },
  { sector: "Infrastructure", amount: "৳ 950 Cr", percentage: 30 },
  { sector: "Industry & Employment", amount: "৳ 700 Cr", percentage: 22 },
  { sector: "Education & Youth", amount: "৳ 400 Cr", percentage: 13 },
];

const MasterPlan = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        {/* Hero */}
        <section className="bg-secondary text-secondary-foreground py-8">
          <div className="mobile-container md:max-w-4xl text-center">
            <h1 className="text-2xl md:text-3xl font-bold mb-2">
              Master Plan Tracker
              <span className="block text-lg font-normal opacity-80 mt-1">উন্নয়ন অগ্রগতি</span>
            </h1>
            <p className="text-sm opacity-70">
              Transparent progress on major development initiatives
            </p>
          </div>
        </section>

        {/* Stats Overview */}
        <section className="py-8 border-b border-border">
          <div className="mobile-container md:max-w-4xl">
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center p-4 bg-card rounded-2xl card-shadow">
                <TrendingUp className="w-6 h-6 text-primary mx-auto mb-2" />
                <span className="block text-2xl font-bold text-foreground">5</span>
                <span className="text-xs text-muted-foreground">Active Projects</span>
              </div>
              <div className="text-center p-4 bg-card rounded-2xl card-shadow">
                <Wallet className="w-6 h-6 text-secondary mx-auto mb-2" />
                <span className="block text-2xl font-bold text-foreground">৳ 3.1K Cr</span>
                <span className="text-xs text-muted-foreground">Total Budget</span>
              </div>
              <div className="text-center p-4 bg-card rounded-2xl card-shadow">
                <Building2 className="w-6 h-6 text-civic mx-auto mb-2" />
                <span className="block text-2xl font-bold text-foreground">51%</span>
                <span className="text-xs text-muted-foreground">Avg Progress</span>
              </div>
            </div>
          </div>
        </section>

        {/* Projects */}
        <section className="py-8">
          <div className="mobile-container md:max-w-4xl">
            <h2 className="text-xl font-bold text-foreground mb-6">
              Project Progress
              <span className="block text-sm font-normal text-muted-foreground mt-1">প্রকল্প অগ্রগতি</span>
            </h2>

            <div className="grid gap-4 md:grid-cols-2">
              {projects.map((project, index) => (
                <ProgressCard
                  key={index}
                  title={project.title}
                  titleBn={project.titleBn}
                  progress={project.progress}
                  budget={project.budget}
                  target={project.target}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Budget Transparency */}
        <section className="py-8 bg-muted/30">
          <div className="mobile-container md:max-w-4xl">
            <h2 className="text-xl font-bold text-foreground mb-6">
              Budget Transparency
              <span className="block text-sm font-normal text-muted-foreground mt-1">বাজেট স্বচ্ছতা</span>
            </h2>

            <div className="bg-card rounded-2xl p-5 card-shadow border border-border">
              <div className="space-y-4">
                {budgetAllocation.map((item, index) => (
                  <div key={index}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium text-foreground">{item.sector}</span>
                      <span className="text-sm text-muted-foreground">{item.amount}</span>
                    </div>
                    <div className="h-3 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-primary rounded-full transition-all duration-500"
                        style={{ width: `${item.percentage}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-4 border-t border-border">
                <p className="text-xs text-muted-foreground text-center">
                  Last updated: February 1, 2024 | Data source: MP Office
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <HotlineButton />
    </div>
  );
};

export default MasterPlan;
