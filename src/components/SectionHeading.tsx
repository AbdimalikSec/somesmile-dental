import AnimatedSection from "./AnimatedSection";

interface Props {
  label?: string;
  title: string;
  description?: string;
  center?: boolean;
}

const SectionHeading = ({ label, title, description, center = true }: Props) => (
  <AnimatedSection className={`mb-12 ${center ? "text-center" : ""}`}>
    {label && <span className="text-sm font-semibold tracking-widest uppercase text-accent">{label}</span>}
    <h2 className="font-display text-3xl md:text-4xl font-bold mt-2 text-foreground">{title}</h2>
    {description && <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">{description}</p>}
  </AnimatedSection>
);

export default SectionHeading;
