import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Building2, MapPin, Clock, CheckCircle2, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const internships = [
  {
    id: 1,
    title: "Frontend Developer Intern",
    company: "TechFlow Innovations",
    location: "Remote / Pune",
    duration: "3 months",
    stipend: "₹15,000/month",
    skills: ["React", "TypeScript", "Tailwind CSS"],
    isNew: true,
  },
  {
    id: 2,
    title: "Data Analyst Intern",
    company: "DataSync Labs",
    location: "Bangalore",
    duration: "6 months",
    stipend: "₹20,000/month",
    skills: ["Python", "SQL", "Tableau"],
    isNew: true,
  },
  {
    id: 3,
    title: "UI/UX Design Intern",
    company: "DesignCraft Studio",
    location: "Remote",
    duration: "4 months",
    stipend: "₹12,000/month",
    skills: ["Figma", "User Research", "Prototyping"],
    isNew: false,
  },
];

const howItWorks = [
  {
    step: 1,
    title: "Complete Courses",
    description: "Finish skill-aligned courses with passing assessment scores.",
  },
  {
    step: 2,
    title: "Build Your Profile",
    description: "Showcase certificates, quiz scores, and project portfolio.",
  },
  {
    step: 3,
    title: "Get Matched",
    description: "Our AI matches you with internships based on your skills.",
  },
  {
    step: 4,
    title: "Start Working",
    description: "Begin your internship with mentor support and task management.",
  },
];

export function InternshipSection() {
  return (
    <section className="py-24 bg-foreground text-background relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)`,
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      <div className="container relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/20 text-accent text-sm font-medium mb-4">
            <Sparkles className="w-4 h-4" />
            Virtual Internship Program
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-background mb-4">
            Learn Skills. Land Internships.
            <span className="text-gradient-accent block mt-2">Build Your Career.</span>
          </h2>
          <p className="text-lg text-background/70">
            Partner with 500+ startups and mid-scale companies. 
            Gain real work experience while you learn.
          </p>
        </motion.div>

        {/* Two Column Layout */}
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* How It Works */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="text-2xl font-display font-bold text-background mb-8">
              How It Works
            </h3>
            <div className="space-y-6">
              {howItWorks.map((item, index) => (
                <div key={item.step} className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl gradient-hero flex items-center justify-center text-primary-foreground font-bold">
                    {item.step}
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-background mb-1">
                      {item.title}
                    </h4>
                    <p className="text-background/60">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <Link to="/internships" className="inline-block mt-8">
              <Button variant="accent" size="lg" className="group">
                Join Internship Track
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </motion.div>

          {/* Featured Internships */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="space-y-4"
          >
            <h3 className="text-2xl font-display font-bold text-background mb-6">
              Featured Opportunities
            </h3>
            {internships.map((internship, index) => (
              <motion.div
                key={internship.id}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: 0.3 + index * 0.1 }}
                className="p-5 rounded-2xl bg-background/5 border border-background/10 hover:bg-background/10 transition-colors cursor-pointer group"
              >
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="text-lg font-semibold text-background group-hover:text-accent transition-colors">
                        {internship.title}
                      </h4>
                      {internship.isNew && (
                        <Badge className="bg-accent/20 text-accent border-0 text-xs">
                          New
                        </Badge>
                      )}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-background/60">
                      <Building2 className="w-4 h-4" />
                      {internship.company}
                    </div>
                  </div>
                  <span className="text-sm font-semibold text-accent">
                    {internship.stipend}
                  </span>
                </div>

                <div className="flex items-center gap-4 text-sm text-background/60 mb-3">
                  <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    {internship.location}
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {internship.duration}
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {internship.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 text-xs font-medium rounded-lg bg-background/10 text-background/80"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}

            <Link 
              to="/internships" 
              className="flex items-center justify-center gap-2 p-4 rounded-xl border border-dashed border-background/20 text-background/60 hover:text-background hover:border-background/40 transition-colors"
            >
              View All Internships
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
