import { useState } from "react";
import { Camera, MapPin, Send, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HotlineButton from "@/components/HotlineButton";
import StatusBadge from "@/components/StatusBadge";

const categories = [
  { id: "traffic", label: "Traffic", labelBn: "ট্রাফিক", icon: "🚦" },
  { id: "waste", label: "Waste", labelBn: "বর্জ্য", icon: "🗑️" },
  { id: "healthcare", label: "Healthcare", labelBn: "স্বাস্থ্য", icon: "🏥" },
  { id: "security", label: "Security", labelBn: "নিরাপত্তা", icon: "🛡️" },
];

const mockComplaints = [
  {
    id: 1,
    category: "traffic",
    description: "Broken traffic light at Shaheb Bazaar intersection",
    status: "in-review" as const,
    date: "Feb 1, 2024",
  },
  {
    id: 2,
    category: "waste",
    description: "Garbage not collected for 3 days in Upashahar",
    status: "resolved" as const,
    date: "Jan 28, 2024",
  },
];

const ReportIssue = () => {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("");
  const [showForm, setShowForm] = useState(true);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCategory || !description) {
      toast.error("Please fill in all required fields");
      return;
    }
    toast.success("Your complaint has been submitted successfully!");
    setSelectedCategory(null);
    setDescription("");
    setLocation("");
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        {/* Hero */}
        <section className="bg-primary text-primary-foreground py-8">
          <div className="mobile-container md:max-w-4xl text-center">
            <h1 className="text-2xl md:text-3xl font-bold mb-2">
              Report an Issue
              <span className="block text-lg font-normal opacity-80 mt-1">সমস্যা জানান</span>
            </h1>
            <p className="text-sm opacity-70">
              Your voice helps us improve Rajshahi-2
            </p>
          </div>
        </section>

        {/* Tab Navigation */}
        <div className="border-b border-border bg-card sticky top-16 z-30">
          <div className="mobile-container md:max-w-4xl flex">
            <button
              onClick={() => setShowForm(true)}
              className={`flex-1 py-4 text-sm font-medium border-b-2 transition-colors
                         ${showForm
                           ? "border-primary text-primary"
                           : "border-transparent text-muted-foreground hover:text-foreground"
                         }`}
            >
              New Report
            </button>
            <button
              onClick={() => setShowForm(false)}
              className={`flex-1 py-4 text-sm font-medium border-b-2 transition-colors
                         ${!showForm
                           ? "border-primary text-primary"
                           : "border-transparent text-muted-foreground hover:text-foreground"
                         }`}
            >
              My Reports
            </button>
          </div>
        </div>

        <div className="mobile-container md:max-w-4xl py-8">
          {showForm ? (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Category Selection */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-3">
                  Select Category <span className="text-muted-foreground">(বিষয় নির্বাচন করুন)</span>
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {categories.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`p-4 rounded-2xl border-2 text-left transition-all duration-200
                                 ${selectedCategory === cat.id
                                   ? "border-primary bg-primary/5"
                                   : "border-border bg-card hover:border-primary/40"
                                 }`}
                    >
                      <span className="text-2xl mb-2 block">{cat.icon}</span>
                      <span className="font-medium text-foreground">{cat.label}</span>
                      <span className="block text-xs text-muted-foreground">{cat.labelBn}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Description <span className="text-muted-foreground">(বিবরণ)</span>
                </label>
                <Textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe the issue in detail..."
                  className="min-h-[120px] rounded-xl"
                />
              </div>

              {/* Location */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Location <span className="text-muted-foreground">(অবস্থান)</span>
                </label>
                <div className="relative">
                  <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="Enter location or use GPS"
                    className="pl-12 rounded-xl h-12"
                  />
                </div>
              </div>

              {/* Photo Upload */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Photo (Optional) <span className="text-muted-foreground">(ছবি)</span>
                </label>
                <button
                  type="button"
                  className="w-full p-6 rounded-2xl border-2 border-dashed border-border 
                             bg-muted/30 hover:border-primary/40 hover:bg-muted/50
                             transition-colors flex flex-col items-center gap-2"
                >
                  <Camera className="w-8 h-8 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">Tap to add photo</span>
                </button>
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                size="lg"
                className="w-full h-14 text-base rounded-xl gap-2"
              >
                <Send className="w-5 h-5" />
                Submit Report
              </Button>
            </form>
          ) : (
            <div className="space-y-4">
              {mockComplaints.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-muted-foreground">No reports yet</p>
                </div>
              ) : (
                mockComplaints.map((complaint) => (
                  <div
                    key={complaint.id}
                    className="bg-card rounded-2xl p-5 card-shadow border border-border
                               hover:border-primary/30 transition-all"
                  >
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <div className="flex-1">
                        <span className="text-xs text-muted-foreground">{complaint.date}</span>
                        <p className="font-medium text-foreground mt-1">{complaint.description}</p>
                      </div>
                      <ChevronRight className="w-5 h-5 text-muted-foreground shrink-0" />
                    </div>
                    <StatusBadge status={complaint.status} />
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </main>

      <Footer />
      <HotlineButton />
    </div>
  );
};

export default ReportIssue;
