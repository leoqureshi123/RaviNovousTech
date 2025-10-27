import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Mail, Phone, MapPin, Send, CheckCircle2 } from "lucide-react";
import { useState, lazy, Suspense } from "react";
import { z } from "zod";
const MagicBento = lazy(() => import("@/components/MagicBento"));

const contactSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(100, "Name must be less than 100 characters"),
  email: z.string().trim().email("Please enter a valid email address").max(255, "Email must be less than 255 characters"),
  phone: z.string().trim().min(10, "Phone number must be at least 10 digits").max(20, "Phone number is too long").optional().or(z.literal("")),
  company: z.string().trim().max(100, "Company name must be less than 100 characters").optional().or(z.literal("")),
  message: z.string().trim().min(10, "Message must be at least 10 characters").max(1000, "Message must be less than 1000 characters"),
});

type ContactFormData = z.infer<typeof contactSchema>;

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    email: "",
    phone: "",
    company: "",
    message: "",
  });
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormData, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name as keyof ContactFormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    try {
      // Validate form data
      const validatedData = contactSchema.parse(formData);
      
      setIsSubmitting(true);

      // Simulate form submission (replace with actual API call)
      await new Promise((resolve) => setTimeout(resolve, 1500));

      toast({
        title: "Message sent successfully!",
        description: "We'll get back to you within 24 hours.",
      });

      // Reset form
      setFormData({
        name: "",
        email: "",
        phone: "",
        company: "",
        message: "",
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        const fieldErrors: Partial<Record<keyof ContactFormData, string>> = {};
        error.errors.forEach((err) => {
          if (err.path[0]) {
            fieldErrors[err.path[0] as keyof ContactFormData] = err.message;
          }
        });
        setErrors(fieldErrors);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    {
      icon: Mail,
      title: "Email",
      value: "hello@refucode.com",
      link: "mailto:hello@refucode.com",
    },
    {
      icon: Phone,
      title: "Phone",
      value: "+1 (555) 123-4567",
      link: "tel:+15551234567",
    },
    {
      icon: MapPin,
      title: "Location",
      value: "Remote • Worldwide",
      link: null,
    },
  ];

  // Loading fallback component
  const LoadingSkeleton = () => (
    <div className="animate-pulse space-y-8">
      <div className="h-48 bg-secondary rounded-xl"></div>
      <div className="h-48 bg-secondary rounded-xl"></div>
    </div>
  );

  return (
    <div className="min-h-screen pt-19">
      {/* Hero Section */}
      <section className="py-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 via-green-500/10 to-purple-500/10 dark:from-purple-900/20 dark:via-green-900/20 dark:to-purple-900/20"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.1)_0%,rgba(72,255,103,0.1)_50%,transparent_70%)] dark:bg-[radial-gradient(ellipse_at_center,rgba(132,0,255,0.15)_0%,rgba(72,255,103,0.1)_50%,transparent_70%)]"></div>
        <div className="container mx-auto text-center relative z-10">
          <h1 className="text-5xl mt-12 lg:text-6xl font-bold mb-7 animate-fade-in-up">
            Get <span className="gradient-text">Started</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-7 max-w-3xl mx-auto">
            Ready to transform your ideas into reality? Let's start a conversation about
            your project
          </p>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Left Column */}
            <div className="space-y-8">
              <Suspense fallback={<LoadingSkeleton /> }>
                <MagicBento
                  enableStars={true}
                  enableSpotlight={true}
                  enableBorderGlow={true}
                  enableTilt={false}
                  enableMagnetism={false}
                  clickEffect={false}
                  glowColor="132, 0, 255"
                  className="w-full"
                  cards={[
              {
                children: (
                  <div className="p-8 lg:p-12 animate-fade-in-up">
                    <h2 className="text-3xl font-bold mb-6">Send us a message</h2>
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="space-y-2">
                        <Label htmlFor="name">
                          Name <span className="text-destructive">*</span>
                        </Label>
                        <Input
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="John Doe"
                          className={errors.name ? "border-destructive" : ""}
                        />
                        {errors.name && (
                          <p className="text-sm text-destructive">{errors.name}</p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="email">
                          Email <span className="text-destructive">*</span>
                        </Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="john@example.com"
                          className={errors.email ? "border-destructive" : ""}
                        />
                        {errors.email && (
                          <p className="text-sm text-destructive">{errors.email}</p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone (optional)</Label>
                        <Input
                          id="phone"
                          name="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="+1 (555) 123-4567"
                          className={errors.phone ? "border-destructive" : ""}
                        />
                        {errors.phone && (
                          <p className="text-sm text-destructive">{errors.phone}</p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="company">Company (optional)</Label>
                        <Input
                          id="company"
                          name="company"
                          value={formData.company}
                          onChange={handleChange}
                          placeholder="Your Company Inc."
                          className={errors.company ? "border-destructive" : ""}
                        />
                        {errors.company && (
                          <p className="text-sm text-destructive">{errors.company}</p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="message">
                          Message <span className="text-destructive">*</span>
                        </Label>
                        <Textarea
                          id="message"
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          placeholder="Tell us about your project..."
                          rows={6}
                          className={errors.message ? "border-destructive" : ""}
                        />
                        {errors.message && (
                          <p className="text-sm text-destructive">{errors.message}</p>
                        )}
                      </div>

                      <Button
                        type="submit"
                        size="lg"
                        className="w-full shadow-3d hover:shadow-3d-hover"
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? (
                          <>
                            <span className="animate-pulse">Sending...</span>
                          </>
                        ) : (
                          <>
                            Send Message
                            <Send className="ml-2 h-5 w-5" />
                          </>
                        )}
                      </Button>
                    </form>
                  </div>
                ),
              },
                  {
                    children: (
                      <div className="p-8 animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
                        <h3 className="text-2xl font-bold mb-6">What happens next?</h3>
                        <div className="space-y-4">
                          {[
                            "We'll review your message within 24 hours",
                            "Schedule a free consultation call",
                            "Discuss your project requirements",
                            "Receive a detailed proposal and timeline",
                          ].map((step, index) => (
                            <div key={index} className="flex items-start gap-3">
                              <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                              <p className="text-muted-foreground">{step}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    ),
                  },
                ]}
              />
              </Suspense>
            </div>

            {/* Right Column */}
            <div className="space-y-8">
              <Suspense fallback={<LoadingSkeleton /> }>
                <MagicBento
                enableStars={true}
                enableSpotlight={true}
                enableBorderGlow={true}
                enableTilt={false}
                enableMagnetism={false}
                clickEffect={false}
                glowColor="132, 0, 255"
                className="w-full"
                cards={[
                  {
                    children: (
                      <div className="p-8 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
                        <h3 className="text-2xl font-bold mb-6">Contact Information</h3>
                        <div className="space-y-6">
                          {contactInfo.map((info, index) => (
                            <div key={index} className="flex items-start gap-4">
                              <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center flex-shrink-0">
                                <info.icon className="w-6 h-6 text-white" />
                              </div>
                              <div>
                                <p className="font-semibold mb-1">{info.title}</p>
                                {info.link ? (
                                  <a
                                    href={info.link}
                                    className="text-muted-foreground hover:text-primary transition-colors"
                                  >
                                    {info.value}
                                  </a>
                                ) : (
                                  <p className="text-muted-foreground">{info.value}</p>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ),
                  },
                  {
                    children: (
                      <div className="p-8  text-white animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
                        <h3 className="text-2xl font-bold mb-3">Free Consultation</h3>
                        <p className="mb-4 opacity-90">
                          Not sure where to start? Schedule a free 30-minute consultation with
                          our team to discuss your ideas.
                        </p>
                          <Button
                        type="submit"
                        size="lg"
                        className="w-full shadow-3d hover:shadow-3d-hover"
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? (
                          <>
                            <span className="animate-pulse">Sending...</span>
                          </>
                        ) : (
                          <>
                           Book a Call
                            <Send className="ml-2 h-5 w-5" />
                          </>
                        )}
                      </Button>
                      </div>
                    ),
                  },
                ]}
              />
              </Suspense>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-4 bg-secondary/30">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-4xl font-bold text-center mb-16">
            Frequently Asked Questions
          </h2>
          <div className="space-y-6">
            {[
              {
                question: "How long does a typical project take?",
                answer:
                  "Project timelines vary based on complexity. Small projects typically take 2-4 weeks, while larger applications can take 2-6 months.",
              },
              {
                question: "Do you offer ongoing support?",
                answer:
                  "Yes! All our projects include initial support, and we offer maintenance packages for ongoing assistance.",
              },
              {
                question: "What technologies do you work with?",
                answer:
                  "We specialize in React, TypeScript, Node.js, and modern cloud platforms. We choose the best tech stack for each project.",
              },
              {
                question: "Can you work with our existing team?",
                answer:
                  "Absolutely! We can integrate with your existing team or work independently based on your needs.",
              },
            ].map((faq, index) => (
              <Card
                key={index}
                className="p-6 card-3d shadow-3d hover:shadow-3d-hover animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <h3 className="text-xl font-semibold mb-3">{faq.question}</h3>
                <p className="text-muted-foreground">{faq.answer}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
