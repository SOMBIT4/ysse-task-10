import Container from "./Container";

const tones = {
  white: "bg-white",
  tint: "bg-gradient-to-b from-white to-brand-50",
  surface: "bg-surface",
};

// Vertical rhythm for page sections: consistent padding that grows with the screen.
function Section({ tone = "white", className = "", containerClassName = "", id, children }) {
  return (
    <section id={id} className={`py-16 sm:py-20 lg:py-24 ${tones[tone]} ${className}`}>
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}

export default Section;
