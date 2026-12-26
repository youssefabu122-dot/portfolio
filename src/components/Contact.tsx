import { site } from "../data/site";
import { Icon, type IconName } from "./Icon";
import { Reveal } from "./Reveal";
import { SectionTitle } from "./Section";

const { email, linkedin, github, freelance } = site.links;

interface Channel {
  label: string;
  icon: IconName;
  href: string | null;
  text: string;
}

const channels: Channel[] = [
  { label: "Email", icon: "mail", href: email && `mailto:${email}`, text: email ?? "" },
  { label: "LinkedIn", icon: "linkedin", href: linkedin, text: "View my profile" },
  { label: "GitHub", icon: "github", href: github, text: "See my code" },
];

if (freelance) {
  channels.push({ label: "Freelance", icon: "briefcase", href: freelance, text: "Hire me" });
}

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="mt-12 bg-primary-deep">
      <div className="shell grid gap-10 py-20 md:py-28 lg:grid-cols-12 lg:gap-8">
        <Reveal className="lg:col-span-6">
          <SectionTitle id="contact-title">Let’s work together</SectionTitle>
          <p className="mt-5 max-w-md text-lg">
            I’m interested in Software Engineer and Frontend Engineer roles, and freelance projects. If
            you have something in mind, I’d be glad to hear about it.
          </p>
        </Reveal>

        <Reveal className="lg:col-span-6">
          <ul className="space-y-3">
            {channels.map((channel) => (
              <li key={channel.label}>
                <ChannelRow {...channel} />
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

function ChannelRow({ label, icon, href, text }: Channel) {
  const row = "flex min-h-18 items-center gap-4 rounded-xl bg-canvas px-5 py-3 sm:px-6";

  if (!href) {
    return (
      <div className={row}>
        <Icon name={icon} className="size-6 text-muted" />
        <span className="font-semibold">{label}</span>
        <span className="ml-auto text-muted">Coming soon</span>
      </div>
    );
  }

  return (
    <a
      href={href}
      {...(href.startsWith("http") && { target: "_blank", rel: "noreferrer" })}
      className={`${row} group transition-colors hover:bg-surface focus-visible:outline-ink`}
    >
      <Icon name={icon} className="size-6 text-accent" />
      <span className="font-semibold">{label}</span>
      <span className="ml-auto min-w-0 text-right [overflow-wrap:anywhere] text-muted group-hover:text-ink">
        {text}
      </span>
      <Icon
        name="external"
        className="size-5 text-accent transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
      />
    </a>
  );
}
