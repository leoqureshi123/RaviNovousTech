import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Quote } from "lucide-react";
import { lazy, Suspense } from "react";
import { useTheme } from "@/contexts/ThemeContext";

const SpotlightCard = lazy(() => import("@/components/SpotlightCard"));

const Clients = () => {
  const testimonials = [
    {
      company: "Schoolworks Inc",
      testimonial:
        "Working with RefuCode has been transformative for our business. Their dedication and technical expertise helped us deliver a complex project on time and within budget. The team's attention to detail and commitment to excellence is unmatched.",
      author: "Brett Merrick",
      role: "Vice President at Schoolworks Inc",
      initials: "BM",
    },
    {
      company: "Plancv LLC",
      testimonial:
        "RefuCode understood our vision from day one. They brought innovative solutions to challenges we didn't even know we had. Their proactive approach and technical skills made our product launch a huge success.",
      author: "Aminullah Jalal",
      role: "Founder and CEO at Plancv LLC",
      initials: "AJ",
    },
    {
      company: "Plansrow LLC",
      testimonial:
        "The team at RefuCode is exceptional. They delivered a robust, scalable solution that exceeded our expectations. Their communication throughout the project was excellent, and they were always available to address our concerns.",
      author: "Baris Rahimi",
      role: "Founder and CEO at Plansrow LLC",
      initials: "BR",
    },
  ];

  const projects = [
    {
      title: "E-Commerce Platform",
      description: "Built a scalable e-commerce platform handling 100K+ transactions monthly",
      tech: ["React", "Node.js", "PostgreSQL"],
    },
    {
      title: "Healthcare Management System",
      description: "Developed a HIPAA-compliant patient management system for healthcare providers",
      tech: ["TypeScript", "React", "AWS"],
    },
    {
      title: "FinTech Mobile App",
      description: "Created a secure mobile banking application with biometric authentication",
      tech: ["React Native", "Firebase", "Stripe"],
    },
    {
      title: "Real Estate Platform",
      description: "Designed and built a comprehensive property listing and management platform",
      tech: ["Next.js", "Supabase", "Mapbox"],
    },
    {
      title: "Education Portal",
      description: "Developed an interactive learning platform with video streaming and assessments",
      tech: ["React", "Node.js", "MongoDB"],
    },
    {
      title: "Analytics Dashboard",
      description: "Built a real-time analytics dashboard for business intelligence",
      tech: ["React", "D3.js", "Python"],
    },
  ];

  // Loading fallback component
  const LoadingSkeleton = () => (
    <div className="animate-pulse space-y-4">
      <div className="h-32 bg-secondary rounded-xl"></div>
    </div>
  );

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="pt-24 pb-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 via-green-500/10 to-purple-500/10 dark:from-purple-900/20 dark:via-green-900/20 dark:to-purple-900/20"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.1)_0%,rgba(72,255,103,0.1)_50%,transparent_70%)] dark:bg-[radial-gradient(ellipse_at_center,rgba(132,0,255,0.15)_0%,rgba(72,255,103,0.1)_50%,transparent_70%)]"></div>
        <div className="container mx-auto text-center relative z-10">
          <h1 className="text-5xl lg:text-6xl font-bold mb-7 mt-12 animate-fade-in-up">
            Our <span className="gradient-text">Clients</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            From startups to established enterprises, our clients trust our superior
            software development services to drive their growth
          </p>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4 bg-secondary/30">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16">What Our Clients Say</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((item, index) => (
              <div 
                key={index} 
                className="animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <Suspense fallback={<LoadingSkeleton /> }>
                  <SpotlightCard 
                    className="card-3d shadow-3d hover:shadow-3d-hover relative"
                    spotlightColor={useTheme().theme === "light" ? "rgba(82, 39, 255, 0.2)" : "rgba(124, 255, 103, 0.2)"}
                  >
                    <Card className="p-8 bg-transparent border-0">
                      <Quote className="w-10 h-10 text-primary/20 mb-4" />
                      <p className="text-muted-foreground mb-6 italic">{item.testimonial}</p>
                      <div className="flex items-center gap-4">
                        <Avatar className="w-12 h-12">
                          <AvatarFallback className="bg-gradient-to-br from-primary to-accent text-white font-semibold">
                            {item.initials}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-semibold">{item.author}</p>
                          <p className="text-sm text-muted-foreground">{item.role}</p>
                        </div>
                      </div>
                    </Card>
                  </SpotlightCard>
                </Suspense>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Portfolio */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-center mb-4">Our Work</h2>
          <p className="text-center text-muted-foreground mb-16 max-w-2xl mx-auto">
            Explore some of the successful projects we've delivered for our clients
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div 
                key={index} 
                className="animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <Suspense fallback={<LoadingSkeleton /> }>
                  <SpotlightCard 
                    className="card-3d shadow-3d hover:shadow-3d-hover"
                    spotlightColor={useTheme().theme === "light" ? "rgba(82, 39, 255, 0.2)" : "rgba(124, 255, 103, 0.2)"}
                  >
                    <Card className="p-6 bg-transparent border-0">
                      <h3 className="text-xl font-semibold mb-3">{project.title}</h3>
                      <p className="text-muted-foreground mb-4">{project.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {project.tech.map((tech, idx) => (
                          <span
                            key={idx}
                            className="px-3 py-1 bg-secondary text-sm rounded-full"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </Card>
                  </SpotlightCard>
                </Suspense>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4 bg-secondary/30">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            {[
              { value: "50+", label: "Projects Completed" },
              { value: "30+", label: "Happy Clients" },
              { value: "5+", label: "Years Experience" },
              { value: "98%", label: "Client Satisfaction" },
            ].map((stat, index) => (
              <div 
                key={index} 
                className="animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <Suspense fallback={<LoadingSkeleton /> }>
                  <SpotlightCard 
                    className=""
                    spotlightColor={useTheme().theme === "light" ? "rgba(82, 39, 255, 0.2)" : "rgba(124, 255, 103, 0.2)"}
                  >
                    <div className="p-4">
                      <div className="text-5xl font-bold gradient-text mb-2">{stat.value}</div>
                      <div className="text-muted-foreground">{stat.label}</div>
                    </div>
                  </SpotlightCard>
                </Suspense>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Clients;
