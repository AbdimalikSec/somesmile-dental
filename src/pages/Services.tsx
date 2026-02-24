import { Link } from "react-router-dom";
import { Shield, Sparkles, Heart, CheckCircle, Star, ArrowRight } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";
import SectionHeading from "@/components/SectionHeading";

const services = [
  { icon: Shield, title: "General Dentistry", desc: "Comprehensive exams, cleanings, fillings, root canals, and preventive care to keep your teeth healthy.", slug: "general-dentistry" },
  { icon: Sparkles, title: "Cosmetic Dentistry", desc: "Transform your smile with veneers, bonding, smile makeovers, and aesthetic treatments.", slug: "cosmetic-dentistry" },
  { icon: Heart, title: "Dental Implants", desc: "Permanent, natural-looking tooth replacements that restore both function and confidence.", slug: "dental-implants" },
  { icon: CheckCircle, title: "Orthodontics", desc: "Traditional braces and modern clear aligners for beautifully straight teeth at any age.", slug: "orthodontics" },
  { icon: Star, title: "Teeth Whitening", desc: "Professional-grade whitening treatments for a brilliantly bright, confident smile.", slug: "teeth-whitening" },
];

const Services = () => (
  <>
    <section className="bg-hero-gradient py-20 md:py-28">
      <div className="container text-center">
        <h1 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground">Our <span className="text-gradient-gold">Services</span></h1>
        <p className="mt-4 text-primary-foreground/80 max-w-xl mx-auto">Comprehensive dental care designed to keep you smiling with confidence.</p>
      </div>
    </section>

    <section className="py-20">
      <div className="container max-w-5xl">
        <div className="grid gap-6">
          {services.map((s, i) => (
            <AnimatedSection key={s.slug} delay={i * 0.1}>
              <Link
                to={`/services/${s.slug}`}
                className="group flex flex-col md:flex-row items-start md:items-center gap-6 bg-card rounded-xl p-8 shadow-card border hover:shadow-elevated transition-all hover:-translate-y-0.5"
              >
                <div className="w-14 h-14 rounded-xl bg-secondary flex items-center justify-center shrink-0">
                  <s.icon className="w-7 h-7 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="font-display text-xl font-semibold mb-1">{s.title}</h3>
                  <p className="text-muted-foreground text-sm">{s.desc}</p>
                </div>
                <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all shrink-0" />
              </Link>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>

    <section className="py-20 bg-hero-gradient text-center">
      <div className="container">
        <AnimatedSection>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground">Not Sure Which Treatment You Need?</h2>
          <p className="mt-4 text-primary-foreground/80">Book a free consultation and let our experts guide you.</p>
          <Link to="/contact" className="mt-8 inline-flex bg-accent text-accent-foreground px-10 py-4 rounded-full font-bold hover:opacity-90 transition-opacity shadow-elevated">
            Let's Solve Your Smile ✨
          </Link>
        </AnimatedSection>
      </div>
    </section>
  </>
);

export default Services;
