import { Link } from "react-router-dom";
import { Calendar, ArrowRight } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";
import SectionHeading from "@/components/SectionHeading";

const posts = [
  { title: "5 Tips for Maintaining Healthy Teeth", excerpt: "Simple daily habits that can prevent costly dental procedures. From brushing techniques to diet choices, here's what every patient should know.", date: "Feb 10, 2026", slug: "healthy-teeth-tips", category: "Oral Health" },
  { title: "What to Expect During a Dental Implant Procedure", excerpt: "A step-by-step guide to the dental implant process, from consultation to recovery. Everything you need to know before your appointment.", date: "Feb 5, 2026", slug: "dental-implant-guide", category: "Dental Implants" },
  { title: "Why Professional Teeth Whitening Beats At-Home Kits", excerpt: "Discover the key differences between professional whitening and store-bought products, and why professional treatment delivers better results.", date: "Jan 28, 2026", slug: "professional-whitening", category: "Cosmetic" },
  { title: "The Connection Between Oral Health and Overall Wellness", excerpt: "Research shows your dental health impacts your heart, brain, and immune system. Learn how taking care of your teeth protects your whole body.", date: "Jan 20, 2026", slug: "oral-health-wellness", category: "Education" },
  { title: "When Should Your Child First Visit the Dentist?", excerpt: "Pediatric dental experts recommend early visits. Here's when to start and how to make your child's first dental appointment stress-free.", date: "Jan 15, 2026", slug: "child-first-visit", category: "Pediatric" },
  { title: "Clear Aligners vs Traditional Braces: Which Is Right for You?", excerpt: "Compare the pros, cons, cost, and timeline of clear aligners and traditional braces to make an informed decision about your orthodontic treatment.", date: "Jan 8, 2026", slug: "aligners-vs-braces", category: "Orthodontics" },
];

const Blog = () => (
  <>
    <section className="bg-hero-gradient py-20 md:py-28">
      <div className="container text-center">
        <h1 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground">Our <span className="text-gradient-gold">Blog</span></h1>
        <p className="mt-4 text-primary-foreground/80 max-w-xl mx-auto">Expert dental advice, tips, and insights from our team.</p>
      </div>
    </section>

    <section className="py-20">
      <div className="container max-w-5xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {posts.map((p, i) => (
            <AnimatedSection key={p.slug} delay={i * 0.08}>
              <div className="bg-card rounded-xl overflow-hidden shadow-card border h-full flex flex-col">
                <div className="p-8 flex-1">
                  <span className="text-xs bg-secondary text-secondary-foreground px-2.5 py-1 rounded-full font-medium">{p.category}</span>
                  <h3 className="font-display text-xl font-semibold mt-3 mb-2">{p.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{p.excerpt}</p>
                </div>
                <div className="px-8 pb-6 flex items-center justify-between">
                  <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Calendar className="w-3.5 h-3.5" /> {p.date}
                  </span>
                  <span className="text-sm font-medium text-primary flex items-center gap-1">
                    Read More <ArrowRight className="w-3.5 h-3.5" />
                  </span>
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
          <h2 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground">Ready to Start Your Smile Journey?</h2>
          <Link to="/contact" className="mt-8 inline-flex bg-accent text-accent-foreground px-10 py-4 rounded-full font-bold hover:opacity-90 transition-opacity shadow-elevated">
            Let's Solve Your Smile ✨
          </Link>
        </AnimatedSection>
      </div>
    </section>
  </>
);

export default Blog;
