import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { 
  BookOpen, 
  Trophy, 
  Briefcase, 
  Award,
  Play,
  ArrowRight,
  ChevronRight,
  Clock,
  Target,
  TrendingUp,
  CheckCircle2,
  Star
} from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";

const currentCourses = [
  {
    id: 1,
    title: "Full Stack Web Development",
    progress: 75,
    chaptersCompleted: 18,
    totalChapters: 24,
    nextLesson: "Chapter 19: Advanced React Patterns",
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=200&h=120&fit=crop",
  },
  {
    id: 2,
    title: "Data Science Fundamentals",
    progress: 40,
    chaptersCompleted: 8,
    totalChapters: 20,
    nextLesson: "Chapter 9: Machine Learning Basics",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=200&h=120&fit=crop",
  },
];

const achievements = [
  { id: 1, title: "Quick Learner", description: "Completed 5 lessons in a day", icon: "⚡" },
  { id: 2, title: "Quiz Master", description: "Scored 100% on 3 quizzes", icon: "🏆" },
  { id: 3, title: "Consistent", description: "7-day learning streak", icon: "🔥" },
  { id: 4, title: "First Certificate", description: "Earned your first certificate", icon: "📜" },
];

const recentQuizzes = [
  { id: 1, title: "React Hooks Deep Dive", score: 92, passed: true, date: "Today" },
  { id: 2, title: "JavaScript Fundamentals", score: 88, passed: true, date: "Yesterday" },
  { id: 3, title: "CSS Grid & Flexbox", score: 100, passed: true, date: "2 days ago" },
];

