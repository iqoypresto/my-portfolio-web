import { FaGithub, FaInstagram, FaLinkedinIn, FaWhatsapp } from "react-icons/fa";
import { HiOutlineArrowDownTray, HiOutlineArrowUp } from "react-icons/hi2";
import { IoIosArrowRoundForward } from "react-icons/io";
import EmailCard from "../../../components/EmailCard";
import Reveal from "../../../components/Reveal";
import SectionHeader from "../../../components/SectionHeader";
import SocialMediaCard from "../../../components/SocialMediaCard";
import { PROFILE, SOCIAL_LINKS } from "../../../data/portfolio";

const ICON_MAP = {
  github: FaGithub,
  linkedin: FaLinkedinIn,
  instagram: FaInstagram,
};

export default function FooterSection() {
  return (
    <footer id="contact" className="scroll-mt-20 bg-white pt-20 pb-10 sm:pt-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="flex flex-col items-center gap-8 text-center">
          <SectionHeader
            index="05"
            eyebrow="Contact"
            title="Let's build something reliable together."
            description="Open to Full Stack, Backend, and Frontend roles — full-time, freelance, or internship. Reach out via email, WhatsApp, or LinkedIn."
          />

          <EmailCard />

          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href={PROFILE.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-emerald-700"
            >
              <FaWhatsapp className="h-4 w-4" aria-hidden="true" />
              Chat on WhatsApp
            </a>
            <a
              href={PROFILE.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 transition-all hover:-translate-y-0.5 hover:border-indigo-300 hover:text-indigo-700"
            >
              <HiOutlineArrowDownTray className="h-4 w-4" aria-hidden="true" />
              Download CV (PDF)
            </a>
            <a
              href={`mailto:${PROFILE.email}?subject=Opportunity%20Discussion`}
              className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-indigo-700"
            >
              Send an Email
              <IoIosArrowRoundForward className="h-5 w-5" aria-hidden="true" />
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="mt-12 grid gap-4 md:grid-cols-3">
          {SOCIAL_LINKS.map((link) => (
            <SocialMediaCard
              key={link.id}
              title={link.title}
              handle={link.handle}
              text={link.description}
              href={link.href}
              icon={ICON_MAP[link.id as keyof typeof ICON_MAP] ?? FaGithub}
            />
          ))}
        </Reveal>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {PROFILE.name}. Built with React,
            TypeScript, Tailwind CSS &amp; Framer Motion.
          </p>
          <a
            href="#home"
            className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 px-3.5 py-1.5 font-medium text-slate-600 transition-colors hover:border-indigo-300 hover:text-indigo-700"
          >
            Back to top
            <HiOutlineArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
