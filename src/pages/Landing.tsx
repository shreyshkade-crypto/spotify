import { motion, type Variants } from "framer-motion";
import FadingVideo from "../components/landing/FadingVideo";
import BlurText from "../components/landing/BlurText";
import {
  ArrowUpRight,
  Play,
  ClockIcon,
  GlobeIcon,
  ImageIcon,
  MovieIcon,
  LightbulbIcon,
} from "../components/landing/Icons";

const HERO_VIDEO =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260619_191346_9d19d66e-86a4-47f7-8dc6-712c1788c3b2.mp4";

const CAPABILITIES_VIDEO =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260622_093722_ccfc7ebf-182f-419f-8a62-2dc02db7dd9d.mp4";

const NAV_LINKS = ["Work", "Studio", "Services", "Journal", "Contact"];
const TRUST_LOGOS = ["Aeon", "Vela", "Apex", "Orbit", "Zeno"];

// Shared blur/fade entrance used across the hero's motion elements.
const fadeBlurUp: Variants = {
  hidden: { filter: "blur(10px)", opacity: 0, y: 20 },
  visible: { filter: "blur(0px)", opacity: 1, y: 0 },
};

interface CapabilityCard {
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  tags: string[];
  title: string;
  body: string;
}

const CAPABILITY_CARDS: CapabilityCard[] = [
  {
    icon: ImageIcon,
    tags: ["Brand Systems", "Art Direction", "Visual Identity", "Motion"],
    title: "Design",
    body: "We shape identities and interfaces that feel unmistakably yours — typographic systems, component libraries, and art-directed pages that scale without losing soul.",
  },
  {
    icon: MovieIcon,
    tags: ["React", "Next.js", "Headless CMS", "Edge-Ready"],
    title: "Engineering",
    body: "Production-grade front-ends built on modern stacks. Performant, accessible, and instrumented — with code your team will enjoy extending long after launch.",
  },
  {
    icon: LightbulbIcon,
    tags: ["SEO", "Analytics", "A/B Testing", "Retention"],
    title: "Growth",
    body: "Launch is the starting line. We partner with your team on conversion, content, and iteration loops that turn a beautiful site into a compounding asset.",
  },
];

