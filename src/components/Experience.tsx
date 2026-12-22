import { education, roles, transferableSkills } from "../data/experience";
import { BulletList } from "./BulletList";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

export function Experience() {
  return (
    <>
      <Section
        id="experience"
        title="Professional experience"
        intro="Since the age of 17, in international FinTech companies and payment service providers."
      >
        <div className="space-y-4">
          {roles.map((role) => (
            <Reveal key={role.company}>
              <article className="rounded-2xl bg-surface p-6 sm:p-8">
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                  <h3 className="text-2xl font-bold tracking-[-0.02em]">{role.title}</h3>
                  {role.period && <p className="text-[0.9375rem] text-muted">{role.period}</p>}
                </div>
                <p className="mt-1 font-semibold text-accent">{role.company}</p>
                <p className="text-[0.9375rem] text-muted">{role.context}</p>
                <BulletList items={role.work} />
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-8">
          <h3 className="text-xl font-bold tracking-tight">What carries over to development</h3>
          <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-muted">
            {transferableSkills.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        </Reveal>
      </Section>

      <Section id="education" title="Education and achievements">
        <ul>
          {education.map((item) => (
            <li key={item.title} className="border-t border-line last:border-b">
              <Reveal className="grid gap-2 py-7 md:grid-cols-2 md:gap-8">
                <div>
                  <h3 className="text-xl font-bold tracking-tight">{item.title}</h3>
                  <p className="mt-1 font-medium text-accent">{item.detail}</p>
                </div>
                <p className="text-muted">{item.note}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
