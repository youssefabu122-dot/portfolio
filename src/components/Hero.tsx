import { site } from "../data/site";
import { Icon } from "./Icon";
import { ProjectImage } from "./ProjectImage";

const button =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-lg px-5 font-semibold transition-colors";
const outlined = `${button} border border-line hover:border-accent hover:text-accent`;
const pending = `${button} border border-dashed border-line text-muted`;

export function Hero() {
  return (
    <section id="home" aria-labelledby="home-title" className="overflow-x-clip">
      <div className="shell grid items-center gap-14 pt-14 pb-20 md:pt-20 lg:min-h-[min(46rem,calc(100dvh-4rem))] lg:grid-cols-12 lg:gap-8 lg:py-12">
        <div className="lg:col-span-6">
          <h1
            id="home-title"
            className="text-[clamp(3.25rem,1.6rem+5.2vw,6.25rem)] leading-[0.95] font-extrabold tracking-[-0.045em]"
          >
            {site.name}
          </h1>
          <p className="mt-6 text-lg font-semibold text-accent">{site.role}</p>
          <p className="mt-4 max-w-xl text-2xl leading-snug font-semibold tracking-tight text-balance md:text-[1.75rem]">
            {site.headline}
          </p>
          <p className="mt-4 max-w-lg text-muted">{site.intro}</p>
          <p className="mt-4 max-w-lg font-medium">{site.availability}</p>

          <div className="mt-8 flex flex-col gap-3 xs:flex-row xs:flex-wrap">
            <a href="#projects" className={`${button} bg-primary-deep hover:bg-[#4338ca]`}>
              View My Projects
            </a>
            <a href="#contact" className={outlined}>
              Contact Me
            </a>
            {site.cv ? (
              <a href={`${import.meta.env.BASE_URL}${site.cv}`} download className={outlined}>
                <Icon name="download" />
                Download CV
              </a>
            ) : (
              <span className={pending}>CV coming soon</span>
            )}
          </div>

          <ul className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-[0.9375rem] font-medium">
            <ProfileLink icon="github" label="GitHub" href={site.links.github} />
            <ProfileLink icon="linkedin" label="LinkedIn" href={site.links.linkedin} />
          </ul>
        </div>

        {/* On large screens the indigo panel and the screenshot run off the right edge. */}
        <div className="relative lg:col-span-6 lg:ml-6">
          <div
            aria-hidden="true"
            className="absolute -inset-y-8 left-1/4 w-screen rounded-l-3xl bg-primary lg:-inset-y-14 lg:left-[22%]"
          />
          <div className="hero-screen relative lg:w-[135%]">
            <ProjectImage
              image="freshcart"
              alt="FreshCart, an online shop built with Next.js, showing its home page"
              sizes="(min-width: 1024px) 50rem, 92vw"
              priority
              className="block w-full rounded-xl shadow-2xl shadow-canvas/60"
            />
          </div>
          <div className="hero-screen hero-screen-late absolute -bottom-6 left-4 w-[24%] min-w-22 lg:-bottom-10 lg:-left-6 lg:w-[30%]">
            <ProjectImage
              image="quizmaster-mobile"
              alt="QuizMaster on a phone, showing a quiz question with a countdown"
              sizes="(min-width: 1024px) 12rem, 24vw"
              width={390}
              height={780}
              priority
              className="block w-full rounded-xl border-4 border-canvas shadow-2xl shadow-canvas/60 lg:rounded-2xl lg:border-[6px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

interface ProfileLinkProps {
  icon: "github" | "linkedin";
  label: string;
  href: string | null;
}

function ProfileLink({ icon, label, href }: ProfileLinkProps) {
  return (
    <li>
      {href ? (
        <a
          href={href}
          target="_blank"
          rel="noreferrer"
          className="flex min-h-11 items-center gap-2 transition-colors hover:text-accent"
        >
          <Icon name={icon} />
          {label}
        </a>
      ) : (
        <span className="flex min-h-11 items-center gap-2 text-muted">
          <Icon name={icon} />
          {label} coming soon
        </span>
      )}
    </li>
  );
}
