import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import useDocumentMeta from "@/hooks/useDocumentMeta";
import useScrollOnNavigate from "@/hooks/useScrollOnNavigate";

export default function Layout({ meta = null, children }) {
  useDocumentMeta(meta);
  useScrollOnNavigate();

  return (
    <>
      <a
        href="#main"
        className="sr-only z-50 rounded-md bg-ink px-4 py-3 font-semibold text-bg focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1}>
        {children}
      </main>
      <Footer />
    </>
  );
}
