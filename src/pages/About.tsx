import { Link } from "react-router-dom";
import { Award, GraduationCap, Heart, Users } from "lucide-react";
import heroClinic from "@/assets/hero-clinic.jpg";
import doctor1 from "@/assets/doctor-real.png";
import doctor2 from "@/assets/doctor-2.jpg";
import doctor3 from "@/assets/doctor-3.jpg";
import AnimatedSection from "@/components/AnimatedSection";
import SectionHeading from "@/components/SectionHeading";

const values = [
  { icon: Heart, title: "Patient-First Care", desc: "Every treatment plan starts with listening to you." },
  { icon: Award, title: "Excellence", desc: "We use the latest technology and techniques." },
  { icon: Users, title: "Community", desc: "Serving Mogadishu with pride and dedication." },
  { icon: GraduationCap, title: "Education", desc: "We empower patients with knowledge about their oral health." },
];

const About = () => (
  <>
    <section className="bg-hero-gradient py-20 md:py-28">
      <div className="container text-center">
        <h1 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground">About <span className="text-gradient-gold">Som-Smile</span></h1>
        <p className="mt-4 text-primary-foreground/80 max-w-xl mx-auto">Dedicated to transforming smiles and lives in Mogadishu since 2010.</p>
      </div>
    </section>

    <section className="py-20">
      <div className="container">
        <div className="grid md:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
          <AnimatedSection>
            <img src={heroClinic} alt="Our clinic" className="rounded-2xl shadow-elevated" />
          </AnimatedSection>
          <AnimatedSection delay={0.2}>
            <span className="text-sm font-semibold tracking-widest uppercase text-accent">Our Story</span>
            <h2 className="font-display text-3xl font-bold mt-2 mb-4">A Legacy of Smiles</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Founded in 2010, Som-Smile Dental Clinic has grown from a small practice on Makka Al-Mukarama Road into one of Mogadishu's most trusted dental clinics. Our founder, Dr. Ahmed Hassan, envisioned a place where world-class dental care meets Somali hospitality.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Today, our team of 10+ specialists serves thousands of patients each year, offering everything from routine cleanings to complex implant surgery — all under one roof, with state-of-the-art equipment and a warm, welcoming environment.
            </p>
          </AnimatedSection>
        </div>
      </div>
    </section>

    <section className="py-20 bg-secondary">
      <div className="container">
        <SectionHeading label="Our Values" title="What Drives Us" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {values.map((v, i) => (
            <AnimatedSection key={v.title} delay={i * 0.1}>
              <div className="bg-card rounded-xl p-6 text-center shadow-card border">
                <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center mx-auto mb-4">
                  <v.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-display font-semibold mb-2">{v.title}</h3>
                <p className="text-sm text-muted-foreground">{v.desc}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>

    <section className="py-20">
      <div className="container">
        <SectionHeading label="Our Team" title="Meet the Experts Behind Your Smile" />
        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {[
            { img: doctor1, name: "Dr. Ahmed Hassan", role: "Lead Dentist & Founder", bio: "15+ years of experience in general and cosmetic dentistry. Graduated from Istanbul University." },
            { img: doctor2, name: "Dr. Halima Omar", role: "Cosmetic Dentist", bio: "Specialist in smile makeovers, veneers, and aesthetic procedures. Trained in Cairo." },
            { img: doctor3, name: "Dr. Yusuf Ali", role: "Orthodontist", bio: "Expert in braces and clear aligners. Known for gentle, patient-focused care." },
          ].map((d, i) => (
            <AnimatedSection key={d.name} delay={i * 0.15}>
              <div className="bg-card rounded-xl overflow-hidden shadow-card border">
                <img src={d.img} alt={d.name} className="w-full h-64 object-cover" />
                <div className="p-6">
                  <h3 className="font-display text-lg font-semibold">{d.name}</h3>
                  <p className="text-sm text-primary font-medium mb-2">{d.role}</p>
                  <p className="text-sm text-muted-foreground">{d.bio}</p>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>

    <section className="py-20 bg-hero-gradient text-center">
      <div className="container">
        <AnimatedSection>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground">Join Our Family of Happy Patients</h2>
          <Link to="/contact" className="mt-8 inline-flex bg-accent text-accent-foreground px-10 py-4 rounded-full font-bold hover:opacity-90 transition-opacity shadow-elevated">
            Let's Solve Your Smile ✨
          </Link>
        </AnimatedSection>
      </div>
    </section>
  </>
);

export default About;
