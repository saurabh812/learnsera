import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Clock, Users, Star, ArrowRight, BookOpen, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const featuredCourses = [
  {
    id: 1,
    title: "Full Stack Web Development",
    description: "Master React, Node.js, and modern web technologies from scratch.",
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=250&fit=crop",
    category: "Development",
    duration: "12 weeks",
    students: 2847,
    rating: 4.9,
    price: 14999,
    originalPrice: 24999,
    chapters: 24,
    isFeatured: true,
  },
  {
    id: 2,
    title: "Data Science & Analytics",
    description: "Learn Python, SQL, Machine Learning, and data visualization techniques.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=250&fit=crop",
    category: "Data Science",
    duration: "10 weeks",
    students: 1923,
    rating: 4.8,
    price: 12999,
    originalPrice: 19999,
    chapters: 20,
    isFeatured: false,
  },
  {
    id: 3,
    title: "UI/UX Design Mastery",
    description: "Design beautiful interfaces with Figma, Adobe XD, and design thinking.",
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=250&fit=crop",
    category: "Design",
    duration: "8 weeks",
    students: 1456,
    rating: 4.9,
    price: 9999,
    originalPrice: 15999,
    chapters: 16,
    isFeatured: false,
  },
  {
    id: 4,
    title: "Digital Marketing Pro",
    description: "Master SEO, social media, content marketing, and paid advertising.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=250&fit=crop",
    category: "Marketing",
    duration: "6 weeks",
    students: 3201,
    rating: 4.7,
    price: 7999,
    originalPrice: 12999,
    chapters: 12,
    isFeatured: false,
  },
];

export function CoursesPreview() {
  return (
    <section className="py-24">
      <div className="container">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12"
        >
          <div>
            <span className="inline-block px-4 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-medium mb-4">
              Popular Courses
            </span>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-2">
              Start Your Learning Journey
            </h2>
            <p className="text-lg text-muted-foreground max-w-xl">
              Industry-aligned courses with hands-on projects, assessments, and internship pathways.
            </p>
          </div>
          <Link to="/courses">
            <Button variant="outline" size="lg" className="group">
              View All Courses
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </motion.div>

        {/* Courses Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredCourses.map((course, index) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Link to={`/courses/${course.id}`}>
                <div className="group bg-card rounded-2xl border border-border/50 overflow-hidden hover-lift">
                  {/* Image */}
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={course.image}
                      alt={course.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
                    {course.isFeatured && (
                      <Badge className="absolute top-3 left-3 gradient-accent border-0">
                        Featured
                      </Badge>
                    )}
                    <Badge variant="secondary" className="absolute top-3 right-3">
                      {course.category}
                    </Badge>
                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                      <div className="flex items-center gap-1 text-primary-foreground/90 text-sm">
                        <BookOpen className="w-4 h-4" />
                        {course.chapters} Chapters
                      </div>
                      <div className="w-10 h-10 rounded-full bg-primary-foreground/20 backdrop-blur-sm flex items-center justify-center group-hover:bg-primary transition-colors">
                        <Play className="w-4 h-4 text-primary-foreground group-hover:text-primary-foreground" />
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-5">
                    <h3 className="text-lg font-semibold text-foreground mb-2 line-clamp-1 group-hover:text-primary transition-colors">
                      {course.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                      {course.description}
                    </p>

                    {/* Meta */}
                    <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {course.duration}
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="w-4 h-4" />
                        {course.students.toLocaleString()}
                      </div>
                      <div className="flex items-center gap-1 text-warning">
                        <Star className="w-4 h-4 fill-current" />
                        {course.rating}
                      </div>
                    </div>

                    {/* Price */}
                    <div className="flex items-center gap-2">
                      <span className="text-xl font-bold text-foreground">
                        ₹{course.price.toLocaleString()}
                      </span>
                      <span className="text-sm text-muted-foreground line-through">
                        ₹{course.originalPrice.toLocaleString()}
                      </span>
                      <Badge variant="secondary" className="ml-auto bg-success/10 text-success border-0">
                        {Math.round((1 - course.price / course.originalPrice) * 100)}% OFF
                      </Badge>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
