import { Navbar } from "@/components/navbar";
import { Section, fadeIn, staggerContainerVariants } from "@/components/ui/section";
import { ProjectCard } from "@/components/project-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { 
  CheckCircle2, 
  Code2, 
  Layout, 
  CreditCard, 
  Wrench, 
  ArrowRight, 
  MessageCircle, 
  Mail,
  MapPin,
  Smartphone
} from "lucide-react";
import { motion } from "framer-motion";

// Assets
import profileImg from "@/assets/profile.png";
import bakeryImg from "@/assets/portfolio-bakery.png";
import travelImg from "@/assets/portfolio-travel.png";
import lawImg from "@/assets/portfolio-law.png";
import coachingImg from "@/assets/portfolio-coaching.png";
import businessImg from "@/assets/portfolio-business.png";

export default function Home() {
  const services = [
    {
      icon: <Layout className="w-10 h-10 text-accent" />,
      title: "Static Business Websites",
      description: "Fast, secure, and SEO-friendly websites perfect for showcasing your business online."
    },
    {
      icon: <Code2 className="w-10 h-10 text-accent" />,
      title: "Dynamic Websites",
      description: "Interactive websites with admin panels to easily manage your content and users."
    },
    {
      icon: <CreditCard className="w-10 h-10 text-accent" />,
      title: "Payment Integration",
      description: "Secure payment gateway setup to accept payments from customers directly on your site."
    },
    {
      icon: <Wrench className="w-10 h-10 text-accent" />,
      title: "Redesign & Maintenance",
      description: "Modernize your existing website or keep it running smoothly with regular updates."
    }
  ];

  const projects = [
    {
      title: "Artisan Bakery",
      description: "A mouth-watering showcase for a local bakery with online ordering capabilities.",
      image: bakeryImg,
      category: "Food & Beverage"
    },
    {
      title: "Global Travels",
      description: "Immersive travel agency portal with destination galleries and booking forms.",
      image: travelImg,
      category: "Travel & Tourism"
    },
    {
      title: "Justice Partners",
      description: "Professional corporate identity for a law firm establishing trust and authority.",
      image: lawImg,
      category: "Legal"
    },
    {
      title: "Future Academy",
      description: "Educational platform for a coaching institute with course listings and student registration.",
      image: coachingImg,
      category: "Education"
    },
    {
      title: "TechCorp Solutions",
      description: "High-conversion landing page for a B2B SaaS company.",
      image: businessImg,
      category: "Corporate"
    }
  ];

  return (
    <div className="min-h-screen bg-background font-sans text-foreground overflow-x-hidden">
      <Navbar />

      {/* Hero Section */}
      <section id="hero" className="pt-32 pb-20 md:pt-48 md:pb-32 px-4 relative overflow-hidden">
        {/* Abstract Background Element */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-accent/5 rounded-full blur-3xl -z-10"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-primary/5 rounded-full blur-3xl -z-10"></div>

        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent text-sm font-semibold mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
              </span>
              Available for new projects
            </div>
            <h1 className="text-4xl md:text-6xl font-heading font-bold leading-tight mb-6 text-primary">
              I build fast, mobile-friendly websites for <span className="text-accent">local businesses</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-lg leading-relaxed">
              Help your business grow with a professional online presence. 
              Clean design, reliable performance, and built to convert visitors into customers.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white h-12 px-8 text-base shadow-lg shadow-primary/20" onClick={() => document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth'})}>
                View My Work
              </Button>
              <Button size="lg" variant="outline" className="h-12 px-8 text-base border-2 hover:bg-accent/5 hover:border-accent hover:text-accent" asChild>
                <a href="https://wa.me/9220445011" target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="mr-2 w-5 h-5" />
                  Contact on WhatsApp
                </a>
              </Button>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl border-4 border-white transform rotate-2 hover:rotate-0 transition-transform duration-500">
              <img src={profileImg} alt="Lakshya Web Developer" className="w-full max-w-md mx-auto" />
            </div>
            <div className="absolute inset-0 bg-accent/20 transform translate-x-4 translate-y-4 rounded-2xl -z-10"></div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <Section id="about" background="gray">
        <motion.div {...fadeIn} className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-heading font-bold mb-6 text-primary">About Me</h2>
          <p className="text-lg text-muted-foreground leading-relaxed mb-8">
            Hi, I'm <span className="font-semibold text-foreground">Lakshya</span>, an independent freelance web developer.
            I specialize in creating websites that don't just look good but actually solve business problems. 
            I believe in clear communication, clean code, and delivering projects exactly when I say I will.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
            {[
              { title: "Fast Delivery", desc: "Respecting your timeline" },
              { title: "Clean Design", desc: "Modern and professional" },
              { title: "Clear Communication", desc: "Always kept in the loop" }
            ].map((item, i) => (
              <div key={i} className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
                <div className="font-bold text-accent mb-1">{item.title}</div>
                <div className="text-sm text-muted-foreground">{item.desc}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </Section>

      {/* Services Section */}
      <Section id="services">
        <motion.div {...fadeIn} className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4 text-primary">Services I Offer</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Everything you need to establish a strong online presence for your business.
          </p>
        </motion.div>

        <motion.div 
          variants={staggerContainerVariants}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {services.map((service, index) => (
            <motion.div 
              key={index}
              variants={{
                initial: { opacity: 0, y: 20 },
                whileInView: { opacity: 1, y: 0 }
              }}
              className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 hover:shadow-md hover:border-accent/30 transition-all duration-300 group"
            >
              <div className="mb-6 p-3 bg-accent/5 rounded-lg inline-block group-hover:bg-accent/10 transition-colors">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold mb-3 text-primary">{service.title}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </Section>

      {/* Portfolio Section */}
      <Section id="portfolio" background="gray">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
          <motion.div {...fadeIn}>
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4 text-primary">Recent Projects</h2>
            <p className="text-muted-foreground max-w-xl">
              A selection of websites built for businesses like yours.
            </p>
          </motion.div>
          <Button variant="outline" className="hidden md:flex gap-2">
            View All Projects <ArrowRight className="w-4 h-4" />
          </Button>
        </div>

        <motion.div 
          variants={staggerContainerVariants}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {projects.map((project, index) => (
            <ProjectCard key={index} {...project} />
          ))}
        </motion.div>
        
        <div className="mt-8 text-center md:hidden">
          <Button variant="outline" className="w-full gap-2">
            View All Projects <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </Section>

      {/* Why Choose Me */}
      <Section id="why-me" className="bg-primary text-primary-foreground relative overflow-hidden">
        {/* Background texture */}
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>
        
        <div className="grid md:grid-cols-2 gap-12 items-center relative z-10">
          <motion.div {...fadeIn}>
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6 text-white">Why work with me?</h2>
            <p className="text-gray-300 mb-8 text-lg">
              I don't just write code; I partner with you to build a tool that helps your business succeed.
            </p>
            <div className="space-y-4">
              {[
                "Mobile-Friendly Design (Works on all phones)",
                "Fast Loading Speed (Google loves fast sites)",
                "Transparent Pricing (No hidden costs)",
                "Post-Delivery Support (I don't disappear)",
                "SEO Optimized Structure"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="bg-accent/20 p-1 rounded-full text-accent">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <span className="font-medium">{item}</span>
                </div>
              ))}
            </div>
            <div className="mt-10 p-6 bg-white/5 rounded-xl border border-white/10 backdrop-blur-sm">
              <p className="italic text-gray-300 mb-4">"Lakshya built our bakery website and sales went up by 30% in the first month. Highly recommended!"</p>
              <div className="font-bold text-white">- Local Business Owner</div>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white text-foreground p-8 rounded-2xl shadow-xl"
          >
            <h3 className="text-2xl font-bold mb-6 text-primary">Let's start your project</h3>
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Name</label>
                  <Input placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Phone</label>
                  <Input placeholder="+91..." />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Email</label>
                <Input type="email" placeholder="john@example.com" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Project Details</label>
                <Textarea placeholder="I need a website for my..." className="min-h-[100px]" />
              </div>
              <Button className="w-full bg-accent hover:bg-accent/90 text-white text-lg h-12">
                Send Message
              </Button>
              <div className="text-center text-xs text-muted-foreground mt-4">
                Or contact directly:
                <div className="flex justify-center gap-4 mt-2 font-medium text-foreground">
                  <span className="flex items-center gap-1"><Mail className="w-3 h-3" /> lakshya022005@gmail.com</span>
                </div>
              </div>
            </form>
          </motion.div>
        </div>
      </Section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-3 gap-8 text-center md:text-left">
          <div>
            <div className="flex items-center justify-center md:justify-start gap-2 font-heading font-bold text-xl text-white mb-4">
              <Code2 className="w-6 h-6 text-accent" />
              <span>Lakshya.dev</span>
            </div>
            <p className="text-sm leading-relaxed mb-4">
              Professional freelance web developer helping local businesses establish their digital presence.
            </p>
            <div className="flex justify-center md:justify-start gap-4">
              {/* Social placeholders */}
              <div className="w-8 h-8 bg-slate-800 rounded-full flex items-center justify-center hover:bg-accent hover:text-white transition-colors cursor-pointer">
                <Mail className="w-4 h-4" />
              </div>
              <div className="w-8 h-8 bg-slate-800 rounded-full flex items-center justify-center hover:bg-accent hover:text-white transition-colors cursor-pointer">
                <Smartphone className="w-4 h-4" />
              </div>
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#hero" className="hover:text-accent transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-accent transition-colors">About</a></li>
              <li><a href="#services" className="hover:text-accent transition-colors">Services</a></li>
              <li><a href="#portfolio" className="hover:text-accent transition-colors">Portfolio</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-4">Contact Info</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center justify-center md:justify-start gap-3">
                <MapPin className="w-4 h-4 text-accent" />
                <span>India</span>
              </li>
              <li className="flex items-center justify-center md:justify-start gap-3">
                <Mail className="w-4 h-4 text-accent" />
                <span>lakshya022005@gmail.com</span>
              </li>
              <li className="flex items-center justify-center md:justify-start gap-3">
                <Smartphone className="w-4 h-4 text-accent" />
                <span>+91 9220445011</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="max-w-6xl mx-auto px-4 mt-12 pt-8 border-t border-slate-800 text-center text-xs text-slate-500">
          © {new Date().getFullYear()} Lakshya. All rights reserved. Designed & Built by Lakshya.
        </div>
      </footer>
    </div>
  );
}
