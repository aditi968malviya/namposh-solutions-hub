import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import Layout from "@/components/Layout";
import SectionHeading from "@/components/SectionHeading";
import { Package, Calculator, Users, ShoppingCart, BarChart3, Target, GitBranch, UserCheck, Mail, Headphones, CheckCircle } from "lucide-react";

const erpModules = [
  { icon: Package, title: "Inventory Management", desc: "Real-time stock tracking, warehouse management, and supply chain optimization." },
  { icon: Calculator, title: "Accounting", desc: "Automated financial reporting, invoicing, and tax management." },
  { icon: Users, title: "HR Management", desc: "Employee lifecycle, payroll, attendance, and performance tracking." },
  { icon: ShoppingCart, title: "Sales & Billing", desc: "Order management, quotations, and billing automation." },
  { icon: BarChart3, title: "Reporting & Analytics", desc: "Interactive dashboards and business intelligence insights." },
];

const crmFeatures = [
  { icon: Target, title: "Lead Management", desc: "Capture, score, and nurture leads through the sales funnel." },
  { icon: GitBranch, title: "Sales Pipeline", desc: "Visual pipeline management with deal tracking." },
  { icon: UserCheck, title: "Customer Tracking", desc: "360° customer profiles with full interaction history." },
  { icon: Mail, title: "Email Automation", desc: "Automated email sequences and campaigns." },
  { icon: Headphones, title: "Customer Support", desc: "Ticketing system and knowledge base for support." },
];

const benefits = [
  "Improved operational efficiency",
  "Better data management & accuracy",
  "End-to-end business automation",
  "Real-time analytics & reporting",
  "Scalable & customizable",
  "Reduced operational costs",
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.08, duration: 0.5 } }),
};

const ErpCrm = () => (
  <Layout>
    <section className="gradient-hero py-20">
      <div className="container mx-auto px-4 text-center">
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="font-display text-4xl md:text-5xl font-bold text-navy-foreground mb-4">
          Custom <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-300">ERP & CRM</span> Software
        </motion.h1>
        <p className="text-navy-foreground/70 max-w-2xl mx-auto">
          Automate operations and manage customer relationships with tailor-made enterprise software.
        </p>
      </div>
    </section>

    {/* ERP Modules */}
    <section className="py-24">
      <div className="container mx-auto px-4">
        <SectionHeading badge="ERP" title="ERP" highlight="Modules" description="Centralize your business operations with our modular ERP system." />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {erpModules.map((m, i) => (
            <motion.div key={m.title} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="bg-card rounded-2xl p-8 border hover-lift">
              <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center mb-4">
                <m.icon className="text-primary-foreground" size={22} />
              </div>
              <h3 className="font-display text-lg font-semibold mb-2 text-foreground">{m.title}</h3>
              <p className="text-muted-foreground text-sm">{m.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* CRM Features */}
    <section className="py-24 bg-secondary/50">
      <div className="container mx-auto px-4">
        <SectionHeading badge="CRM" title="CRM" highlight="Features" description="Build stronger customer relationships and boost sales." />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {crmFeatures.map((f, i) => (
            <motion.div key={f.title} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="bg-card rounded-2xl p-8 border hover-lift">
              <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center mb-4">
                <f.icon className="text-primary-foreground" size={22} />
              </div>
              <h3 className="font-display text-lg font-semibold mb-2 text-foreground">{f.title}</h3>
              <p className="text-muted-foreground text-sm">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* Benefits */}
    <section className="py-24">
      <div className="container mx-auto px-4">
        <SectionHeading badge="Benefits" title="Why Go" highlight="ERP/CRM?" />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-3xl mx-auto">
          {benefits.map((b, i) => (
            <motion.div key={i} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="flex items-center gap-3">
              <CheckCircle className="text-primary shrink-0" size={20} />
              <span className="text-foreground">{b}</span>
            </motion.div>
          ))}
        </div>
        <div className="text-center mt-12">
          <Button asChild size="lg" className="gradient-primary border-0 text-primary-foreground rounded-full px-8">
            <Link to="/contact">Request ERP Demo</Link>
          </Button>
        </div>
      </div>
    </section>
  </Layout>
);

export default ErpCrm;
