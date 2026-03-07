import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import Layout from "@/components/Layout";
import SectionHeading from "@/components/SectionHeading";
import { ArrowRight, ExternalLink } from "lucide-react";

const projects = [
  {
    title: "Namposh IT Solution",
    type: "Business IT Services Website",
    desc: "Professional IT services platform offering software development and digital marketing solutions.",
    link: "https://namposhitsolution.netlify.app/",
    featured: true,
  },
];

const Portfolio = () => (
  <Layout>
    <section className="gradient-hero py-20">
      <div className="container mx-auto px-4 text-center">
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="font-display text-4xl md:text-5xl font-bold text-navy-foreground mb-4">
          Our <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-300">Portfolio</span>
        </motion.h1>
        <p className="text-navy-foreground/70 max-w-xl mx-auto">Real projects, real results.</p>
      </div>
    </section>

    <section className="py-24">
      <div className="container mx-auto px-4">
        <SectionHeading badge="Projects" title="Our" highlight="Work" description="A showcase of our delivered projects." />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((p) => (
            <motion.div key={p.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="bg-card rounded-2xl border overflow-hidden hover-lift">
              <div className="gradient-hero p-8">
                <span className="text-xs font-semibold uppercase tracking-wider text-blue-300">{p.type}</span>
                <h3 className="font-display text-xl font-bold text-navy-foreground mt-2">{p.title}</h3>
              </div>
              <div className="p-6">
                <p className="text-muted-foreground text-sm mb-4">{p.desc}</p>
                <Button asChild variant="ghost" className="text-primary p-0 h-auto hover:bg-transparent">
                  <a href={p.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1">
                    View Project <ExternalLink size={14} />
                  </a>
                </Button>
              </div>
            </motion.div>
          ))}

          {/* Placeholder cards */}
          {[1, 2].map((i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="bg-secondary/50 rounded-2xl border-2 border-dashed border-border flex items-center justify-center min-h-[250px]">
              <div className="text-center p-8">
                <p className="text-muted-foreground font-display font-semibold mb-1">Coming Soon</p>
                <p className="text-muted-foreground/60 text-sm">More projects on the way</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  </Layout>
);

export default Portfolio;
