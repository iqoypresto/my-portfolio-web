import { motion, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";
import JourneyCard from "../../../components/JourneyCard";
import Reveal from "../../../components/Reveal";
import SectionHeader from "../../../components/SectionHeader";
import { JOURNEY } from "../../../data/portfolio";

export default function ExperienceSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 75%", "end 70%"],
  });
  const lineScaleY = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
  });

  return (
    <section
      id="journey"
      className="scroll-mt-20 border-b border-slate-200/70 bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <Reveal>
          <SectionHeader
            index="03"
            eyebrow="Journey"
            title="Recent experience & education."
            description="Ordered from most recent — click any item to expand or collapse highlights."
          />
        </Reveal>

        <div ref={containerRef} className="relative mt-14 pl-7 sm:pl-10">
          <div
            className="absolute bottom-2 left-2.5 top-2 w-[2px] rounded-full bg-slate-200 sm:left-3.5"
            aria-hidden="true"
          />
          <motion.div
            style={{ scaleY: lineScaleY }}
            className="absolute bottom-2 left-2.5 top-2 w-[2px] origin-top rounded-full bg-gradient-to-b from-indigo-600 via-violet-500 to-sky-500 sm:left-3.5"
            aria-hidden="true"
          />

          <div className="space-y-6">
            {JOURNEY.map((item, idx) => (
              <div key={item.id} className="relative">
                <span
                  className={`absolute -left-[22px] top-7 h-3.5 w-3.5 rounded-full border-2 border-white shadow-sm sm:-left-[31px] ${
                    idx === 0 ? "bg-indigo-600 ring-4 ring-indigo-100" : "bg-slate-400"
                  }`}
                  aria-hidden="true"
                />
                <JourneyCard item={item} defaultExpanded={idx < 2} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
