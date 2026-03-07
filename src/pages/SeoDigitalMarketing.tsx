import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import Layout from "@/components/Layout";
import SectionHeading from "@/components/SectionHeading";
import {
  Search, FileText, Settings, MapPin, Link2,
  Share2, MousePointerClick, Facebook, BookOpen, Mail,
  TrendingUp, BarChart3, Users, Eye, CheckCircle,
} from "lucide-react";

const seoServices = [
  { icon: Search, title: "Keyword Research", desc: "In-depth keyword analysis to target high-intent search queries." },
  { icon: FileText, title: "On-Page SEO", desc: "Content optimization, meta tags, headers, and internal linking." },
  { icon: Settings, title: "Technical SEO", desc: "Site speed, schema markup, crawlability, and Core Web Vitals." },
  { icon: MapPin, title: "Local SEO", desc: "Google Business Profile optimization and local citation building." },
  { icon: Link2, title: "Backlink Building", desc: "High-authority link building strategies for domain authority growth." },
];

const dmServices = [
  { icon: Share2, title: "Social Media Marketing", desc: "Strategy, content creation, and community management." },
  { icon: MousePointerClick, title: "Google Ads", desc: "Search, display, and shopping campaigns with ROI tracking." },
  { icon: Facebook, title: "Facebook & Instagram Ads", desc: "Targeted ad campaigns with custom audiences and retargeting." },
  { icon: BookOpen, title: "Content Marketing", desc: "Blog posts, infographics, and video content that drives traffic." },
  { icon: Mail, title: "Email Marketing", desc: "Automated sequences, newsletters, and drip campaigns." },
];

const benefits = [
  { icon: TrendingUp, title: "More Website Traffic" },
  { icon: BarChart3, title: "Higher Search Rankings" },
  { icon: Users, title: "More Leads & Conversions" },
  { icon: Eye, title: "Brand Visibility" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.08, duration: 0.5 } }),
};

const SeoDigitalMarketing = () => (
  <Layout>
    <section className="gradient-hero py-20">
      <div className="container mx-auto px-4 text-center">
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="font-display text-4xl md:text-5xl font-bold text-navy-foreground mb-4">
          SEO & <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-300">Digital Marketing</span>
        </motion.h1>
        <p className="text-navy-foreground/70 max-w-xl mx-auto">Data-driven strategies to grow your online presence and revenue.</p>
      </div>
    </section>

    {/* SEO */}
    <section className="py-24">
      <div className="container mx-auto px-4">
        <SectionHeading badge="SEO" title="Search Engine" highlight="Optimization" description="Rank higher, drive organic traffic, and outperform competitors." />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {seoServices.map((s, i) => (
            <motion.div key={s.title} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="bg-card rounded-2xl p-8 border hover-lift">
              <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center mb-4">
                <s.icon className="text-primary-foreground" size={22} />
              </div>
              <h3 className="font-display text-lg font-semibold mb-2 text-foreground">{s.title}</h3>
              <p className="text-muted-foreground text-sm">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* Digital Marketing */}
    <section className="py-24 bg-secondary/50">
      <div className="container mx-auto px-4">
        <SectionHeading badge="Marketing" title="Digital" highlight="Marketing" description="Full-funnel marketing strategies that convert." />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {dmServices.map((s, i) => (
            <motion.div key={s.title} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="bg-card rounded-2xl p-8 border hover-lift">
              <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center mb-4">
                <s.icon className="text-primary-foreground" size={22} />
              </div>
              <h3 className="font-display text-lg font-semibold mb-2 text-foreground">{s.title}</h3>
              <p className="text-muted-foreground text-sm">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* Benefits */}
    <section className="py-24">
      <div className="container mx-auto px-4">
        <SectionHeading badge="Results" title="What You" highlight="Get" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-3xl mx-auto">
          {benefits.map((b, i) => (
            <motion.div key={b.title} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-center">
              <div className="w-14 h-14 rounded-2xl gradient-primary flex items-center justify-center mx-auto mb-3">
                <b.icon className="text-primary-foreground" size={24} />
              </div>
              <p className="font-display font-semibold text-foreground">{b.title}</p>
            </motion.div>
          ))}
        </div>
        <div className="text-center mt-12">
          <Button asChild size="lg" className="gradient-primary border-0 text-primary-foreground rounded-full px-8">
            <Link to="/contact">Get Free SEO Audit</Link>
          </Button>
        </div>
      </div>
    </section>
  </Layout>
);

export default SeoDigitalMarketing;
