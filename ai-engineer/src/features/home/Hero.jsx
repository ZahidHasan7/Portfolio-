import { Link } from "react-router";
import { LinkButton } from "@/components/ui/Button";
import ExternalLink from "@/components/ui/ExternalLink";
import Icon from "@/components/ui/Icon";
import TitleBlock from "@/components/ui/TitleBlock";
import { BUTTON_VARIANT } from "@/constants/enums";
import { CONTACT_EMAIL, RESUME_FILENAME, RESUME_PATH, SOCIAL_LINKS } from "@/constants/site";
import { profile } from "@/content/profile";
import SystemsMap from "@/features/systems-map/SystemsMap";
import profilePhoto from "@/assets/people/profile-640.webp";

const PORTRAIT = { src: profilePhoto, width: 640, height: 533, alt: `Portrait of ${profile.name}` };

/** The one drawn sheet on the page: drafting grid, the systems map, and the title block. */
export default function Hero() {
  return (
    <section id="systems" aria-labelledby="hero-heading" className="drafting-grid border-b border-ink">
      <div className="container-page grid gap-10 pb-12 pt-10 sm:pt-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12 lg:pb-16">
        <div className="flex flex-col">
          <h1 id="hero-heading">
            <span className="block font-display text-2xl font-semibold">{profile.name}</span>
            <span className="mt-1 block text-sm text-muted">
              {profile.role}. {profile.location}.
            </span>
            <span className="display mt-8 block text-5xl sm:text-6xl lg:text-5xl xl:text-6xl 2xl:text-7xl">
              {profile.displayHeadline.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </span>
          </h1>

          <div className="mt-6 max-w-prose space-y-3 text-lg text-muted">
            {profile.intro.map((paragraph) => (
              <p key={paragraph.slice(0, 32)}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <LinkButton to="/#work">See the work</LinkButton>
            <LinkButton href={`mailto:${CONTACT_EMAIL}`} variant={BUTTON_VARIANT.SECONDARY}>
              <Icon name="mail" />
              Email me
            </LinkButton>
            <LinkButton href={RESUME_PATH} download={RESUME_FILENAME} variant={BUTTON_VARIANT.GHOST}>
              <Icon name="download" />
              Download CV
            </LinkButton>
          </div>

          <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-1 text-sm">
            {SOCIAL_LINKS.map((link) => (
              <li key={link.href}>
                <ExternalLink href={link.href}>{link.label}</ExternalLink>
              </li>
            ))}
          </ul>

          {/* Explains the citation markers used across the site. */}
          <p className="mt-10 max-w-sm border-l-2 border-signal pl-3 text-sm text-muted lg:mt-auto">
            Numbers in brackets, like <span className="font-mono text-accent">[1]</span>, link to the code or document behind
            each claim.
          </p>
        </div>

        <figure aria-labelledby="systems-map-title" className="sheet-panel registration self-start p-4 sm:p-5">
          <figcaption className="mb-4 border-b border-ink/60 pb-3">
            <span id="systems-map-title" className="font-display text-xl font-semibold">
              How the work fits together
            </span>
            <span className="mt-1 block text-sm text-muted">Choose a project to trace the connections it uses.</span>
          </figcaption>
          <SystemsMap />
          <TitleBlock title="Systems map" portrait={PORTRAIT} className="mt-6 sm:ml-auto sm:max-w-md" />
        </figure>
      </div>

      <div className="container-page pb-6">
        <Link to="/#work" className="link text-sm">
          The four traced projects, in detail
        </Link>
      </div>
    </section>
  );
}
