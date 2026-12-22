import { skillGroups } from "../data/skills";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

export function Skills() {
  return (
    <Section
      id="skills"
      title="Technical skills"
      intro="Each skill is listed with the place I used or studied it."
    >
      <div className="space-y-12">
        {skillGroups.map((group) => (
          <Reveal key={group.title}>
            <h3 className="border-b border-line pb-3 text-xl font-bold tracking-tight">
              {group.title}
            </h3>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-5 md:grid-cols-3 md:gap-x-8">
              {group.skills.map((skill) => (
                <li key={skill.name}>
                  <p className="font-semibold">{skill.name}</p>
                  <p className="text-sm text-muted">{skill.evidence}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