function Landing() {
  return (
    <div className="agency-landing">
      {/* ============================= HERO ============================= */}
      <section className="relative h-screen overflow-hidden bg-black">
        <FadingVideo
          src={HERO_VIDEO}
          className="absolute left-1/2 top-0 -translate-x-1/2 object-cover object-top z-0"
          style={{ width: "120%", height: "120%" }}
        />

        <div className="relative z-10 flex flex-col h-full">
          {/* Navbar */}
          <nav className="fixed top-4 left-0 right-0 z-50 flex items-center justify-between px-8 lg:px-16">
            <div className="liquid-glass h-12 w-12 rounded-full flex items-center justify-center">
              <span className="font-heading italic text-2xl">a</span>
            </div>

            <div className="hidden md:flex liquid-glass rounded-full px-1.5 py-1.5 items-center gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link}
                  href="#"
                  className="px-3 py-2 text-sm font-medium text-white/90 font-body"
                >
                  {link}
                </a>
              ))}

              <a
                href="#"
                className="flex items-center gap-1 bg-white text-black rounded-full px-4 py-2 text-sm font-medium font-body"
              >
                Start a Project
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>

            <div className="h-12 w-12" />
          </nav>

          {/* Main content */}
          <div className="flex-1 flex flex-col items-center justify-center pt-24 px-4 text-center">
            <motion.div
              variants={fadeBlurUp}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
              className="liquid-glass rounded-full flex items-center gap-2 pl-1.5 pr-4 py-1.5"
            >
              <span className="bg-white text-black text-[11px] font-semibold rounded-full px-2 py-0.5 font-body">
                New
              </span>
              <span className="text-xs text-white/90 font-body">
                Booking Q3 2026 engagements — limited capacity
              </span>
            </motion.div>

            <div className="mt-6 max-w-3xl">
              <BlurText
                text="Crafted Digital Experiences Built to Outlast Trends"
                className="text-6xl md:text-7xl lg:text-[5.5rem] font-heading italic text-white leading-[0.8] tracking-[-4px]"
              />
            </div>

            <motion.p
              variants={fadeBlurUp}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.8 }}
              className="mt-4 text-sm md:text-base text-white max-w-2xl font-body font-light leading-tight"
            >
              We are a small studio of designers and engineers shaping
              brand-defining websites for ambitious companies. Precise
              typography, cinematic motion, and code you can be proud of.
            </motion.p>

            <motion.div
              variants={fadeBlurUp}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.8, ease: "easeOut", delay: 1.1 }}
              className="mt-6 flex items-center gap-6"
            >
              <a
                href="#"
                className="liquid-glass-strong rounded-full px-5 py-2.5 flex items-center gap-2 text-sm font-medium font-body"
              >
                Start a Project
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <a
                href="#"
                className="flex items-center gap-2 text-sm font-medium font-body text-white"
              >
                <Play className="h-4 w-4" />
                Watch Showreel
              </a>
            </motion.div>

            <motion.div
              variants={fadeBlurUp}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.8, ease: "easeOut", delay: 1.3 }}
              className="mt-8 flex gap-4"
            >
              <div className="liquid-glass p-5 w-[220px] rounded-[1.25rem] text-left">
                <ClockIcon className="h-5 w-5 text-white/80" />
                <div className="text-4xl font-heading italic tracking-[-1px] leading-none mt-4">
                  6 Weeks
                </div>
                <p className="text-xs text-white/70 font-body mt-2">
                  Average End-to-End Launch Time
                </p>
              </div>

              <div className="liquid-glass p-5 w-[220px] rounded-[1.25rem] text-left">
                <GlobeIcon className="h-5 w-5 text-white/80" />
                <div className="text-4xl font-heading italic tracking-[-1px] leading-none mt-4">
                  140+
                </div>
                <p className="text-xs text-white/70 font-body mt-2">
                  Brands Shipped Across Four Continents
                </p>
              </div>
            </motion.div>
          </div>

          {/* Bottom trust bar */}
          <motion.div
            variants={fadeBlurUp}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.8, ease: "easeOut", delay: 1.4 }}
            className="flex flex-col items-center gap-4 pb-8"
          >
            <div className="liquid-glass rounded-full px-4 py-2 text-xs text-white/80 font-body">
              Trusted by founders, operators, and creative directors worldwide
            </div>

            <div className="flex gap-12 md:gap-16">
              {TRUST_LOGOS.map((logo) => (
                <span
                  key={logo}
                  className="font-heading italic text-2xl md:text-3xl tracking-tight text-white/80"
                >
                  {logo}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ========================= CAPABILITIES ========================= */}
      <section className="relative min-h-screen overflow-hidden bg-black">
        <FadingVideo
          src={CAPABILITIES_VIDEO}
          className="absolute inset-0 w-full h-full object-cover z-0"
        />

        <div className="relative z-10 px-8 md:px-16 lg:px-20 pt-24 pb-10 flex flex-col min-h-screen">
          <div className="mb-auto">
            <p className="text-sm font-body text-white/80 mb-6">
              // Capabilities
            </p>
            <h2 className="font-heading italic text-6xl md:text-7xl lg:text-[6rem] leading-[0.9] tracking-[-3px]">
              Studio craft,
              <br />
              end to end
            </h2>
          </div>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
            {CAPABILITY_CARDS.map((card) => (
              <div
                key={card.title}
                className="liquid-glass rounded-[1.25rem] p-6 min-h-[360px] flex flex-col"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="liquid-glass h-11 w-11 rounded-[0.75rem] flex items-center justify-center flex-shrink-0">
                    <card.icon className="h-5 w-5" />
                  </div>

                  <div className="flex flex-wrap gap-1.5 justify-end">
                    {card.tags.map((tag) => (
                      <span
                        key={tag}
                        className="liquid-glass rounded-full px-3 py-1 text-[11px] text-white/90 font-body whitespace-nowrap"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex-1" />

                <div>
                  <h3 className="font-heading italic text-3xl md:text-4xl tracking-[-1px] leading-none">
                    {card.title}
                  </h3>
                  <p className="mt-3 text-sm text-white/90 font-body font-light leading-snug max-w-[32ch]">
                    {card.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Landing;
