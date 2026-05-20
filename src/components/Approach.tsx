import { TiltCard } from "./ui/TiltCard";

const steps = [
  {
    step: "01",
    title: "Understand the work",
    text: "Learn how each team works today — the steps they follow, the tools they use, and what slows them down.",
  },
  {
    step: "02",
    title: "Simplify the process",
    text: "Cut repetitive manual work by connecting existing systems and making the workflow easier to follow end to end.",
  },
  {
    step: "03",
    title: "Deliver something practical",
    text: "Build solutions that are easy to use, roll them out with clear documentation, and adjust based on feedback from the team.",
  },
];

export function Approach() {
  return (
    <section id="approach" className="approach">
      <div className="approach__inner">
        <h2>How I deliver — in three phases</h2>
        <p className="approach__lead">
          A simple path from understanding the problem to putting a working solution in place.
        </p>
        <div className="approach__grid">
          {steps.map((item) => (
            <TiltCard key={item.step} className="approach__card">
              <p className="approach__step">{item.step}</p>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
