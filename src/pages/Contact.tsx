import { useState } from "react";
import { Phone, Mail, MapPin, Clock, Send } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";
import { toast } from "sonner";

const Contact = () => {
  const [form, setForm] = useState({ name: "", phone: "", email: "", service: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Thank you! We'll contact you shortly to confirm your appointment.");
    setForm({ name: "", phone: "", email: "", service: "", message: "" });
  };

  return (
    <>
      <section className="bg-hero-gradient py-20 md:py-28">
        <div className="container text-center">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground">Contact <span className="text-gradient-gold">Us</span></h1>
          <p className="mt-4 text-primary-foreground/80 max-w-xl mx-auto">Ready to transform your smile? Get in touch with us today.</p>
        </div>
      </section>

      <section className="py-20">
        <div className="container max-w-5xl">
          <div className="grid md:grid-cols-5 gap-12">
            <AnimatedSection className="md:col-span-3">
              <h2 className="font-display text-2xl font-bold mb-6">Book an Appointment</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    required
                    placeholder="Full Name *"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg border bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
                  />
                  <input
                    required
                    placeholder="Phone Number *"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg border bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
                  />
                </div>
                <input
                  type="email"
                  placeholder="Email (optional)"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
                />
                <select
                  value={form.service}
                  onChange={(e) => setForm({ ...form, service: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
                >
                  <option value="">Select a Service</option>
                  <option>General Dentistry</option>
                  <option>Cosmetic Dentistry</option>
                  <option>Dental Implants</option>
                  <option>Orthodontics</option>
                  <option>Teeth Whitening</option>
                  <option>Other</option>
                </select>
                <textarea
                  placeholder="Tell us about your dental concern..."
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 resize-none"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 bg-accent text-accent-foreground px-8 py-3 rounded-full font-bold hover:opacity-90 transition-opacity"
                >
                  <Send className="w-4 h-4" /> Send Message
                </button>
              </form>
            </AnimatedSection>

            <AnimatedSection delay={0.2} className="md:col-span-2">
              <h2 className="font-display text-2xl font-bold mb-6">Get In Touch</h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-sm">Phone</p>
                    <a href="tel:+252617225525" className="text-muted-foreground text-sm hover:text-primary transition-colors">+252 617225525</a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-sm">Email</p>
                    <a href="mailto:info@somsmile.so" className="text-muted-foreground text-sm hover:text-primary transition-colors">info@somsmile.so</a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-sm">Location</p>
                    <p className="text-muted-foreground text-sm">Makka Al-Mukarama Road, Muqdisho</p>
                    <p className="text-muted-foreground text-xs mt-1">Plus Code: 28MC+HM Mogadishu</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-sm">Working Hours</p>
                    <p className="text-muted-foreground text-sm">Saturday – Thursday</p>
                    <p className="text-muted-foreground text-sm">8:00 AM – 8:00 PM</p>
                    <p className="text-muted-foreground text-xs mt-1">Closed on Friday</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 rounded-xl overflow-hidden border">
                <iframe
                  title="Som-Smile Location"
                  src="https://www.google.com/maps?q=28MC%2BHM+Mogadishu&output=embed"
                  className="w-full h-48"
                  loading="lazy"
                />
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
