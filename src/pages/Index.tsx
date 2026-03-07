import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import Layout from "@/components/Layout";
import SectionHeading from "@/components/SectionHeading";
import {
  Server, Smartphone, Search, Megaphone, Globe, Code,
  CheckCircle, ArrowRight, TrendingUp, Users, Briefcase,
} from "lucide-react";

const stats = [
  { icon: Briefcase, value: "50+", label: "Projects Delivered" },
  { icon: Users, value: "20+", label: "Happy Clients" },
  { icon: TrendingUp, value: "5+", label: "Years Experience" },
];

const services = [
  { icon: Server, title: "ERP/CRM Software", desc: "Custom enterprise solutions for operations, finance, HR, and customer management.", link: "/erp-crm" },
  { icon: Smartphone, title: "Android App Development", desc: "High-performance Android apps for startups and enterprises.", link: "/mobile-app-development" },
  { icon: Code, title: "iOS App Development", desc: "Modern iPhone & iPad apps with scalable architecture.", link: "/mobile-app-development" },
  { icon: Search, title: "SEO Optimization", desc: "Data-driven SEO strategies to rank higher and drive organic traffic.", link: "/seo-digital-marketing" },
  { icon: Megaphone, title: "Digital Marketing", desc: "Full-spectrum digital marketing — PPC, social media, content & more.", link: "/seo-digital-marketing" },
  { icon: Globe, title: "Custom Web Development", desc: "Responsive, fast-loading websites built with modern technologies.", link: "/services" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5 } }),
};

const Index = () => {
  return (
    <Layout>
      {/* SEO */}
      <title>Namposh IT Solutions — Smart Digital Solutions for Modern Businesses</title>

      {/* Hero */}
      <section className="gradient-hero relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-10 w-72 h-72 bg-primary/30 rounded-full blur-3xl animate-float" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-float" style={{ animationDelay: "1.5s" }} />
        </div>
        <div className="container mx-auto px-4 py-24 md:py-36 relative">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-3xl mx-auto text-center"
          >
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase bg-primary/20 text-primary-foreground mb-6">
              #1 IT Solutions Partner
            </span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-navy-foreground leading-tight mb-6">
              Smart Digital Solutions for{" "}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-300">
                Modern Businesses
              </span>
            </h1>
            <p className="text-lg md:text-xl text-navy-foreground/70 mb-10 max-w-2xl mx-auto leading-relaxed">
              We build powerful ERP systems, mobile apps, and digital marketing strategies that grow your business.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="gradient-primary border-0 text-primary-foreground rounded-full px-8 text-base animate-pulse-glow">
                <Link to="/contact">Get a Free Consultation</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="rounded-full px-8 text-base border-white/20 text-navy-foreground hover:bg-white/10">
                <Link to="/services">View Our Services <ArrowRight className="ml-2" size={18} /></Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="relative -mt-16 z-10">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-6 max-w-3xl mx-auto">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="bg-card rounded-2xl p-6 shadow-lg text-center hover-lift border"
              >
                <s.icon className="mx-auto text-primary mb-2" size={28} />
                <p className="text-3xl font-display font-bold text-foreground">{s.value}</p>
                <p className="text-sm text-muted-foreground">{s.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <SectionHeading
            badge="What We Do"
            title="Our Core"
            highlight="Services"
            description="From enterprise software to digital marketing, we deliver end-to-end solutions."
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s, i) => (
              <motion.div
                key={s.title}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
              >
                <Link
                  to={s.link}
                  className="group block bg-card rounded-2xl p-8 border hover-lift h-full"
                >
                  <div className="w-14 h-14 rounded-xl gradient-primary flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                    <s.icon className="text-primary-foreground" size={24} />
                  </div>
                  <h3 className="font-display text-xl font-semibold mb-3 text-foreground">{s.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">{s.desc}</p>
                  <span className="text-primary text-sm font-medium inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                    Learn More <ArrowRight size={14} />
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-secondary/50">
        <div className="container mx-auto px-4">
          <SectionHeading
            badge="Why Us"
            title="Why Choose"
            highlight="Namposh IT?"
            description="We combine technical expertise with business understanding to deliver real results."
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              "Custom-built solutions tailored to your business",
              "Agile development with transparent communication",
              "Dedicated support and maintenance",
              "Proven track record across industries",
            ].map((item, i) => (
              <motion.div
                key={i}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="flex gap-3 items-start"
              >
                <CheckCircle className="text-primary shrink-0 mt-1" size={20} />
                <p className="text-foreground">{item}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Project */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <SectionHeading
            badge="Portfolio"
            title="Featured"
            highlight="Project"
          />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto bg-card rounded-2xl border overflow-hidden hover-lift"
          >
            <div className="gradient-hero p-8 text-center">
              <h3 className="font-display text-2xl font-bold text-navy-foreground mb-2">Namposh IT Solution</h3>
              <p className="text-navy-foreground/70 text-sm">Business IT Services Website</p>
            </div>
            <div className="p-8 text-center">
              <p className="text-muted-foreground mb-6">
                Professional IT services platform offering software development and digital marketing solutions.
              </p>
              <Button asChild className="gradient-primary border-0 text-primary-foreground rounded-full px-8">
                <a href="https://namposhitsolution.netlify.app/" target="_blank" rel="noopener noreferrer">
                  View Live Project <ArrowRight className="ml-2" size={16} />
                </a>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="gradient-hero py-24">
        <div className="container mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-navy-foreground mb-4">
              Ready to Transform Your Business?
            </h2>
            <p className="text-navy-foreground/70 mb-8 max-w-xl mx-auto">
              Let's discuss how we can help you achieve your digital goals.
            </p>
            <Button asChild size="lg" className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 rounded-full px-8">
              <Link to="/contact">Start Your Project Today</Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
