import { type FC, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import useScrollReveal from "./hooks/useScrollReveal";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import About from "./components/About";
import Journey from "./components/Journey";

const App: FC = () => {
  useScrollReveal(); // ← move it HERE, outside useEffect

  useEffect(() => {
    const cursor = document.getElementById("cursor");
    const follower = document.getElementById("follower");
    let mouseX = 0, mouseY = 0;
    let followerX = 0, followerY = 0;

    const moveCursor = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (cursor) {
        cursor.style.left = mouseX - 5 + "px";
        cursor.style.top = mouseY - 5 + "px";
      }
    };

    const animateFollower = () => {
      followerX += (mouseX - followerX - 18) * 0.12;
      followerY += (mouseY - followerY - 18) * 0.12;
      if (follower) {
        follower.style.left = followerX + "px";
        follower.style.top = followerY + "px";
      }
      requestAnimationFrame(animateFollower);
    };

    document.addEventListener("mousemove", moveCursor);
    animateFollower();

    return () => document.removeEventListener("mousemove", moveCursor);
  }, []);

  return (
    <main>
      <div className="cursor" id="cursor" />
      <div className="cursor-follower" id="follower" />
      <Navbar />
      <Hero />
      <About />
      <Journey />
      <Projects />
      <Skills />
      
      <Contact />
    </main>
  );
};

export default App; // ← add this