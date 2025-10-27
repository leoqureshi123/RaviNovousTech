import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { ArrowRight, Lightbulb, FileCheck, TrendingUp, Trophy } from "lucide-react";
import { lazy, Suspense } from "react";
import heroTeam from "@/assets/hero-team.png";
import iconIdea from "@/assets/icon-idea.png";
import iconPlan from "@/assets/icon-plan.png";
import iconGrow from "@/assets/icon-grow.png";
import iconSuccess from "@/assets/icon-success.png";
import image1 from "@/assets/image-removebg-preview.png";
import image2 from "@/assets/image-removebg-preview (1).png";
import image3 from "@/assets/image-removebg-preview (2).png";
import image4 from "@/assets/image-removebg-preview (3).png";
import image5 from "@/assets/image-removebg-preview (4).png";
import image6 from "@/assets/image-removebg-preview (5).png";

const SpotlightCard = lazy(() => import("@/components/SpotlightCard"));
const LightRays = lazy(() => import("@/components/LightRays"));
const LogoLoop = lazy(() => import("@/components/LogoLoop"));


const Home = () => {
  // Lightweight loading fallback component
  const LoadingSkeleton = () => (
    <div className="space-y-4">
      <div className="h-32 bg-secondary/30 rounded-xl"></div>
    </div>
  );

  return (
    <div className="min-h-screen relative">
      {/* Galaxy Bubble Background */}
      
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 via-green-500/10 to-purple-500/10 dark:from-purple-900/20 dark:via-green-900/20 dark:to-purple-900/20"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.1)_0%,rgba(72,255,103,0.1)_50%,transparent_70%)] dark:bg-[radial-gradient(ellipse_at_center,rgba(132,0,255,0.15)_0%,rgba(72,255,103,0.1)_50%,transparent_70%)]"></div>
        <div className="container mx-auto relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in-up">
              <h1 className="text-5xl lg:text-6xl font-bold mb-6">
                Design, Build, <span className="gradient-text">Scale</span>
              </h1>
              <p className="text-xl text-muted-foreground mb-8">
                From hardship to hope, we are refugee developers crafting a better future
                with each line of code. Our journey powers our passion. Let's build
                together, let's grow together.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/contact">
                  <Button size="lg" className="shadow-3d hover:shadow-3d-hover">
                    Get Started
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link to="/clients">
                  <Button size="lg" variant="outline">
                    View Our Work
                  </Button>
                </Link>
              </div>
            </div>
            <div className="relative animate-scale-in">
              <img
                src={heroTeam}
                alt="Team collaboration"
                className="w-full h-auto float-animation"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Technology Marquee Section */}
      <section className="py-12 bg-background">
        <div className="container mx-auto px-4">
        
          <p className="text-center text-sm font-semibold text-muted-foreground mb-8">
            POWERED BY
          </p>
          <Suspense fallback={<LoadingSkeleton /> }>
            <LogoLoop 
              logos={[
              { src: image1, alt: "Technology 1" },
              { src: image2, alt: "Technology 2" },
              { src: image3, alt: "Technology 3" },
              { src: image4, alt: "Technology 4" },
              { src: image5, alt: "Technology 5" },
              { src: image6, alt: "Technology 6" },
              // Duplicate for seamless looping
              { src: image1, alt: "Technology 1" },
              { src: image2, alt: "Technology 2" },
              { src: image3, alt: "Technology 3" },
              { src: image4, alt: "Technology 4" },
              { src: image5, alt: "Technology 5" },
              { src: image6, alt: "Technology 6" },
            ]}
            speed={80}
            logoHeight={94}
            gap={94}
            pauseOnHover={true}
          />
          </Suspense>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-center mb-4">
            From Idea to Reality - Your Tech Partner in Progress
          </h2>
          <p className="text-center text-muted-foreground mb-16 max-w-2xl mx-auto">
            We guide you through every step of your digital transformation journey
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: iconIdea,
                title: "Share Your Idea",
                description:
                  "Got an idea? Great! Let's discuss it. We welcome your thoughts and work closely with you to understand your vision.",
              },
              {
                icon: iconPlan,
                title: "Let's Plan Together",
                description:
                  "We believe in teamwork. After understanding your idea, we'll sketch a clear, easy-to-understand plan.",
              },
              {
                icon: iconGrow,
                title: "Watch Your Idea Grow",
                description:
                  "Sit back and watch as we bring your idea to life. We'll keep you updated and involved every step.",
              },
              {
                icon: iconSuccess,
                title: "Celebrate Success",
                description:
                  "Once your software is ready, it's time to celebrate! But our journey doesn't end there.",
              },
            ].map((step, index) => (
              <div 
                key={index} 
                className="animate-fade-in-up flex"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <Suspense fallback={<LoadingSkeleton /> }>
                  <SpotlightCard 
                    className="card-3d shadow-3d hover:shadow-3d-hover w-full"
                    spotlightColor="rgba(82, 39, 255, 0.2)"
                  >
                    <Card className="p-6 bg-transparent border-0 h-full flex flex-col">
                      <div className="w-20 h-20 mb-6 mx-auto">
                        <img src={step.icon} alt={step.title} className="w-full h-full" />
                      </div>
                      <h3 className="text-xl font-semibold mb-3 text-center">{step.title}</h3>
                      <p className="text-muted-foreground text-center flex-grow">{step.description}</p>
                    </Card>
                  </SpotlightCard>
                </Suspense>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 px-4 bg-secondary/30">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-center mb-4">Why Choose Us?</h2>
          <p className="text-center text-xl text-muted-foreground mb-16">
            Driven by Passion, Defined by Success
          </p>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                icon: Lightbulb,
                title: "Unmatched Expertise",
                description:
                  "We channel our unique journey into creating high-quality, reliable software solutions.",
              },
              {
                icon: FileCheck,
                title: "Personalized Approach",
                description:
                  "We tailor our services to perfectly align with your distinct business needs.",
              },
              {
                icon: TrendingUp,
                title: "Track Record of Success",
                description:
                  "Our resilient team helps businesses achieve significant victories in their digital journeys.",
              },
            ].map((item, index) => (
              <div 
                key={index} 
                className="animate-fade-in-up flex"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <Suspense fallback={<LoadingSkeleton /> }>
                  <SpotlightCard 
                    className="card-3d shadow-3d hover:shadow-3d-hover w-full"
                    spotlightColor="rgba(82, 39, 255, 0.2)"
                  >
                    <Card className="p-8 bg-transparent border-0 text-center h-full flex flex-col">
                      <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-br from-primary to-accent rounded-2xl flex items-center justify-center">
                        <item.icon className="w-8 h-8 text-white" />
                      </div>
                      <h3 className="text-2xl font-semibold mb-4">{item.title}</h3>
                      <p className="text-muted-foreground flex-grow">{item.description}</p>
                    </Card>
                  </SpotlightCard>
                </Suspense>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 relative overflow-hidden bg-black">
        <div className="absolute inset-0">
          <Suspense fallback={null}>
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
          </Suspense>
        </div>
        <div className="container mx-auto">
          <Suspense fallback={<LoadingSkeleton /> }>
            <Card className="p-12 text-center text-white shadow-3d relative z-10 bg-transparent border-0">
              <h2 className="text-4xl font-bold mb-6">
                Ready to Transform Your Ideas?
              </h2>
              <p className="text-xl mb-8 opacity-90">
                Let's start building your digital success story today
              </p>
              <Link to="/contact">
                <Button size="lg" variant="secondary" className="shadow-lg">
                  Get Started Now
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </Card>
          </Suspense>
        </div>
      </section>
    </div>
  );
};

export default Home;