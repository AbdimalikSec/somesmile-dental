import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, Mail, MapPin, Clock, Menu, X, Facebook, Instagram, Twitter } from "lucide-react";

const navLinks = [
  { path: "/", label: "Home" },
  { path: "/about", label: "About Us" },
  { path: "/services", label: "Services" },
  { path: "/doctors", label: "Doctors" },
  { path: "/testimonials", label: "Testimonials" },
  { path: "/faq", label: "FAQ" },
  { path: "/blog", label: "Blog" },
  { path: "/contact", label: "Contact" },
];

const Layout = ({ children }: { children: React.ReactNode }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="min-h-screen flex flex-col font-body">
      {/* Top bar */}
      <div className="bg-primary text-primary-foreground text-sm py-2 hidden md:block">
        <div className="container flex justify-between items-center">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5"><Phone className="w-3.5 h-3.5" /> +252 617225525</span>
            <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" /> Makka Al-Mukarama Road, Muqdisho</span>
          </div>
          <div className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" /> Sat–Thu: 8:00 AM – 8:00 PM</div>
        </div>
      </div>

      {/* Main nav */}
      <header className="sticky top-0 z-50 bg-card/95 backdrop-blur-md border-b">
        <div className="container flex items-center justify-between h-16 md:h-20">
          <Link to="/" className="font-display text-2xl md:text-3xl font-bold tracking-tight text-primary">
            Som<span className="text-gradient-gold">-Smile</span>
          </Link>
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((l) => (
              <Link
                key={l.path}
                to={l.path}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  location.pathname === l.path
                    ? "bg-secondary text-secondary-foreground"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
                }`}
              >
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <Link
              to="/contact"
              className="hidden md:inline-flex items-center gap-2 bg-accent text-accent-foreground px-5 py-2.5 rounded-full text-sm font-semibold hover:opacity-90 transition-opacity"
            >
              Let's Solve Your Smile ✨
            </Link>
            <button onClick={() => setMobileOpen(true)} className="lg:hidden p-2">
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-foreground/50"
            onClick={() => setMobileOpen(false)}
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25 }}
              className="absolute right-0 top-0 h-full w-72 bg-card p-6"
              onClick={(e) => e.stopPropagation()}
            >
              <button onClick={() => setMobileOpen(false)} className="absolute top-4 right-4">
                <X className="w-6 h-6" />
              </button>
              <div className="mt-12 flex flex-col gap-2">
                {navLinks.map((l) => (
                  <Link
                    key={l.path}
                    to={l.path}
                    onClick={() => setMobileOpen(false)}
                    className={`px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                      location.pathname === l.path
                        ? "bg-secondary text-secondary-foreground"
                        : "text-muted-foreground hover:bg-secondary/50"
                    }`}
                  >
                    {l.label}
                  </Link>
                ))}
                <Link
                  to="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="mt-4 text-center bg-accent text-accent-foreground px-5 py-3 rounded-full text-sm font-semibold"
                >
                  Let's Solve Your Smile ✨
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="flex-1">{children}</main>

      {/* Footer */}
      <footer className="bg-foreground text-background/80">
        <div className="container py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <h3 className="font-display text-2xl font-bold text-background mb-4">
              Som<span className="text-gradient-gold">-Smile</span>
            </h3>
            <p className="text-sm leading-relaxed opacity-70">
              Your trusted dental care partner in Mogadishu. We combine modern technology with compassionate care to give you the smile you deserve.
            </p>
            <div className="flex gap-3 mt-6">
              <a href="#" className="w-9 h-9 rounded-full bg-background/10 flex items-center justify-center hover:bg-primary transition-colors"><Facebook className="w-4 h-4" /></a>
              <a href="#" className="w-9 h-9 rounded-full bg-background/10 flex items-center justify-center hover:bg-primary transition-colors"><Instagram className="w-4 h-4" /></a>
              <a href="#" className="w-9 h-9 rounded-full bg-background/10 flex items-center justify-center hover:bg-primary transition-colors"><Twitter className="w-4 h-4" /></a>
            </div>
          </div>
          <div>
            <h4 className="font-display text-lg font-semibold text-background mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              {navLinks.map((l) => (
                <li key={l.path}><Link to={l.path} className="opacity-70 hover:opacity-100 transition-opacity">{l.label}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-display text-lg font-semibold text-background mb-4">Our Services</h4>
            <ul className="space-y-2 text-sm">
              {["General Dentistry", "Cosmetic Dentistry", "Dental Implants", "Orthodontics", "Teeth Whitening"].map((s) => (
                <li key={s}><Link to={`/services/${s.toLowerCase().replace(/\s+/g, "-")}`} className="opacity-70 hover:opacity-100 transition-opacity">{s}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-display text-lg font-semibold text-background mb-4">Contact Info</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2"><Phone className="w-4 h-4 mt-0.5 shrink-0" /><span>+252 617225525</span></li>
              <li className="flex items-start gap-2"><MapPin className="w-4 h-4 mt-0.5 shrink-0" /><span>Makka Al-Mukarama Road, Muqdisho</span></li>
              <li className="flex items-start gap-2"><Clock className="w-4 h-4 mt-0.5 shrink-0" /><span>Sat–Thu: 8:00 AM – 8:00 PM</span></li>
              <li className="flex items-start gap-2"><Mail className="w-4 h-4 mt-0.5 shrink-0" /><span>info@somsmile.so</span></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-background/10 py-6">
          <div className="container text-center text-xs opacity-50">
            © 2026 Som-Smile Dental Clinic. All rights reserved. Plus Code: 28MC+HM Mogadishu
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
