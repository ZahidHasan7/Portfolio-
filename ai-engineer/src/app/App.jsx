import { Route, Routes, useLocation, useParams } from "react-router";
import Layout from "@/components/layout/Layout";
import { getRouteMeta } from "@/content/meta";
import { getProjectBySlug } from "@/content/projects";
import CaseStudyPage from "@/features/case-study/CaseStudyPage";
import HomePage from "@/features/home/HomePage";
import NotFoundPage from "@/features/not-found/NotFoundPage";

function CaseStudyRoute() {
  const { slug = "" } = useParams();
  const project = getProjectBySlug(slug);
  return project ? <CaseStudyPage project={project} /> : <NotFoundPage />;
}

export default function App() {
  const { pathname } = useLocation();

  return (
    <Layout meta={getRouteMeta(pathname)}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/work/:slug" element={<CaseStudyRoute />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Layout>
  );
}
