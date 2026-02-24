import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import AnimatedSection from "@/components/AnimatedSection";

const faqs = [
  { q: "What are your working hours?", a: "We are open Saturday through Thursday, 8:00 AM to 8:00 PM. We are closed on Fridays." },
  { q: "Do I need an appointment or can I walk in?", a: "We welcome both appointments and walk-ins. However, scheduling an appointment ensures minimal wait time and guarantees availability with your preferred doctor." },
  { q: "What payment methods do you accept?", a: "We accept cash, mobile money (EVC Plus, Zaad), and bank transfers. We also offer flexible payment plans for major procedures." },
  { q: "Is teeth whitening safe?", a: "Yes! Professional teeth whitening at Som-Smile is completely safe. Our dentists use carefully formulated products that protect your enamel while effectively removing stains." },
  { q: "How long do dental implants last?", a: "With proper care, dental implants can last a lifetime. They are made from titanium, which integrates with your jawbone to create a permanent foundation for your replacement teeth." },
  { q: "Do you treat children?", a: "Absolutely! We love treating patients of all ages. We have a child-friendly environment and our team is experienced in pediatric dentistry." },
  { q: "What should I do in a dental emergency?", a: "Call us immediately at +252 617225525. We offer emergency dental services and will do our best to see you the same day for urgent issues like severe pain, knocked-out teeth, or broken restorations." },
  { q: "How often should I visit the dentist?", a: "We recommend visiting every 6 months for a routine check-up and professional cleaning. Patients with specific conditions may need more frequent visits." },
  { q: "Do you offer payment plans for expensive procedures?", a: "Yes, we understand dental care can be a significant investment. We offer flexible payment plans for procedures like implants, orthodontics, and cosmetic treatments." },
  { q: "Is orthodontic treatment suitable for adults?", a: "Definitely! There's no age limit for orthodontic treatment. Many of our adult patients achieve excellent results with braces or clear aligners." },
];

const FaqItem = ({ q, a, open, toggle }: { q: string; a: string; open: boolean; toggle: () => void }) => (
  <div className="border rounded-xl overflow-hidden">
    <button onClick={toggle} className="w-full flex items-center justify-between p-5 text-left hover:bg-secondary/50 transition-colors">
      <span className="font-semibold pr-4">{q}</span>
      <ChevronDown className={`w-5 h-5 text-muted-foreground shrink-0 transition-transform ${open ? "rotate-180" : ""}`} />
    </button>
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <div className="px-5 pb-5 text-muted-foreground text-sm leading-relaxed">{a}</div>
        </motion.div>
      )}
    </AnimatePresence>
  </div>
);

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <>
      <section className="bg-hero-gradient py-20 md:py-28">
        <div className="container text-center">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground">Frequently Asked <span className="text-gradient-gold">Questions</span></h1>
          <p className="mt-4 text-primary-foreground/80 max-w-xl mx-auto">Everything you need to know about our dental services.</p>
        </div>
      </section>

      <section className="py-20">
        <div className="container max-w-3xl">
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <AnimatedSection key={i} delay={i * 0.05}>
                <FaqItem q={faq.q} a={faq.a} open={openIndex === i} toggle={() => setOpenIndex(openIndex === i ? null : i)} />
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-hero-gradient text-center">
        <div className="container">
          <AnimatedSection>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground">Still Have Questions?</h2>
            <p className="mt-4 text-primary-foreground/80">Contact us directly — we're happy to help!</p>
            <Link to="/contact" className="mt-8 inline-flex bg-accent text-accent-foreground px-10 py-4 rounded-full font-bold hover:opacity-90 transition-opacity shadow-elevated">
              Contact Us
            </Link>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
};

export default FAQ;
