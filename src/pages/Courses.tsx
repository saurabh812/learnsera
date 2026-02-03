import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { 
  Search, 
  Filter, 
  Clock, 
  Users, 
  Star, 
  BookOpen, 
  Play,
  ChevronDown,
  X 
} from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

const categories = [
  "All Courses",
  "Development",
  "Data Science",
  "Design",
  "Marketing",
  "Business",
];

const courses = [
  {
    id: 1,
    title: "Full Stack Web Development",
    description: "Master React, Node.js, and modern web technologies from scratch. Build real projects.",
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=250&fit=crop",
    category: "Development",
    duration: "12 weeks",
    students: 2847,
    rating: 4.9,
    price: 14999,
    originalPrice: 24999,
    chapters: 24,
    isFeatured: true,
    level: "Beginner to Advanced",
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
    level: "Intermediate",
  },
  {
    id: 3,
    title: "UI/UX Design Mastery",
    description: "Design beautiful interfaces with Figma, Adobe XD, and design thinking principles.",
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=250&fit=crop",
    category: "Design",
    duration: "8 weeks",
    students: 1456,
    rating: 4.9,
    price: 9999,
    originalPrice: 15999,
    chapters: 16,
    isFeatured: false,
    level: "All Levels",
  },
  {
    id: 4,
    title: "Digital Marketing Pro",
    description: "Master SEO, social media, content marketing, and paid advertising strategies.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=250&fit=crop",
    category: "Marketing",
    duration: "6 weeks",
    students: 3201,
    rating: 4.7,
    price: 7999,
    originalPrice: 12999,
    chapters: 12,
    isFeatured: false,
    level: "Beginner",
  },
  {
    id: 5,
    title: "Mobile App Development with React Native",
    description: "Build cross-platform mobile apps for iOS and Android with React Native.",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&h=250&fit=crop",
    category: "Development",
    duration: "10 weeks",
    students: 1834,
    rating: 4.8,
    price: 11999,
    originalPrice: 18999,
    chapters: 18,
    isFeatured: true,
    level: "Intermediate",
  },
  {
    id: 6,
    title: "Python for Data Analysis",
    description: "Master Python libraries like Pandas, NumPy, and Matplotlib for data analysis.",
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=400&h=250&fit=crop",
    category: "Data Science",
    duration: "6 weeks",
    students: 2156,
    rating: 4.9,
    price: 6999,
    originalPrice: 10999,
    chapters: 14,
    isFeatured: false,
    level: "Beginner",
  },
  {
    id: 7,
    title: "Business Analytics & Strategy",
    description: "Learn to make data-driven business decisions with analytics and strategic thinking.",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&h=250&fit=crop",
    category: "Business",
    duration: "8 weeks",
    students: 987,
    rating: 4.6,
    price: 8999,
    originalPrice: 14999,
    chapters: 15,
    isFeatured: false,
    level: "Intermediate",
  },
  {
    id: 8,
    title: "Graphic Design Fundamentals",
    description: "Master Adobe Creative Suite and design principles for print and digital media.",
    image: "https://images.unsplash.com/photo-1626785774625-ddcddc3445e9?w=400&h=250&fit=crop",
    category: "Design",
    duration: "7 weeks",
    students: 1289,
    rating: 4.7,
    price: 7499,
    originalPrice: 11999,
    chapters: 12,
    isFeatured: false,
    level: "Beginner",
  },
];

const Courses = () => {
  const [selectedCategory, setSelectedCategory] = useState("All Courses");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredCourses = courses.filter((course) => {
    const matchesCategory = selectedCategory === "All Courses" || course.category === selectedCategory;
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         course.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-20">
        {/* Hero Section */}
        <section className="py-16 bg-gradient-to-br from-primary/5 via-background to-accent/5">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-center max-w-3xl mx-auto"
            >
              <h1 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4">
                Explore Our <span className="text-gradient-hero">Courses</span>
              </h1>
              <p className="text-lg text-muted-foreground mb-8">
                Industry-aligned courses with hands-on projects, assessments, and internship pathways.
              </p>

              {/* Search Bar */}
              <div className="relative max-w-xl mx-auto">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Search courses..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-12 pr-4 h-14 text-lg rounded-2xl border-border/50 bg-card shadow-sm"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="absolute right-4 top-1/2 -translate-y-1/2 p-1 hover:bg-muted rounded-full"
                  >
                    <X className="w-4 h-4 text-muted-foreground" />
                  </button>
                )}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Filters & Courses */}
        <section className="py-12">
          <div className="container">
            {/* Category Filters */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="flex flex-wrap gap-2 mb-8"
            >
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                    selectedCategory === category
                      ? "bg-primary text-primary-foreground shadow-md"
                      : "bg-card text-foreground border border-border hover:border-primary/50"
                  }`}
                >
                  {category}
                </button>
              ))}
            </motion.div>

            {/* Results Count */}
            <p className="text-muted-foreground mb-6">
              Showing {filteredCourses.length} courses
            </p>

            {/* Courses Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredCourses.map((course, index) => (
                <motion.div
                  key={course.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                >
                  <Link to={`/courses/${course.id}`}>
                    <div className="group bg-card rounded-2xl border border-border/50 overflow-hidden hover-lift h-full flex flex-col">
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
                            <Play className="w-4 h-4 text-primary-foreground" />
                          </div>
                        </div>
                      </div>

                      {/* Content */}
                      <div className="p-5 flex-1 flex flex-col">
                        <span className="text-xs text-muted-foreground mb-1">{course.level}</span>
                        <h3 className="text-lg font-semibold text-foreground mb-2 line-clamp-1 group-hover:text-primary transition-colors">
                          {course.title}
                        </h3>
                        <p className="text-sm text-muted-foreground mb-4 line-clamp-2 flex-1">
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
                        <div className="flex items-center gap-2 pt-4 border-t border-border">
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

            {/* Empty State */}
            {filteredCourses.length === 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-16"
              >
                <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
                  <Search className="w-10 h-10 text-muted-foreground" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">No courses found</h3>
                <p className="text-muted-foreground mb-4">
                  Try adjusting your search or filter criteria
                </p>
                <Button 
                  variant="outline" 
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedCategory("All Courses");
                  }}
                >
                  Clear Filters
                </Button>
              </motion.div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Courses;
