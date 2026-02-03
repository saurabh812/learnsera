import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { 
  Search, 
  MapPin, 
  Clock, 
  Building2, 
  Filter,
  Briefcase,
  IndianRupee,
  ChevronRight,
  Sparkles,
  CheckCircle2
} from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

const domains = [
  "All Domains",
  "Development",
  "Data Science",
  "Design",
  "Marketing",
  "Business",
];

const internships = [
  {
    id: 1,
    title: "Frontend Developer Intern",
    company: "TechFlow Innovations",
    logo: "TF",
    location: "Remote / Pune",
    duration: "3 months",
    stipend: "₹15,000/month",
    skills: ["React", "TypeScript", "Tailwind CSS"],
    domain: "Development",
    isNew: true,
    applicants: 45,
    postedDate: "2 days ago",
  },
  {
    id: 2,
    title: "Data Analyst Intern",
    company: "DataSync Labs",
    logo: "DS",
    location: "Bangalore",
    duration: "6 months",
    stipend: "₹20,000/month",
    skills: ["Python", "SQL", "Tableau"],
    domain: "Data Science",
    isNew: true,
    applicants: 78,
    postedDate: "1 day ago",
  },
  {
    id: 3,
    title: "UI/UX Design Intern",
    company: "DesignCraft Studio",
    logo: "DC",
    location: "Remote",
    duration: "4 months",
    stipend: "₹12,000/month",
    skills: ["Figma", "User Research", "Prototyping"],
    domain: "Design",
    isNew: false,
    applicants: 32,
    postedDate: "5 days ago",
  },
  {
    id: 4,
    title: "Digital Marketing Intern",
    company: "GrowthPulse Agency",
    logo: "GP",
    location: "Mumbai",
    duration: "3 months",
    stipend: "₹10,000/month",
    skills: ["SEO", "Social Media", "Content Marketing"],
    domain: "Marketing",
    isNew: true,
    applicants: 56,
    postedDate: "3 days ago",
  },
  {
    id: 5,
    title: "Backend Developer Intern",
    company: "CloudNine Tech",
    logo: "CN",
    location: "Hyderabad",
    duration: "6 months",
    stipend: "₹18,000/month",
    skills: ["Node.js", "MongoDB", "AWS"],
    domain: "Development",
    isNew: false,
    applicants: 62,
    postedDate: "1 week ago",
  },
  {
    id: 6,
    title: "Business Analyst Intern",
    company: "StrategyFirst Consulting",
    logo: "SF",
    location: "Delhi NCR",
    duration: "4 months",
    stipend: "₹15,000/month",
    skills: ["Excel", "SQL", "PowerBI"],
    domain: "Business",
    isNew: true,
    applicants: 41,
    postedDate: "4 days ago",
  },
];

const eligibilitySteps = [
  {
    step: 1,
    title: "Complete Courses",
    description: "Finish at least one skill track with 80%+ quiz score",
  },
  {
    step: 2,
    title: "Build Portfolio",
    description: "Complete course projects and showcase your work",
  },
  {
    step: 3,
    title: "Apply & Match",
    description: "Apply to internships matching your skills",
  },
];

