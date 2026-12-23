import { MotionConfig } from "framer-motion";
import Navbar from "./components/Navbar";
import {
  AboutSection,
  ExperienceSection,
  FooterSection,
  HeroSection,
  SkillsSection,
  WorkSection,
} from "./features/HomePage/components";

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#fafafa] text-slate-900">
        <Navbar />
        <main>
          <HeroSection />
          <AboutSection />
          <SkillsSection />
          <ExperienceSection />
          <WorkSection />
        </main>
        <FooterSection />
      </div>
    </MotionConfig>
  );
}
