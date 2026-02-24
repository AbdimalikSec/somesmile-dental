import { Link } from "react-router-dom";
import { Star } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";
import SectionHeading from "@/components/SectionHeading";

const reviews = [
  { name: "Amina Hassan", text: "Som-Smile completely transformed my smile with veneers. The team is incredibly professional and caring. Dr. Ahmed explained every step of the process. I couldn't be happier with the results!", rating: 5, treatment: "Cosmetic Dentistry" },
  { name: "Mohamed Ali", text: "Best dental clinic in Mogadishu! I had a root canal here and it was completely painless. The clinic is modern, clean, and the staff are so friendly.", rating: 5, treatment: "General Dentistry" },
  { name: "Fadumo Yusuf", text: "I was nervous about my implant procedure but Dr. Ahmed made me feel so comfortable. The implant looks and feels exactly like a real tooth. Amazing results!", rating: 5, treatment: "Dental Implants" },
  { name: "Abdi Karim", text: "My daughter had braces done here by Dr. Yusuf. Her teeth look perfect now. The whole process was smooth and the team was great with kids.", rating: 5, treatment: "Orthodontics" },
  { name: "Sahra Osman", text: "Had teeth whitening done and the difference is incredible! My teeth went from yellow to bright white in just one session. Highly recommend!", rating: 5, treatment: "Teeth Whitening" },
  { name: "Ibrahim Nur", text: "The entire family goes to Som-Smile for checkups. They are thorough, gentle, and always on time. We trust them completely with our dental health.", rating: 5, treatment: "General Dentistry" },
];

const Testimonials = () => (
  <>
    <section className="bg-hero-gradient py-20 md:py-28">
      <div className="container text-center">
        <h1 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground">Patient <span className="text-gradient-gold">Reviews</span></h1>
        <p className="mt-4 text-primary-foreground/80 max-w-xl mx-auto">Real stories from real patients. Your smile journey starts here.</p>
      </div>
    </section>

    <section className="py-20">
      <div className="container max-w-5xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {reviews.map((r, i) => (
            <AnimatedSection key={r.name} delay={i * 0.08}>
              <div className="bg-card rounded-xl p-8 shadow-card border h-full">
                <div className="flex gap-1 mb-3">
                  {Array.from({ length: r.rating }).map((_, j) => (
                    <Star key={j} className="w-4 h-4 fill-accent text-accent" />
                  ))}
                </div>
                <span className="text-xs bg-secondary text-secondary-foreground px-2 py-1 rounded-full font-medium">{r.treatment}</span>
                <p className="mt-4 text-muted-foreground leading-relaxed">"{r.text}"</p>
                <p className="mt-4 font-semibold text-sm">{r.name}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>

    <section className="py-20 bg-hero-gradient text-center">
      <div className="container">
        <AnimatedSection>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground">Become Our Next Success Story</h2>
          <Link to="/contact" className="mt-8 inline-flex bg-accent text-accent-foreground px-10 py-4 rounded-full font-bold hover:opacity-90 transition-opacity shadow-elevated">
            Let's Solve Your Smile ✨
          </Link>
        </AnimatedSection>
      </div>
    </section>
  </>
);

export default Testimonials;
