import { motion } from "framer-motion";
import { 
  BookOpen, 
  Trophy, 
  Briefcase, 
  BarChart3, 
  Shield, 
  Zap,
  ArrowRight
} from "lucide-react";

const features = [
  {
    icon: BookOpen,
    title: "Structured Learning Paths",
    description: "Courses designed with clear progression. Master one chapter before moving to the next.",
    color: "primary",
  },
  {
    icon: Trophy,
    title: "Gamified Assessments",
    description: "Kahoot-style quizzes with timers, instant feedback, and competitive scoring.",
    color: "accent",
  },
  {
    icon: Briefcase,
    title: "Real Internships",
    description: "Direct pathways to internships at 500+ partner startups across India.",
    color: "success",
  },
  {
    icon: BarChart3,
    title: "Skill Analytics",
    description: "Track your progress, identify strengths, and get personalized recommendations.",
    color: "primary",
  },
  {
    icon: Shield,
    title: "Industry Certifications",
    description: "Earn certificates that matter. Recognized by hiring partners nationwide.",
    color: "accent",
  },
  {
    icon: Zap,
    title: "Career Acceleration",
    description: "From learning to earning. Our graduates launch careers 3x faster.",
    color: "success",
  },
];

const colorVariants = {
  primary: "bg-primary/10 text-primary",
  accent: "bg-accent/10 text-accent",
  success: "bg-success/10 text-success",
};

const borderVariants = {
  primary: "hover:border-primary/30",
  accent: "hover:border-accent/30",
  success: "hover:border-success/30",
};

export function FeaturesSection() {
  return (
    <section className="py-24 bg-muted/30">
      <div className="container">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Why Lancerra?
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
            More Than Just Courses—
            <span className="text-gradient-hero"> A Career Launchpad</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            We don't just teach. We prepare you for real jobs with real skills, 
            real assessments, and real internship opportunities.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`group p-6 bg-card rounded-2xl border border-border/50 shadow-sm hover-lift cursor-pointer ${borderVariants[feature.color as keyof typeof borderVariants]}`}
            >
              <div className={`w-14 h-14 rounded-xl ${colorVariants[feature.color as keyof typeof colorVariants]} flex items-center justify-center mb-4`}>
                <feature.icon className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                {feature.title}
              </h3>
              <p className="text-muted-foreground mb-4">
                {feature.description}
              </p>
              <div className="flex items-center gap-2 text-sm font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                Learn more
                <ArrowRight className="w-4 h-4" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
