import { lazy, Suspense } from "react";
import ErrorBoundary from "./components/ErrorBoundary.jsx";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Footer from "./components/Footer.jsx";

// Sections below the fold are split into separate chunks and loaded on demand.
const Projects = lazy(() => import("./components/Projects.jsx"));
const Skills = lazy(() => import("./components/Skills.jsx"));
const Resume = lazy(() => import("./components/Resume.jsx"));
const Contact = lazy(() => import("./components/Contact.jsx"));

// Wraps a lazy section so a failed chunk download shows a message, not a blank page.
function Deferred({ label, children }) {
  return (
    <ErrorBoundary label={label}>
      <Suspense
        fallback={
          <div className="section-loading container" role="status">
            Loading {label.toLowerCase()}...
          </div>
        }
      >
        {children}
      </Suspense>
    </ErrorBoundary>
  );
}

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Deferred label="Projects">
          <Projects />
        </Deferred>
        <Deferred label="Skills">
          <Skills />
        </Deferred>
        <Deferred label="Resume">
          <Resume />
        </Deferred>
        <Deferred label="Contact">
          <Contact />
        </Deferred>
      </main>
      <Footer />
    </>
  );
}
