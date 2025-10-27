import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Check, X } from "lucide-react";

const Pricing = () => {
  const plans = [
    {
      name: "Starter",
      price: "$2,500",
      period: "/project",
      description: "Perfect for small projects and MVPs",
      features: [
        { text: "Up to 3 pages/screens", included: true },
        { text: "Responsive design", included: true },
        { text: "Basic SEO optimization", included: true },
        { text: "2 rounds of revisions", included: true },
        { text: "1 month support", included: true },
        { text: "Advanced features", included: false },
        { text: "Database integration", included: false },
        { text: "API development", included: false },
      ],
      popular: false,
    },
    {
      name: "Professional",
      price: "$7,500",
      period: "/project",
      description: "Ideal for growing businesses",
      features: [
        { text: "Up to 10 pages/screens", included: true },
        { text: "Responsive design", included: true },
        { text: "Advanced SEO optimization", included: true },
        { text: "Unlimited revisions", included: true },
        { text: "3 months support", included: true },
        { text: "Advanced features", included: true },
        { text: "Database integration", included: true },
        { text: "Basic API development", included: true },
      ],
      popular: true,
    },
    {
      name: "Enterprise",
      price: "Custom",
      period: "",
      description: "For complex, large-scale projects",
      features: [
        { text: "Unlimited pages/screens", included: true },
        { text: "Responsive design", included: true },
        { text: "Enterprise SEO", included: true },
        { text: "Unlimited revisions", included: true },
        { text: "12 months support", included: true },
        { text: "Advanced features", included: true },
        { text: "Full database architecture", included: true },
        { text: "Complete API development", included: true },
      ],
      popular: false,
    },
  ];

  const addons = [
    {
      title: "Maintenance & Support",
      price: "$500/month",
      description: "Ongoing maintenance, updates, and priority support",
    },
    {
      title: "Additional Pages",
      price: "$250/page",
      description: "Add more pages or screens to your project",
    },
    {
      title: "Custom Integrations",
      price: "$1,000+",
      description: "Third-party API integrations and custom features",
    },
    {
      title: "Performance Optimization",
      price: "$750",
      description: "Speed optimization and performance tuning",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="pt-24 pb-32 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 via-green-500/10 to-purple-500/10 dark:from-purple-900/20 dark:via-green-900/20 dark:to-purple-900/20"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.1)_0%,rgba(72,255,103,0.1)_50%,transparent_70%)] dark:bg-[radial-gradient(ellipse_at_center,rgba(132,0,255,0.15)_0%,rgba(72,255,103,0.1)_50%,transparent_70%)]"></div>
        <div className="container mx-auto text-center relative z-10">
          <h1 className="text-5xl lg:text-6xl mt-12 font-bold mb-6 animate-fade-in-up">
            Simple, Transparent <span className="gradient-text">Pricing</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Choose the perfect plan for your project. All plans include quality code and
            professional service
          </p>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {plans.map((plan, index) => (
              <Card
                key={index}
                className={`p-8 card-3d shadow-3d hover:shadow-3d-hover animate-fade-in-up relative ${
                  plan.popular ? "border-primary border-2" : ""
                }`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-gradient-to-r from-primary to-accent text-white px-4 py-1 rounded-full text-sm font-semibold">
                      Most Popular
                    </span>
                  </div>
                )}
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                  <p className="text-muted-foreground mb-4">{plan.description}</p>
                  <div className="mb-2">
                    <span className="text-4xl font-bold">{plan.price}</span>
                    <span className="text-muted-foreground">{plan.period}</span>
                  </div>
                </div>

                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      {feature.included ? (
                        <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      ) : (
                        <X className="w-5 h-5 text-muted-foreground flex-shrink-0 mt-0.5" />
                      )}
                      <span
                        className={
                          feature.included ? "" : "text-muted-foreground line-through"
                        }
                      >
                        {feature.text}
                      </span>
                    </li>
                  ))}
                </ul>

                <Link to="/contact" className="w-full">
                  <Button
                    className="w-full shadow-3d hover:shadow-3d-hover"
                    variant={plan.popular ? "default" : "outline"}
                  >
                    {plan.name === "Enterprise" ? "Contact Sales" : "Get Started"}
                  </Button>
                </Link>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Add-ons */}
      <section className="py-20 px-4 bg-secondary/30">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-center mb-4">Add-On Services</h2>
          <p className="text-center text-muted-foreground mb-16 max-w-2xl mx-auto">
            Enhance your project with additional services tailored to your needs
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {addons.map((addon, index) => (
              <Card
                key={index}
                className="p-6 card-3d shadow-3d hover:shadow-3d-hover animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <h3 className="text-xl font-semibold mb-2">{addon.title}</h3>
                <p className="text-2xl font-bold text-primary mb-3">{addon.price}</p>
                <p className="text-sm text-muted-foreground">{addon.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ-like Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-3xl">
          <h2 className="text-4xl font-bold text-center mb-16">Need a Custom Quote?</h2>
          <Card className="p-12 text-center shadow-3d">
            <p className="text-xl text-muted-foreground mb-8">
              Every project is unique. Let's discuss your specific requirements and create a
              tailored solution that fits your budget and timeline.
            </p>
            <Link to="/contact">
              <Button size="lg" className="shadow-3d hover:shadow-3d-hover">
                Schedule a Free Consultation
              </Button>
            </Link>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default Pricing;
