import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import {
  Code2,
  Smartphone,
  Cloud,
  Database,
  Globe,
  Zap,
  Shield,
  Rocket,
} from "lucide-react";
import Aurora from "@/components/Aurora";
import { useTheme } from "@/contexts/ThemeContext";
import LightRays from "@/components/LightRays";

const Solution = () => {
  const services = [
    {
      icon: Code2,
      title: "Web Development",
      description:
        "Build responsive, scalable web applications using modern frameworks and best practices.",
      features: ["React & TypeScript", "Progressive Web Apps", "API Integration"],
    },
    {
      icon: Smartphone,
      title: "Mobile Development",
      description:
        "Create native and cross-platform mobile apps that deliver exceptional user experiences.",
      features: ["iOS & Android", "React Native", "Flutter"],
    },
    {
      icon: Cloud,
      title: "Cloud Solutions",
      description:
        "Deploy and manage applications on reliable cloud infrastructure with optimal performance.",
      features: ["AWS & Azure", "DevOps", "CI/CD Pipelines"],
    },
    {
      icon: Database,
      title: "Database Design",
      description:
        "Design efficient, scalable database architectures for your business needs.",
      features: ["SQL & NoSQL", "Data Migration", "Optimization"],
    },
    {
      icon: Globe,
      title: "Digital Transformation",
      description:
        "Modernize your business processes with cutting-edge digital solutions.",
      features: ["Process Automation", "System Integration", "Legacy Migration"],
    },
    {
      icon: Zap,
      title: "Performance Optimization",
      description:
        "Enhance application speed, efficiency, and user experience through optimization.",
      features: ["Code Optimization", "Caching", "Load Balancing"],
    },
  ];

  const approaches = [
    {
      icon: Shield,
      title: "Increased Efficiency and Productivity",
      description:
        "Adopting a technology-first approach can greatly improve efficiency and productivity in software development. The use of advanced tools and technologies allows for automation of repetitive tasks.",
    },
    {
      icon: Rocket,
      title: "Improved Quality and Performance",
      description:
        "With the technology-first approach, developers can make use of cutting-edge tools and practices to enhance the performance and reliability of the software.",
    },
    {
      icon: Zap,
      title: "Future-proof Solutions",
      description:
        "A technology-first approach helps to ensure that the software being developed is not only relevant for today but also ready for the future with AI, ML, and IoT.",
    },
  ];

  return (
    <div className="min-h-screen pt-19">
      {/* Hero Section */}
      <section className="py-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 via-green-500/10 to-purple-500/10 dark:from-purple-900/20 dark:via-green-900/20 dark:to-purple-900/20"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.1)_0%,rgba(72,255,103,0.1)_50%,transparent_70%)] dark:bg-[radial-gradient(ellipse_at_center,rgba(132,0,255,0.15)_0%,rgba(72,255,103,0.1)_50%,transparent_70%)]"></div>
        <div className="container mx-auto text-center relative z-10">
          <h1 className="text-5xl mt-12 lg:text-6xl font-bold mb-6 animate-fade-in-up">
            Our <span className="gradient-text">Solutions</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-7 max-w-3xl mx-auto mb-8">
            Comprehensive technology solutions designed to drive your business forward
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 px-4 bg-secondary/30">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16">What We Offer</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card
                key={index}
                className="p-8 card-3d shadow-3d hover:shadow-3d-hover animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-16 h-16 mb-6 bg-gradient-to-br from-primary to-accent rounded-2xl flex items-center justify-center">
                  <service.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-semibold mb-4">{service.title}</h3>
                <p className="text-muted-foreground mb-6">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary mr-3" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Technology-First Approach */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-center mb-4">
            A Technology-First Approach
          </h2>
          <p className="text-center text-muted-foreground mb-16 max-w-3xl mx-auto">
            With our technology-first approach, we lead the way in harnessing cutting-edge
            solutions to transform your digital landscape and unlock limitless potential.
          </p>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {approaches.map((approach, index) => (
              <Card
                key={index}
                className="p-8 card-3d shadow-3d hover:shadow-3d-hover"
              >
                <div className="w-16 h-16 mb-6 bg-gradient-to-br from-primary to-accent rounded-2xl flex items-center justify-center">
                  <approach.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-4">{approach.title}</h3>
                <p className="text-muted-foreground">{approach.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 relative overflow-hidden bg-black">
        <div className="absolute inset-0">
          <LightRays
            raysOrigin="top-center"
            raysColor="#00ffff"
            raysSpeed={1.5}
            lightSpread={0.8}
            rayLength={1.2}
            followMouse={true}
            mouseInfluence={0.1}
            noiseAmount={0.1}
            distortion={0.05}
            className="custom-rays"
          />
        </div>
        <div className="container mx-auto text-center relative z-10">
          <h2 className="text-4xl font-bold mb-6 text-white">Ready to Start Your Project?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto text-gray-300">
            Let's discuss how our solutions can help transform your business
          </p>
          <Link to="/contact">
            <Button size="lg" className="shadow-3d hover:shadow-3d-hover">
              Schedule a Consultation
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Solution;
