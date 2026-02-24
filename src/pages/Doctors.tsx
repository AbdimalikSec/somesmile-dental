import { Link } from "react-router-dom";
import doctor1 from "@/assets/doctor-real.png";
import doctor2 from "@/assets/doctor-2.jpg";
import doctor3 from "@/assets/doctor-3.jpg";
import AnimatedSection from "@/components/AnimatedSection";
import SectionHeading from "@/components/SectionHeading";

const doctors = [
  { img: doctor1, name: "Dr. Ahmed Hassan", role: "Lead Dentist & Founder", specialties: "General & Cosmetic Dentistry", education: "Istanbul University, Faculty of Dentistry", experience: "15+ years", bio: "Dr. Ahmed founded Som-Smile with a vision to bring world-class dental care to Somalia. He specializes in cosmetic procedures and complex restorations." },
  { img: doctor2, name: "Dr. Halima Omar", role: "Cosmetic Dentist", specialties: "Veneers, Smile Design, Aesthetics", education: "Cairo University, Faculty of Dentistry", experience: "10+ years", bio: "Dr. Halima is passionate about smile transformations. She combines artistic vision with clinical precision to create stunning natural results." },
  { img: doctor3, name: "Dr. Yusuf Ali", role: "Orthodontist", specialties: "Braces, Clear Aligners, Bite Correction", education: "Ankara University, Faculty of Dentistry", experience: "12+ years", bio: "Dr. Yusuf is an expert in orthodontic treatment for all ages. He is known for his gentle approach and attention to detail." },
];

const Doctors = () => (
  <>
    <section className="bg-hero-gradient py-20 md:py-28">
      <div className="container text-center">
        <h1 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground">Our <span className="text-gradient-gold">Doctors</span></h1>
        <p className="mt-4 text-primary-foreground/80 max-w-xl mx-auto">Meet the skilled professionals behind every beautiful smile.</p>
      </div>
    </section>

    <section className="py-20">
      <div className="container max-w-5xl">
        <div className="space-y-12">
          {doctors.map((d, i) => (
            <AnimatedSection key={d.name} delay={i * 0.1}>
              <div className={`flex flex-col md:flex-row gap-8 items-center ${i % 2 === 1 ? "md:flex-row-reverse" : ""}`}>
                <img src={d.img} alt={d.name} className="w-full md:w-72 h-80 object-cover rounded-2xl shadow-elevated shrink-0" />
                <div>
                  <h2 className="font-display text-2xl font-bold">{d.name}</h2>
                  <p className="text-primary font-semibold text-sm mb-3">{d.role}</p>
                  <p className="text-muted-foreground leading-relaxed mb-4">{d.bio}</p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
                    <div className="bg-secondary rounded-lg p-3"><span className="font-semibold block text-foreground">Specialties</span><span className="text-muted-foreground">{d.specialties}</span></div>
                    <div className="bg-secondary rounded-lg p-3"><span className="font-semibold block text-foreground">Education</span><span className="text-muted-foreground">{d.education}</span></div>
                    <div className="bg-secondary rounded-lg p-3"><span className="font-semibold block text-foreground">Experience</span><span className="text-muted-foreground">{d.experience}</span></div>
                  </div>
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
          <h2 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground">Book With One of Our Experts</h2>
          <Link to="/contact" className="mt-8 inline-flex bg-accent text-accent-foreground px-10 py-4 rounded-full font-bold hover:opacity-90 transition-opacity shadow-elevated">
            Let's Solve Your Smile ✨
          </Link>
        </AnimatedSection>
      </div>
    </section>
  </>
);

export default Doctors;
