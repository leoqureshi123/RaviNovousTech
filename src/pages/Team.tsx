import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Link } from "react-router-dom";
import { Github, Linkedin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import LightRays from "@/components/LightRays";

const Team = () => {
  const teamMembers = [
    {
      name: "Aminullah Jalal",
      role: "Lead Developer",
      initials: "AJ",
      bio: "Full-stack developer with 8+ years of experience in building scalable web applications.",
      skills: ["React", "Node.js", "AWS"],
    },
    {
      name: "Shuaib Rahman",
      role: "Frontend Specialist",
      initials: "SR",
      bio: "Expert in creating beautiful, responsive user interfaces with modern frameworks.",
      skills: ["React", "TypeScript", "Tailwind"],
    },
    {
      name: "Shagufta Ahmed",
      role: "UI/UX Designer",
      initials: "SA",
      bio: "Passionate designer focused on creating intuitive and accessible user experiences.",
      skills: ["Figma", "Design Systems", "UX Research"],
    },
    {
      name: "Ehsan Karimi",
      role: "Backend Engineer",
      initials: "EK",
      bio: "Specialized in building robust APIs and microservices architecture.",
      skills: ["Node.js", "PostgreSQL", "Docker"],
    },
    {
      name: "Parandoosh Rahimi",
      role: "DevOps Engineer",
      initials: "PR",
      bio: "Expert in cloud infrastructure, CI/CD, and deployment automation.",
      skills: ["AWS", "Kubernetes", "Jenkins"],
    },
    {
      name: "Baris Rahimi",
      role: "Mobile Developer",
      initials: "BR",
      bio: "Creating performant mobile applications for iOS and Android platforms.",
      skills: ["React Native", "Swift", "Kotlin"],
    },
  ];

  const values = [
    {
      title: "Passion",
      description:
        "We're driven by passion for technology and creating solutions that make a difference.",
    },
    {
      title: "Excellence",
      description:
        "We strive for excellence in every line of code and every project we deliver.",
    },
    {
      title: "Innovation",
      description:
        "We embrace new technologies and innovative approaches to solve complex problems.",
    },
    {
      title: "Collaboration",
      description:
        "We believe in teamwork and open communication with our clients and each other.",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="pt-24 pb-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 via-green-500/10 to-purple-500/10 dark:from-purple-900/20 dark:via-green-900/20 dark:to-purple-900/20"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.1)_0%,rgba(72,255,103,0.1)_50%,transparent_70%)] dark:bg-[radial-gradient(ellipse_at_center,rgba(132,0,255,0.15)_0%,rgba(72,255,103,0.1)_50%,transparent_70%)]"></div>
        <div className="container mx-auto text-center relative z-10">
          <h1 className="text-5xl lg:text-6xl mt-12 font-bold mb-6 animate-fade-in-up">
            Meet Our <span className="gradient-text">Team</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-7 max-w-3xl mx-auto">
            Development is carried out by passionate developers transforming challenges
            into solutions
          </p>
        </div>
      </section>

      {/* Team Grid */}
      <section className="py-20 px-4 bg-secondary/30">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <Card
                key={index}
                className="p-8 card-3d shadow-3d hover:shadow-3d-hover animate-fade-in-up text-center"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <Avatar className="w-24 h-24 mx-auto mb-4">
                  <AvatarFallback className="bg-gradient-to-br from-primary to-accent text-white text-2xl font-semibold">
                    {member.initials}
                  </AvatarFallback>
                </Avatar>
                <h3 className="text-2xl font-semibold mb-2">{member.name}</h3>
                <p className="text-primary font-medium mb-4">{member.role}</p>
                <p className="text-muted-foreground mb-6">{member.bio}</p>
                <div className="flex flex-wrap gap-2 justify-center mb-6">
                  {member.skills.map((skill, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-secondary text-sm rounded-full"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
                <div className="flex justify-center gap-3">
                  <Button
                    size="icon"
                    variant="outline"
                    className="rounded-full hover:bg-primary hover:text-primary-foreground"
                  >
                    <Github className="w-4 h-4" />
                  </Button>
                  <Button
                    size="icon"
                    variant="outline"
                    className="rounded-full hover:bg-primary hover:text-primary-foreground"
                  >
                    <Linkedin className="w-4 h-4" />
                  </Button>
                  <Button
                    size="icon"
                    variant="outline"
                    className="rounded-full hover:bg-primary hover:text-primary-foreground"
                  >
                    <Mail className="w-4 h-4" />
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-center mb-4">Our Values</h2>
          <p className="text-center text-muted-foreground mb-16 max-w-2xl mx-auto">
            The principles that guide everything we do
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card
                key={index}
                className="p-6 card-3d shadow-3d hover:shadow-3d-hover text-center animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <h3 className="text-xl font-semibold mb-3 gradient-text">
                  {value.title}
                </h3>
                <p className="text-muted-foreground">{value.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Join Us CTA */}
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
        <div className="container mx-auto max-w-4xl text-center relative z-10">
          <h2 className="text-4xl font-bold mb-6 text-white">Join Our Team</h2>
          <p className="text-xl mb-8 text-gray-300">
            We're always looking for talented individuals who share our passion for
            building great software. If you're interested in joining our team, we'd love
            to hear from you.
          </p>
          <Link to="/contact">
            <Button size="lg" className="shadow-3d hover:shadow-3d-hover">
              View Open Positions
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Team;
