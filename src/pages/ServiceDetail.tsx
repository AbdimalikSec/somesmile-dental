import { useParams, Link } from "react-router-dom";
import { CheckCircle, ArrowLeft } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";

const serviceData: Record<string, { title: string; description: string; benefits: string[]; details: string }> = {
  "general-dentistry": {
    title: "General Dentistry",
    description: "Our general dentistry services form the foundation of good oral health. We provide comprehensive care to prevent, diagnose, and treat a wide range of dental conditions.",
    benefits: ["Comprehensive dental exams", "Professional cleanings & scaling", "Dental fillings & restorations", "Root canal treatment", "Tooth extractions", "Gum disease treatment", "Oral cancer screening", "Preventive care & education"],
    details: "At Som-Smile, our general dentistry team uses the latest diagnostic tools including digital X-rays and intraoral cameras to catch problems early. We recommend visits every 6 months to maintain optimal oral health. Whether you need a simple filling or complex root canal therapy, our gentle approach ensures your comfort throughout every procedure."
  },
  "cosmetic-dentistry": {
    title: "Cosmetic Dentistry",
    description: "Transform your smile with our advanced cosmetic dentistry services. We combine artistry with dental science to create beautiful, natural-looking results.",
    benefits: ["Porcelain veneers", "Dental bonding", "Complete smile makeovers", "Tooth reshaping & contouring", "Gum contouring", "Tooth-colored fillings", "Inlays & onlays", "Full mouth reconstruction"],
    details: "Our cosmetic dentists are artists who understand facial aesthetics. Using digital smile design technology, we can show you your new smile before treatment begins. Every veneer and restoration is custom-crafted to complement your unique features, ensuring results that look naturally beautiful."
  },
  "dental-implants": {
    title: "Dental Implants",
    description: "Replace missing teeth with dental implants — the gold standard in tooth replacement. Our implants look, feel, and function just like natural teeth.",
    benefits: ["Single tooth implants", "Multiple tooth implants", "All-on-4 full arch restoration", "Implant-supported dentures", "Bone grafting", "Sinus lift procedures", "Mini implants", "Same-day implant placement"],
    details: "Dental implants are titanium posts surgically placed in your jawbone, providing a permanent foundation for replacement teeth. With a 98% success rate, implants are the most reliable long-term solution for missing teeth. Our specialists use 3D CT scanning and guided surgery for precise, minimally invasive placement."
  },
  "orthodontics": {
    title: "Orthodontics",
    description: "Achieve perfectly straight teeth and a properly aligned bite with our orthodontic treatments. We offer solutions for patients of all ages.",
    benefits: ["Traditional metal braces", "Ceramic (clear) braces", "Clear aligners", "Retainers", "Early orthodontic intervention", "Adult orthodontics", "Bite correction", "Space maintainers"],
    details: "Straight teeth aren't just about aesthetics — proper alignment improves oral health, speech, and chewing function. Our orthodontist creates personalized treatment plans using digital scanning and 3D modeling. Whether you prefer discreet clear aligners or traditional braces, we'll help you achieve the perfect smile."
  },
  "teeth-whitening": {
    title: "Teeth Whitening",
    description: "Brighten your smile with professional teeth whitening. Our treatments are safe, effective, and deliver dramatic results in just one visit.",
    benefits: ["In-office power whitening", "Take-home whitening kits", "Laser whitening", "Sensitivity-free formulas", "Long-lasting results", "Custom whitening trays", "Touch-up treatments", "Stain prevention guidance"],
    details: "Professional whitening is far more effective than over-the-counter products. Our in-office treatment can whiten teeth up to 8 shades in just one hour. We also offer custom take-home kits for gradual whitening at your convenience. Our formulas are designed to minimize sensitivity while maximizing brightness."
  },
};

const ServiceDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const service = serviceData[slug || ""];

  if (!service) {
    return (
      <div className="container py-20 text-center">
        <h1 className="font-display text-3xl font-bold mb-4">Service Not Found</h1>
        <Link to="/services" className="text-primary font-semibold">← Back to Services</Link>
      </div>
    );
  }

  return (
    <>
      <section className="bg-hero-gradient py-20 md:py-28">
        <div className="container">
          <Link to="/services" className="inline-flex items-center gap-2 text-primary-foreground/70 hover:text-primary-foreground mb-6 text-sm">
            <ArrowLeft className="w-4 h-4" /> All Services
          </Link>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground">{service.title}</h1>
          <p className="mt-4 text-primary-foreground/80 max-w-2xl">{service.description}</p>
        </div>
      </section>

      <section className="py-20">
        <div className="container max-w-4xl">
          <div className="grid md:grid-cols-2 gap-12">
            <AnimatedSection>
              <h2 className="font-display text-2xl font-bold mb-6">What We Offer</h2>
              <ul className="space-y-3">
                {service.benefits.map((b) => (
                  <li key={b} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">{b}</span>
                  </li>
                ))}
              </ul>
            </AnimatedSection>
            <AnimatedSection delay={0.2}>
              <h2 className="font-display text-2xl font-bold mb-6">Why Choose Us</h2>
              <p className="text-muted-foreground leading-relaxed">{service.details}</p>
              <Link
                to="/contact"
                className="mt-8 inline-flex bg-accent text-accent-foreground px-8 py-3 rounded-full font-bold hover:opacity-90 transition-opacity"
              >
                Book an Appointment
              </Link>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </>
  );
};

export default ServiceDetail;
