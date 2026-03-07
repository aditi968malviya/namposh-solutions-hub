import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Layout from "@/components/Layout";
import SectionHeading from "@/components/SectionHeading";
import { Target, Eye, Heart, Award, Users, CheckCircle } from "lucide-react";

const values = [
  { icon: Target, title: "Mission", desc: "To empower businesses with innovative technology solutions that drive growth and efficiency." },
  { icon: Eye, title: "Vision", desc: "To become a leading IT partner for businesses seeking digital transformation worldwide." },
  { icon: Heart, title: "Values", desc: "Integrity, innovation, client-first approach, and commitment to excellence in every project." },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5 } }),
};

const About = () => (
  <Layout>
    <section className="gradient-hero py-20">
      <div className="container mx-auto px-4 text-center">
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="font-display text-4xl md:text-5xl font-bold text-navy-foreground mb-4">
          About <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-300">Namposh IT</span>
        </motion.h1>
        <p className="text-navy-foreground/70 max-w-xl mx-auto">The team behind your next big idea.</p>
      </div>
    </section>

    <section className="py-24">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase gradient-primary text-primary-foreground mb-4">Who We Are</span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6">Building Digital Excellence Since <span className="text-gradient">Day One</span></h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Namposh IT Solutions is a technology company specializing in ERP/CRM development, mobile app development, SEO, digital marketing, and custom web solutions. We partner with businesses of all sizes to deliver scalable, impactful technology.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6">
              With 5+ years of experience and 50+ projects delivered, our team combines deep technical expertise with a genuine passion for helping businesses succeed in the digital age.
            </p>
            <div className="flex flex-wrap gap-4">
              {["50+ Projects", "20+ Clients", "5+ Years"].map((stat) => (
                <span key={stat} className="flex items-center gap-2 text-foreground font-medium">
                  <CheckCircle className="text-primary" size={18} /> {stat}
                </span>
              ))}
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="gradient-hero rounded-3xl p-12 text-center">
            <div className="w-24 h-24 rounded-2xl gradient-primary flex items-center justify-center mx-auto mb-6">
              <span className="text-4xl font-display font-bold text-primary-foreground">N</span>
            </div>
            <h3 className="font-display text-2xl font-bold text-navy-foreground mb-2">Namposh IT Solutions</h3>
            <p className="text-navy-foreground/70">Your Technology Partner</p>
          </motion.div>
        </div>
      </div>
    </section>

    <section className="py-24 bg-secondary/50">
      <div className="container mx-auto px-4">
        <SectionHeading badge="Core" title="Our" highlight="Foundation" />
        <div className="grid md:grid-cols-3 gap-8">
          {values.map((v, i) => (
            <motion.div key={v.title} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="bg-card rounded-2xl p-8 border hover-lift text-center">
              <div className="w-14 h-14 rounded-xl gradient-primary flex items-center justify-center mx-auto mb-4">
                <v.icon className="text-primary-foreground" size={24} />
              </div>
              <h3 className="font-display text-xl font-semibold mb-3 text-foreground">{v.title}</h3>
              <p className="text-muted-foreground text-sm">{v.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    <section className="gradient-hero py-24">
      <div className="container mx-auto px-4 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-navy-foreground mb-4">Let's Build Something Amazing</h2>
          <p className="text-navy-foreground/70 mb-8 max-w-xl mx-auto">Ready to take your business to the next level?</p>
          <Button asChild size="lg" className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 rounded-full px-8">
            <Link to="/contact">Get in Touch</Link>
          </Button>
        </motion.div>
      </div>
    </section>
  </Layout>
);

export default About;
