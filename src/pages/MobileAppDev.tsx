import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import Layout from "@/components/Layout";
import SectionHeading from "@/components/SectionHeading";
import { Smartphone, Tablet, Layers, Palette, Wrench, ClipboardList, PenTool, Code, TestTube, Rocket } from "lucide-react";

const services = [
  { icon: Smartphone, title: "Native Android Development", desc: "Kotlin & Java apps optimized for performance and Play Store distribution." },
  { icon: Tablet, title: "Native iOS Development", desc: "Swift apps with polished UI for iPhone and iPad." },
  { icon: Layers, title: "Cross-Platform Apps", desc: "React Native & Flutter solutions for both platforms from one codebase." },
  { icon: Palette, title: "UI/UX Design", desc: "User-centered design with intuitive interfaces and delightful experiences." },
  { icon: Wrench, title: "App Maintenance", desc: "Ongoing updates, performance monitoring, and feature enhancements." },
];

const process = [
  { icon: ClipboardList, step: "01", title: "Planning", desc: "Requirements gathering, scope definition, and architecture planning." },
  { icon: PenTool, step: "02", title: "UI Design", desc: "Wireframes, prototypes, and pixel-perfect visual design." },
  { icon: Code, step: "03", title: "Development", desc: "Agile sprints with continuous integration and code reviews." },
  { icon: TestTube, step: "04", title: "Testing", desc: "QA, performance testing, and device compatibility checks." },
  { icon: Rocket, step: "05", title: "Deployment", desc: "Store submission, launch support, and post-launch monitoring." },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5 } }),
};

const MobileAppDev = () => (
  <Layout>
    <section className="gradient-hero py-20">
      <div className="container mx-auto px-4 text-center">
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="font-display text-4xl md:text-5xl font-bold text-navy-foreground mb-4">
          Android & iOS <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-300">App Development</span>
        </motion.h1>
        <p className="text-navy-foreground/70 max-w-xl mx-auto">Build mobile experiences your users will love.</p>
      </div>
    </section>

    <section className="py-24">
      <div className="container mx-auto px-4">
        <SectionHeading badge="Services" title="What We" highlight="Build" />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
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

    <section className="py-24 bg-secondary/50">
      <div className="container mx-auto px-4">
        <SectionHeading badge="Process" title="Our Development" highlight="Process" />
        <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6">
          {process.map((p, i) => (
            <motion.div key={p.title} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-center">
              <div className="w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center mx-auto mb-4">
                <p.icon className="text-primary-foreground" size={24} />
              </div>
              <span className="text-xs font-bold text-primary">STEP {p.step}</span>
              <h3 className="font-display text-lg font-semibold text-foreground mt-1 mb-2">{p.title}</h3>
              <p className="text-muted-foreground text-sm">{p.desc}</p>
            </motion.div>
          ))}
        </div>
        <div className="text-center mt-12">
          <Button asChild size="lg" className="gradient-primary border-0 text-primary-foreground rounded-full px-8">
            <Link to="/contact">Start Your App Project</Link>
          </Button>
        </div>
      </div>
    </section>
  </Layout>
);

export default MobileAppDev;
