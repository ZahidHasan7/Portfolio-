import { LinkButton } from "@/components/ui/Button";

export default function NotFoundPage() {
  return (
    <section aria-labelledby="not-found-heading" className="container-page py-24 sm:py-32">
      <p className="label">Error 404</p>
      <h1 id="not-found-heading" className="mt-4 text-3xl font-semibold sm:text-4xl">
        This page doesn't exist.
      </h1>
      <p className="mt-4 max-w-prose text-muted">The link may be out of date. My projects and contact details are on the home page.</p>
      <LinkButton to="/" className="mt-8">
        Back to the home page
      </LinkButton>
    </section>
  );
}