const Internships = () => {
  const [selectedDomain, setSelectedDomain] = useState("All Domains");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredInternships = internships.filter((internship) => {
    const matchesDomain = selectedDomain === "All Domains" || internship.domain === selectedDomain;
    const matchesSearch = internship.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         internship.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         internship.skills.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesDomain && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-20">
        {/* Hero Section */}
        <section className="py-16 gradient-hero text-primary-foreground relative overflow-hidden">
          <div 
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            }}
          />
          <div className="container relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="max-w-3xl"
            >
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary-foreground/20 text-sm font-medium mb-4 backdrop-blur-sm">
                <Sparkles className="w-4 h-4" />
                Virtual Internship Program
              </span>
              <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">
                Gain Real Work Experience
              </h1>
              <p className="text-xl text-primary-foreground/80 mb-8">
                Apply to internships at 500+ partner startups. Get hands-on experience, 
                mentorship, and a chance to launch your career.
              </p>

              {/* Eligibility Steps */}
              <div className="grid md:grid-cols-3 gap-4">
                {eligibilitySteps.map((item) => (
                  <div key={item.step} className="flex items-start gap-3 p-4 rounded-xl bg-primary-foreground/10 backdrop-blur-sm">
                    <div className="w-8 h-8 rounded-lg bg-primary-foreground/20 flex items-center justify-center flex-shrink-0 font-bold">
                      {item.step}
                    </div>
                    <div>
                      <h4 className="font-semibold mb-0.5">{item.title}</h4>
                      <p className="text-sm text-primary-foreground/70">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Search & Filter */}
        <section className="py-8 border-b border-border bg-card">
          <div className="container">
            <div className="flex flex-col md:flex-row gap-4">
              {/* Search */}
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Search internships, companies, or skills..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-12 h-12 text-base rounded-xl"
                />
              </div>

              {/* Domain Filters */}
              <div className="flex flex-wrap gap-2">
                {domains.map((domain) => (
                  <button
                    key={domain}
                    onClick={() => setSelectedDomain(domain)}
                    className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                      selectedDomain === domain
                        ? "bg-primary text-primary-foreground shadow-md"
                        : "bg-muted text-foreground hover:bg-muted/80"
                    }`}
                  >
                    {domain}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Internship Listings */}
        <section className="py-12">
          <div className="container">
            <div className="flex items-center justify-between mb-6">
              <p className="text-muted-foreground">
                Showing {filteredInternships.length} internships
              </p>
              <Button variant="ghost" size="sm" className="gap-2">
                <Filter className="w-4 h-4" />
                More Filters
              </Button>
            </div>

            <div className="space-y-4">
              {filteredInternships.map((internship, index) => (
                <motion.div
                  key={internship.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                >
                  <Link to={`/internships/${internship.id}`}>
                    <div className="group p-6 bg-card rounded-2xl border border-border/50 hover:border-primary/30 hover:shadow-lg transition-all">
                      <div className="flex flex-col md:flex-row md:items-center gap-4">
                        {/* Company Logo */}
                        <div className="w-14 h-14 rounded-xl gradient-hero flex items-center justify-center text-primary-foreground font-bold text-lg flex-shrink-0">
                          {internship.logo}
                        </div>

                        {/* Main Info */}
                        <div className="flex-1">
                          <div className="flex items-start justify-between gap-4 mb-2">
                            <div>
                              <div className="flex items-center gap-2 mb-1">
                                <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                                  {internship.title}
                                </h3>
                                {internship.isNew && (
                                  <Badge className="bg-accent/20 text-accent border-0 text-xs">
                                    New
                                  </Badge>
                                )}
                              </div>
                              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                <Building2 className="w-4 h-4" />
                                {internship.company}
                              </div>
                            </div>
                            <span className="text-lg font-semibold text-primary hidden md:block">
                              {internship.stipend}
                            </span>
                          </div>

                          {/* Meta */}
                          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-3">
                            <div className="flex items-center gap-1">
                              <MapPin className="w-4 h-4" />
                              {internship.location}
                            </div>
                            <div className="flex items-center gap-1">
                              <Clock className="w-4 h-4" />
                              {internship.duration}
                            </div>
                            <span className="md:hidden text-primary font-semibold">
                              {internship.stipend}
                            </span>
                          </div>

                          {/* Skills */}
                          <div className="flex flex-wrap items-center gap-2">
                            {internship.skills.map((skill) => (
                              <span
                                key={skill}
                                className="px-2.5 py-1 text-xs font-medium rounded-lg bg-muted text-foreground"
                              >
                                {skill}
                              </span>
                            ))}
                            <span className="text-xs text-muted-foreground ml-auto">
                              {internship.applicants} applicants • Posted {internship.postedDate}
                            </span>
                          </div>
                        </div>

                        {/* Arrow */}
                        <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all hidden md:block" />
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>

            {/* Empty State */}
            {filteredInternships.length === 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-16"
              >
                <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
                  <Briefcase className="w-10 h-10 text-muted-foreground" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">No internships found</h3>
                <p className="text-muted-foreground mb-4">
                  Try adjusting your search or filter criteria
                </p>
                <Button 
                  variant="outline" 
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedDomain("All Domains");
                  }}
                >
                  Clear Filters
                </Button>
              </motion.div>
            )}

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="mt-16 p-8 rounded-2xl bg-muted/50 text-center"
            >
              <h3 className="text-2xl font-display font-bold text-foreground mb-2">
                Not Eligible Yet?
              </h3>
              <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
                Complete our skill courses with passing quiz scores to unlock internship applications.
              </p>
              <Link to="/courses">
                <Button variant="hero" size="lg" className="group">
                  Start Learning Now
                  <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Internships;
