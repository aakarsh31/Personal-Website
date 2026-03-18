import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const NavBar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const links = [
    { label: "about", href: "#about" },
    { label: "experience", href: "#experience" },
    { label: "projects", href: "#projects" },
    { label: "skills", href: "#skills" },
    { label: "contact", href: "#contact" },
  ];

  return (
    <>
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="fixed top-0 left-0 right-0 z-50 border-b border-border/30 backdrop-blur-md bg-background/60"
      >
        <div className="container mx-auto px-6 lg:px-20 flex items-center justify-between h-14">
          <a href="#" className="font-display text-sm font-bold tracking-wider gradient-text">
            {"<AT />"}
          </a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-display text-[11px] text-muted-foreground hover:text-primary transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            {/* Resume download */}
            <a
              href="/Aakarsh_Resume.pdf"
              download
              className="hidden sm:inline-block font-display text-[11px] border border-accent/50 text-accent px-4 py-1.5 hover:bg-accent hover:text-accent-foreground transition-all duration-300"
            >
              resume.pdf
            </a>
            <a
              href="mailto:aakarsh3110@gmail.com"
              className="hidden md:inline-block font-display text-[11px] border border-primary/50 text-primary px-4 py-1.5 hover:bg-primary hover:text-primary-foreground transition-all duration-300"
            >
              contact
            </a>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden flex flex-col gap-1.5 p-2"
              aria-label="Toggle menu"
            >
              <motion.span
                animate={mobileOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
                className="block w-5 h-px bg-primary"
              />
              <motion.span
                animate={mobileOpen ? { opacity: 0 } : { opacity: 1 }}
                className="block w-5 h-px bg-primary"
              />
              <motion.span
                animate={mobileOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
                className="block w-5 h-px bg-primary"
              />
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-background/95 backdrop-blur-xl md:hidden flex flex-col items-center justify-center gap-8"
          >
            {links.map((link, i) => (
              <motion.a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ delay: i * 0.06 }}
                className="font-display text-lg text-muted-foreground hover:text-primary transition-colors"
              >
                <span className="gradient-text mr-2 text-sm">0{i + 1}.</span>
                {link.label}
              </motion.a>
            ))}
            <div className="flex gap-4 mt-4">
              <a
                href="/Aakarsh_Resume.pdf"
                download
                onClick={() => setMobileOpen(false)}
                className="font-display text-xs border border-accent/50 text-accent px-5 py-2.5 hover:bg-accent hover:text-accent-foreground transition-all duration-300"
              >
                resume.pdf
              </a>
              <a
                href="mailto:aakarsh3110@gmail.com"
                onClick={() => setMobileOpen(false)}
                className="font-display text-xs border border-primary/50 text-primary px-5 py-2.5 hover:bg-primary hover:text-primary-foreground transition-all duration-300"
              >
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