const internshipStatus = {
  applied: 3,
  interviews: 1,
  offers: 0,
  activeApplication: {
    title: "Frontend Developer Intern",
    company: "TechFlow Innovations",
    status: "Interview Scheduled",
    date: "Feb 10, 2026",
  },
};

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-20 pb-16">
        <div className="container">
          {/* Welcome Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="py-8"
          >
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
              <div>
                <h1 className="text-3xl font-display font-bold text-foreground mb-1">
                  Welcome back, Priya! 👋
                </h1>
                <p className="text-muted-foreground">
                  You're making great progress. Keep up the momentum!
                </p>
              </div>
              <Link to="/courses">
                <Button variant="hero" className="group">
                  Continue Learning
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </div>

            {/* Stats Overview */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              {[
                { icon: BookOpen, label: "Courses Enrolled", value: "4", color: "primary" },
                { icon: Trophy, label: "Quizzes Passed", value: "26", color: "success" },
                { icon: Award, label: "Certificates", value: "2", color: "accent" },
                { icon: Briefcase, label: "Internship Apps", value: "3", color: "primary" },
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="p-5 bg-card rounded-2xl border border-border/50 hover-lift"
                >
                  <div className={`w-12 h-12 rounded-xl bg-${stat.color}/10 flex items-center justify-center mb-3`}>
                    <stat.icon className={`w-6 h-6 text-${stat.color}`} />
                  </div>
                  <p className="text-3xl font-display font-bold text-foreground mb-1">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Continue Learning */}
              <motion.section
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-display font-semibold text-foreground">
                    Continue Learning
                  </h2>
                  <Link to="/courses" className="text-sm text-primary hover:underline">
                    View All
                  </Link>
                </div>
                <div className="space-y-4">
                  {currentCourses.map((course) => (
                    <div
                      key={course.id}
                      className="group p-4 bg-card rounded-2xl border border-border/50 hover:border-primary/30 transition-all"
                    >
                      <div className="flex gap-4">
                        <img
                          src={course.image}
                          alt={course.title}
                          className="w-24 h-16 rounded-lg object-cover flex-shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold text-foreground mb-1 group-hover:text-primary transition-colors">
                            {course.title}
                          </h3>
                          <p className="text-sm text-muted-foreground mb-2">
                            {course.nextLesson}
                          </p>
                          <div className="flex items-center gap-3">
                            <Progress value={course.progress} className="flex-1 h-2" />
                            <span className="text-sm font-medium text-primary">{course.progress}%</span>
                          </div>
                          <p className="text-xs text-muted-foreground mt-1">
                            {course.chaptersCompleted} of {course.totalChapters} chapters
                          </p>
                        </div>
                        <Button variant="ghost" size="icon" className="flex-shrink-0">
                          <Play className="w-5 h-5" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.section>

              {/* Recent Quizzes */}
              <motion.section
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-display font-semibold text-foreground">
                    Recent Quiz Scores
                  </h2>
                  <Link to="/quizzes" className="text-sm text-primary hover:underline">
                    View All
                  </Link>
                </div>
                <div className="bg-card rounded-2xl border border-border/50 overflow-hidden">
                  {recentQuizzes.map((quiz, index) => (
                    <div
                      key={quiz.id}
                      className={`p-4 flex items-center justify-between ${
                        index !== recentQuizzes.length - 1 ? "border-b border-border" : ""
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-xl ${quiz.passed ? "bg-success/10" : "bg-destructive/10"} flex items-center justify-center`}>
                          {quiz.passed ? (
                            <CheckCircle2 className="w-5 h-5 text-success" />
                          ) : (
                            <Target className="w-5 h-5 text-destructive" />
                          )}
                        </div>
                        <div>
                          <h4 className="font-medium text-foreground">{quiz.title}</h4>
                          <p className="text-xs text-muted-foreground">{quiz.date}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className={`text-lg font-bold ${quiz.score >= 80 ? "text-success" : quiz.score >= 60 ? "text-warning" : "text-destructive"}`}>
                          {quiz.score}%
                        </span>
                        <p className="text-xs text-muted-foreground">Score</p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.section>

              {/* Skill Progress */}
              <motion.section
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                <h2 className="text-xl font-display font-semibold text-foreground mb-4">
                  Skill Progress
                </h2>
                <div className="bg-card rounded-2xl border border-border/50 p-5 space-y-4">
                  {[
                    { skill: "React & Frontend", level: 85, color: "primary" },
                    { skill: "JavaScript", level: 90, color: "success" },
                    { skill: "TypeScript", level: 70, color: "primary" },
                    { skill: "Node.js & Backend", level: 60, color: "accent" },
                    { skill: "Database & SQL", level: 45, color: "warning" },
                  ].map((item) => (
                    <div key={item.skill}>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm font-medium text-foreground">{item.skill}</span>
                        <span className="text-sm text-muted-foreground">{item.level}%</span>
                      </div>
                      <Progress value={item.level} className="h-2" />
                    </div>
                  ))}
                </div>
              </motion.section>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Internship Status */}
              <motion.section
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="bg-card rounded-2xl border border-border/50 p-5"
              >
                <h3 className="text-lg font-display font-semibold text-foreground mb-4">
                  Internship Status
                </h3>
                <div className="grid grid-cols-3 gap-3 mb-4">
                  <div className="text-center p-3 bg-primary/10 rounded-xl">
                    <p className="text-2xl font-bold text-primary">{internshipStatus.applied}</p>
                    <p className="text-xs text-muted-foreground">Applied</p>
                  </div>
                  <div className="text-center p-3 bg-accent/10 rounded-xl">
                    <p className="text-2xl font-bold text-accent">{internshipStatus.interviews}</p>
                    <p className="text-xs text-muted-foreground">Interviews</p>
                  </div>
                  <div className="text-center p-3 bg-success/10 rounded-xl">
                    <p className="text-2xl font-bold text-success">{internshipStatus.offers}</p>
                    <p className="text-xs text-muted-foreground">Offers</p>
                  </div>
                </div>

                {/* Active Application */}
                <div className="p-4 bg-muted/50 rounded-xl">
                  <Badge className="bg-accent/20 text-accent border-0 text-xs mb-2">
                    {internshipStatus.activeApplication.status}
                  </Badge>
                  <h4 className="font-semibold text-foreground mb-1">
                    {internshipStatus.activeApplication.title}
                  </h4>
                  <p className="text-sm text-muted-foreground mb-2">
                    {internshipStatus.activeApplication.company}
                  </p>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Clock className="w-3 h-3" />
                    {internshipStatus.activeApplication.date}
                  </div>
                </div>

                <Link to="/internships" className="block mt-4">
                  <Button variant="outline" className="w-full group">
                    View All Applications
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </motion.section>

              {/* Achievements */}
              <motion.section
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="bg-card rounded-2xl border border-border/50 p-5"
              >
                <h3 className="text-lg font-display font-semibold text-foreground mb-4">
                  Recent Achievements
                </h3>
                <div className="space-y-3">
                  {achievements.map((achievement) => (
                    <div
                      key={achievement.id}
                      className="flex items-center gap-3 p-3 bg-muted/50 rounded-xl"
                    >
                      <span className="text-2xl">{achievement.icon}</span>
                      <div>
                        <h4 className="font-medium text-foreground text-sm">{achievement.title}</h4>
                        <p className="text-xs text-muted-foreground">{achievement.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.section>

              {/* Certificates */}
              <motion.section
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="bg-card rounded-2xl border border-border/50 p-5"
              >
                <h3 className="text-lg font-display font-semibold text-foreground mb-4">
                  Your Certificates
                </h3>
                <div className="space-y-3">
                  {[
                    { title: "JavaScript Fundamentals", date: "Jan 2026" },
                    { title: "React Development", date: "Jan 2026" },
                  ].map((cert, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-3 p-3 bg-gradient-to-r from-primary/5 to-accent/5 rounded-xl border border-primary/20"
                    >
                      <div className="w-10 h-10 rounded-lg gradient-hero flex items-center justify-center">
                        <Award className="w-5 h-5 text-primary-foreground" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium text-foreground text-sm">{cert.title}</h4>
                        <p className="text-xs text-muted-foreground">Earned {cert.date}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.section>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Dashboard;
