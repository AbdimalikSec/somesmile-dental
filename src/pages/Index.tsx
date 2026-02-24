import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Shield, Heart, Sparkles, Star, ArrowRight, CheckCircle } from "lucide-react";
import heroClinic from "@/assets/hero-clinic.jpg";
import doctor1 from "@/assets/doctor-real.png";
import doctor2 from "@/assets/doctor-2.jpg";
import doctor3 from "@/assets/doctor-3.jpg";
import AnimatedSection from "@/components/AnimatedSection";
import SectionHeading from "@/components/SectionHeading";

const services = [
  { icon: Shield, title: "General Dentistry", desc: "Comprehensive check-ups, cleanings, fillings, and preventive care.", slug: "general-dentistry" },
  { icon: Sparkles, title: "Cosmetic Dentistry", desc: "Veneers, bonding, and smile makeovers for a radiant smile.", slug: "cosmetic-dentistry" },
  { icon: Heart, title: "Dental Implants", desc: "Permanent, natural-looking tooth replacement solutions.", slug: "dental-implants" },
  { title: "Orthodontics", desc: "Braces and aligners for perfectly straight teeth.", slug: "orthodontics", icon: CheckCircle },
  { title: "Teeth Whitening", desc: "Professional whitening for a brighter, confident smile.", slug: "teeth-whitening", icon: Star },
];

const testimonials = [
  { name: "Amina Hassan", text: "Som-Smile completely transformed my smile. The team is incredibly professional and caring. I couldn't be happier!", rating: 5 },
  { name: "Mohamed Ali", text: "Best dental clinic in Mogadishu! The doctors are skilled and the clinic is spotless. Highly recommended.", rating: 5 },
  { name: "Fadumo Yusuf", text: "I was nervous about my implant procedure but Dr. Ahmed made me feel so comfortable. Amazing results!", rating: 5 },
];

const stats = [
  { value: "5,000+", label: "Happy Patients" },
  { value: "15+", label: "Years Experience" },
  { value: "10+", label: "Expert Dentists" },
  { value: "98%", label: "Satisfaction Rate" },
];

const Index = () => {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-hero-gradient min-h-[90vh] flex items-center">
        <div className="absolute inset-0">
          <img src={heroClinic} alt="Som-Smile Dental Clinic" className="w-full h-full object-cover opacity-20 mix-blend-overlay" />
        </div>
        <div className="container relative z-10 py-20 md:py-32">
          <div className="max-w-2xl">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-block bg-accent/20 text-accent px-4 py-1.5 rounded-full text-sm font-semibold mb-6"
            >
              #1 Dental Clinic in Mogadishu
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.7 }}
              className="font-display text-4xl md:text-6xl lg:text-7xl font-bold text-primary-foreground leading-tight"
            >
              Your Smile,{" "}
              <span className="text-gradient-gold">Our Passion</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="mt-6 text-lg md:text-xl text-primary-foreground/80 max-w-lg"
            >
              Experience world-class dental care in the heart of Mogadishu. We blend cutting-edge technology with gentle, compassionate service.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="mt-8 flex flex-wrap gap-4"
            >
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 bg-accent text-accent-foreground px-8 py-4 rounded-full text-base font-bold hover:opacity-90 transition-opacity shadow-elevated"
                >
                  Let's Solve Your Smile ✨
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 bg-primary-foreground/10 text-primary-foreground border border-primary-foreground/20 px-8 py-4 rounded-full text-base font-semibold hover:bg-primary-foreground/20 transition-colors"
                >
                  Our Services <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent" />
      </section>

      {/* Stats */}
      <section className="py-16 bg-soft-gradient">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <AnimatedSection key={stat.label} delay={i * 0.1} className="text-center">
                <div className="font-display text-3xl md:text-4xl font-bold text-primary">{stat.value}</div>
                <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20">
        <div className="container">
          <SectionHeading label="Our Services" title="Comprehensive Dental Care" description="From routine check-ups to advanced procedures, we offer a full range of dental services tailored to your needs." />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s, i) => (
              <AnimatedSection key={s.slug} delay={i * 0.1} direction={i % 2 === 0 ? "left" : "right"}>
                <motion.div whileHover={{ y: -8, scale: 1.02 }} transition={{ type: "spring", stiffness: 300 }}>
                  <Link
                    to={`/services/${s.slug}`}
                    className="group block bg-card rounded-xl p-8 shadow-card hover:shadow-elevated transition-all duration-300 border"
                  >
                    <motion.div
                      className="w-12 h-12 rounded-lg bg-secondary flex items-center justify-center mb-5"
                      whileHover={{ rotate: 10, scale: 1.1 }}
                    >
                      <s.icon className="w-6 h-6 text-primary" />
                    </motion.div>
                    <h3 className="font-display text-xl font-semibold mb-2">{s.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
                    <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary group-hover:gap-2 transition-all">
                      Learn more <ArrowRight className="w-4 h-4" />
                    </span>
                  </Link>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Doctors preview */}
      <section className="py-20 bg-secondary">
        <div className="container">
          <SectionHeading label="Meet Our Team" title="Expert Dental Professionals" description="Our team of experienced dentists is dedicated to providing the highest quality care." />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              { img: doctor1, name: "Dr. Ahmed Hassan", role: "Lead Dentist & Founder" },
              { img: doctor2, name: "Dr. Halima Omar", role: "Cosmetic Dentist" },
              { img: doctor3, name: "Dr. Yusuf Ali", role: "Orthodontist" },
            ].map((d, i) => (
              <AnimatedSection key={d.name} delay={i * 0.15}>
                <div className="bg-card rounded-xl overflow-hidden shadow-card hover:shadow-elevated transition-shadow">
                  <img src={d.img} alt={d.name} className="w-full h-64 object-cover" />
                  <div className="p-6 text-center">
                    <h3 className="font-display text-lg font-semibold">{d.name}</h3>
                    <p className="text-sm text-muted-foreground">{d.role}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
          <AnimatedSection className="text-center mt-10">
            <Link to="/doctors" className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all">
              View All Doctors <ArrowRight className="w-4 h-4" />
            </Link>
          </AnimatedSection>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20">
        <div className="container">
          <SectionHeading label="Testimonials" title="What Our Patients Say" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {testimonials.map((t, i) => (
              <AnimatedSection key={t.name} delay={i * 0.1}>
                <div className="bg-card rounded-xl p-8 shadow-card border">
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: t.rating }).map((_, j) => (
                      <Star key={j} className="w-4 h-4 fill-accent text-accent" />
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-6">"{t.text}"</p>
                  <p className="font-semibold text-sm">{t.name}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-hero-gradient relative overflow-hidden">
        <div className="container relative z-10 text-center">
          <AnimatedSection>
            <h2 className="font-display text-3xl md:text-5xl font-bold text-primary-foreground">
              Ready for a <span className="text-gradient-gold">Perfect Smile</span>?
            </h2>
            <p className="mt-4 text-primary-foreground/80 max-w-lg mx-auto">
              Book your appointment today and take the first step towards the smile you've always wanted.
            </p>
            <Link
              to="/contact"
              className="mt-8 inline-flex items-center gap-2 bg-accent text-accent-foreground px-10 py-4 rounded-full text-lg font-bold hover:opacity-90 transition-opacity shadow-elevated"
            >
              Let's Solve Your Smile ✨
            </Link>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
};

export default Index;
