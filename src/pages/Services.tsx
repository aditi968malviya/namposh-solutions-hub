import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import Layout from "@/components/Layout";
import SectionHeading from "@/components/SectionHeading";
import { Server, Database, Smartphone, Tablet, Search, Megaphone, ArrowRight } from "lucide-react";

const services = [
  {
    icon: Server,
    title: "ERP Software Development",
    desc: "Custom ERP systems to manage business operations, inventory, HR, finance, and analytics in one centralized platform.",
    link: "/erp-crm",
  },
  {
    icon: Database,
    title: "CRM Software Development",
    desc: "Customer relationship management systems that help businesses track leads, automate sales, and improve customer retention.",
    link: "/erp-crm",
  },
  {
    icon: Smartphone,
    title: "Android App Development",
    desc: "High-performance Android applications for startups, enterprises, and e-commerce businesses.",
    link: "/mobile-app-development",
  },
  {
    icon: Tablet,
    title: "iOS App Development",
    desc: "Custom iPhone and iPad apps with modern UI/UX and scalable architecture.",
    link: "/mobile-app-development",
  },
  {
    icon: Search,
    title: "SEO Services",
    desc: "Search engine optimization including keyword research, on-page SEO, technical SEO, and backlink building.",
    link: "/seo-digital-marketing",
  },
  {
    icon: Megaphone,
    title: "Digital Marketing",
    desc: "Complete digital marketing strategies including social media marketing, PPC advertising, content marketing, and brand growth.",
    link: "/seo-digital-marketing",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5 } }),
};

const Services = () => (
  <Layout>
    <section className="gradient-hero py-20">
      <div className="container mx-auto px-4 text-center">
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="font-display text-4xl md:text-5xl font-bold text-navy-foreground mb-4">
          Our <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-300">Services</span>
        </motion.h1>
        <p className="text-navy-foreground/70 max-w-xl mx-auto">End-to-end technology solutions for every stage of your business.</p>
      </div>
    </section>

    <section className="py-24">
      <div className="container mx-auto px-4">
        <SectionHeading badge="What We Offer" title="Comprehensive" highlight="IT Solutions" description="From enterprise software to digital marketing, we cover it all." />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((s, i) => (
            <motion.div key={s.title} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
              <div className="group bg-card rounded-2xl p-8 border hover-lift h-full flex flex-col">
                <div className="w-14 h-14 rounded-xl gradient-primary flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                  <s.icon className="text-primary-foreground" size={24} />
                </div>
                <h3 className="font-display text-xl font-semibold mb-3 text-foreground">{s.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-6 flex-1">{s.desc}</p>
                <Button asChild variant="ghost" className="self-start text-primary p-0 h-auto hover:bg-transparent">
                  <Link to={s.link} className="inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                    Learn More <ArrowRight size={14} />
                  </Link>
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  </Layout>
);

export default Services;
