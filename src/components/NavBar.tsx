import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const NavBar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const links = [
    { label: "about",      href: "#about" },
    { label: "experience", href: "#experience" },
    { label: "projects",   href: "#projects" },
    { label: "skills",     href: "#skills" },
    { label: "contact",    href: "#contact" },
  ];

  return (
    <>
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="fixed top-0 left-0 right-0 z-50 border-b backdrop-blur-md"
        style={{
          borderColor: "rgba(180,120,255,0.18)",
          background: "rgba(10,6,24,0.78)",
        }}
      >
        <div className="container mx-auto px-6 lg:px-20 flex items-center justify-between h-14">
          {/* Logo */}
          <a href="#" className="font-display text-sm font-bold tracking-wider" style={{ color: "#b478ff" }}>
            ◈ <span className="gradient-text">AT</span> // SYS
          </a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-display text-[11px] tracking-widest uppercase transition-colors"
                style={{ color: "rgba(200,180,255,0.5)" }}
                onMouseEnter={e => (e.currentTarget.style.color = "#56ffd6")}
                onMouseLeave={e => (e.currentTarget.style.color = "rgba(200,180,255,0.5)")}
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <a
              href="/Aakarsh_Resume.pdf"
              download
              className="hidden sm:inline-block btn-nms btn-nms-amber text-[10px] px-4 py-1.5"
              style={{ clipPath: "polygon(6px 0%, 100% 0%, calc(100% - 6px) 100%, 0% 100%)" }}
            >
              resume.pdf
            </a>
            <a
              href="mailto:aakarsh3110@gmail.com"
              className="hidden md:inline-block btn-nms btn-nms-magenta text-[10px] px-4 py-1.5"
              style={{ clipPath: "polygon(6px 0%, 100% 0%, calc(100% - 6px) 100%, 0% 100%)" }}
            >
              contact
            </a>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden flex flex-col gap-1.5 p-2"
              aria-label="Toggle menu"
            >
              <motion.span animate={mobileOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
                className="block w-5 h-px" style={{ background: "#56ffd6" }} />
              <motion.span animate={mobileOpen ? { opacity: 0 } : { opacity: 1 }}
                className="block w-5 h-px" style={{ background: "#56ffd6" }} />
              <motion.span animate={mobileOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
                className="block w-5 h-px" style={{ background: "#56ffd6" }} />
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 md:hidden flex flex-col items-center justify-center gap-8"
            style={{ background: "rgba(10,6,24,0.97)", backdropFilter: "blur(20px)" }}
          >
            {links.map((link, i) => (
              <motion.a
                key={link.href} href={link.href}
                onClick={() => setMobileOpen(false)}
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }} transition={{ delay: i * 0.06 }}
                className="font-display text-lg transition-colors"
                style={{ color: "rgba(200,180,255,0.6)" }}
              >
                <span className="gradient-text mr-2 text-sm">0{i + 1}.</span>
                {link.label}
              </motion.a>
            ))}
            <div className="flex gap-4 mt-4">
              <a href="/Aakarsh_Resume.pdf" download onClick={() => setMobileOpen(false)}
                className="btn-nms btn-nms-amber font-display text-xs">
                resume.pdf
              </a>
              <a href="mailto:aakarsh3110@gmail.com" onClick={() => setMobileOpen(false)}
                className="btn-nms btn-nms-magenta font-display text-xs">
                contact
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default NavBar;
