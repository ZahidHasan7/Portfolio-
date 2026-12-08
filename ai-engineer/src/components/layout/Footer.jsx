import ExternalLink from "@/components/ui/ExternalLink";
import { CONTACT_EMAIL, DRAWING_REVISION, LAST_UPDATED, RESUME_FILENAME, RESUME_PATH, SOCIAL_LINKS } from "@/constants/site";
import { profile } from "@/content/profile";

/** Who this is, how to reach them, and when the page was last revised. */
export default function Footer() {
  return (
    <footer className="border-t border-ink bg-bg/90">
      <div className="container-page grid gap-6 py-8 text-sm sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end">
        <div>
          <p className="font-display text-lg font-semibold">{profile.name}</p>
          <p className="mt-1 text-muted">
            {profile.role}. Last updated {LAST_UPDATED} ({DRAWING_REVISION.toLowerCase()}).
          </p>
        </div>
        <ul className="flex flex-wrap gap-x-5 gap-y-2">
          <li>
            <a className="link" href={`mailto:${CONTACT_EMAIL}`}>
              Email
            </a>
          </li>
          {SOCIAL_LINKS.map((link) => (
            <li key={link.href}>
              <ExternalLink href={link.href}>{link.label}</ExternalLink>
            </li>
          ))}
          <li>
            <a className="link" href={RESUME_PATH} download={RESUME_FILENAME}>
              CV (PDF)
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
