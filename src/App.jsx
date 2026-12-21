
import { useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import useTheme from "./hooks/useTheme.js";

import BackgroundEffects from "./components/BackgroundEffects.jsx";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Projects from "./components/Projects.jsx";
import Skills from "./components/Skills.jsx";
import Experience from "./components/Experience.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import ResumePreview from "./components/ResumePreview.jsx";

import Blogs from "./pages/Blogs.jsx";
import BlogDetails from "./pages/BlogDetails.jsx";
import NotFound from "./pages/NotFound.jsx";

function Home({ openResume }) {
  return (
    <main id="main-content">
      <Hero onPreviewResume={openResume} />
      <About />
      <Projects />
      <Skills />
      <Experience />
      <Contact />
    </main>
  );
}

export default function App() {
  const { theme, changeTheme } = useTheme();
  const [resumeOpen, setResumeOpen] = useState(false);

  const openResume = () => setResumeOpen(true);
  const closeResume = () => setResumeOpen(false);

  return (
    <BrowserRouter>
      <BackgroundEffects />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-onaccent"
      >
        Skip to content
      </a>

      <Navbar
        theme={theme}
        onToggleTheme={changeTheme}
        onPreviewResume={openResume}
      />

      <Routes>
        <Route
          path="/"
          element={<Home openResume={openResume} />}
        />

        <Route path="/blogs" element={<Blogs />} />

        <Route
          path="/blogs/:slug"
          element={<BlogDetails />}
        />

        <Route path="*" element={<NotFound />} />
      </Routes>

      <Footer />

      <ResumePreview
        open={resumeOpen}
        onClose={closeResume}
      />
    </BrowserRouter>
  );
}
