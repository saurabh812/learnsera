import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Rahul Mehta",
    role: "Frontend Developer at TechCorp",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
    content: "Lancerra's structured approach helped me go from zero coding knowledge to landing my first developer job in just 6 months. The internship program was a game-changer.",
    rating: 5,
    course: "Full Stack Development",
  },
  {
    id: 2,
    name: "Priya Sharma",
    role: "Data Analyst at FinanceHub",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face",
    content: "The quiz-based learning kept me engaged throughout. I loved how each chapter built on the previous one. The certificate I earned actually got noticed by recruiters!",
    rating: 5,
    course: "Data Science & Analytics",
  },
  {
    id: 3,
    name: "Arjun Patel",
    role: "UI/UX Designer at DesignStudio",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face",
    content: "The virtual internship program connected me with an amazing startup where I got hands-on experience. Now I'm working there full-time. Thank you, Lancerra!",
    rating: 5,
    course: "UI/UX Design Mastery",
  },
];

export function TestimonialsSection() {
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
          <span className="inline-block px-4 py-1.5 rounded-full bg-success/10 text-success text-sm font-medium mb-4">
            Success Stories
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
            From Learners to <span className="text-gradient-hero">Professionals</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Join thousands of students who've transformed their careers with Lancerra.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative bg-card rounded-2xl p-6 border border-border/50 shadow-sm hover-lift"
            >
              {/* Quote Icon */}
              <div className="absolute -top-4 right-6">
                <div className="w-10 h-10 rounded-xl gradient-hero flex items-center justify-center">
                  <Quote className="w-5 h-5 text-primary-foreground" />
                </div>
              </div>

              {/* Rating */}
              <div className="flex items-center gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-warning fill-current" />
                ))}
              </div>

              {/* Content */}
              <p className="text-foreground/80 mb-6 leading-relaxed">
                "{testimonial.content}"
              </p>

              {/* Course Badge */}
              <span className="inline-block px-3 py-1 text-xs font-medium rounded-lg bg-primary/10 text-primary mb-4">
                {testimonial.course}
              </span>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-border">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <h4 className="font-semibold text-foreground">{testimonial.name}</h4>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Trust Logos */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-20"
        >
          <p className="text-center text-sm text-muted-foreground mb-8">
            Our alumni work at leading companies
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16 opacity-50">
            {["Google", "Microsoft", "Amazon", "Flipkart", "Razorpay", "Swiggy"].map((company) => (
              <span key={company} className="text-lg md:text-xl font-display font-bold text-muted-foreground">
                {company}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
