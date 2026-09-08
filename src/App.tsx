import { type FC, useEffect, useState } from "react";
import { AnimatePresence, MotionConfig } from "framer-motion";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import About from "./components/About";
import Journey from "./components/Journey";
import Loader from "./components/Loader";
import CustomCursor from "./components/CustomCursor";

const App: FC = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Keep the loader brief — just long enough to feel intentional.
    const timer = setTimeout(() => setLoading(false), 900);
    return () => clearTimeout(timer);
  }, []);

  return (
    // reducedMotion="user" makes every framer-motion animation in the tree
    // respect the OS-level prefers-reduced-motion setting automatically.
    <MotionConfig reducedMotion="user">
      <main>
        <CustomCursor />

        <AnimatePresence>{loading && <Loader />}</AnimatePresence>

        <Navbar />
        <Hero />
        <About />
        <Journey />
        <Projects />
        <Skills />
        <Contact />
      </main>
    </MotionConfig>
  );
};

export default App;
