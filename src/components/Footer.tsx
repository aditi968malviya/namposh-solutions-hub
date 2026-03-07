import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="gradient-navy text-navy-foreground">
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-lg gradient-primary flex items-center justify-center">
                <span className="font-display font-bold text-lg text-primary-foreground">N</span>
              </div>
              <span className="font-display font-bold text-xl">Namposh IT</span>
            </div>
            <p className="text-sm opacity-70 leading-relaxed">
              Building powerful digital solutions — ERP systems, mobile apps, and marketing strategies for modern businesses.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display font-semibold text-lg mb-4">Services</h4>
            <ul className="space-y-2 text-sm opacity-70">
              <li><Link to="/erp-crm" className="hover:opacity-100 transition-opacity">ERP/CRM Development</Link></li>
              <li><Link to="/mobile-app-development" className="hover:opacity-100 transition-opacity">Mobile App Development</Link></li>
              <li><Link to="/seo-digital-marketing" className="hover:opacity-100 transition-opacity">SEO Services</Link></li>
              <li><Link to="/seo-digital-marketing" className="hover:opacity-100 transition-opacity">Digital Marketing</Link></li>
              <li><Link to="/services" className="hover:opacity-100 transition-opacity">Web Development</Link></li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-semibold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm opacity-70">
              <li><Link to="/about" className="hover:opacity-100 transition-opacity">About Us</Link></li>
              <li><Link to="/portfolio" className="hover:opacity-100 transition-opacity">Portfolio</Link></li>
              <li><Link to="/contact" className="hover:opacity-100 transition-opacity">Contact Us</Link></li>
              <li><Link to="/services" className="hover:opacity-100 transition-opacity">All Services</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-semibold text-lg mb-4">Contact Us</h4>
            <ul className="space-y-3 text-sm opacity-70">
              <li className="flex items-center gap-2">
                <Mail size={16} /> info@namposhit.com
              </li>
              <li className="flex items-center gap-2">
                <Phone size={16} /> +91 9876543210
              </li>
              <li className="flex items-start gap-2">
                <MapPin size={16} className="mt-0.5 shrink-0" /> India
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm opacity-60">
          <p>© {new Date().getFullYear()} Namposh IT Solutions. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="https://namposhitsolution.netlify.app/" target="_blank" rel="noopener noreferrer" className="hover:opacity-100 transition-opacity">Website</a>
            <span>LinkedIn</span>
            <span>Twitter</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
