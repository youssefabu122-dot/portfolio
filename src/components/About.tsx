import { site } from "../data/site";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

export function About() {
  return (
    <Section id="about" title="About me" aside={<Portrait />}>
      <Reveal className="max-w-2xl space-y-6 text-lg text-muted">
        <p className="text-2xl leading-snug font-semibold tracking-tight text-ink md:text-[1.75rem]">
          I started working at 17, in international FinTech and payment service provider companies,
          while continuing my education.
        </p>
        <p>
          My work has covered POS support, operations and merchant onboarding. It has taught me how
          professional teams operate, and what it means when a business depends on software working
          properly.
        </p>
        <p>
          The industry is payments, but my main interest has always been programming. I now study
          Computer Science at Constructor University in Germany, where my first year gave me a solid
          foundation in algorithms, data structures and problem-solving. Before that, I was awarded
          the UAE Golden Visa for my academic performance in high school.
        </p>
        <p>
          To put that foundation into practice, I completed an intensive six-month front-end course
          built around assignments and hands-on projects. The work on this page comes from that
          training. My next goal is to become a Full-Stack AI Engineer, building intelligent
          applications and integrating AI agents to solve real-world business problems.
        </p>
      </Reveal>
    </Section>
  );
}

/** Portrait on an offset indigo panel, echoing the hero. */
function Portrait() {
  const path = `${import.meta.env.BASE_URL}profile/youssef-abubakr`;

  return (
    <div className="relative mt-8 mr-5 mb-5 max-w-64 lg:mt-10 lg:max-w-72">
      <div aria-hidden="true" className="absolute inset-0 translate-5 rounded-2xl bg-primary" />
      <img
        srcSet={`${path}-480.webp 480w, ${path}-960.webp 960w`}
        sizes="(min-width: 1024px) 18rem, 16rem"
        src={`${path}-960.webp`}
        alt={`Portrait of ${site.name}`}
        width={960}
        height={1200}
        loading="lazy"
        decoding="async"
        className="relative block h-auto w-full rounded-2xl"
      />
    </div>
  );
}
