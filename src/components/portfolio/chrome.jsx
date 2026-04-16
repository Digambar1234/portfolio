import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { ArrowUpRight, Download, Menu, X } from 'lucide-react';
import { Container } from './shared';

export function LoadingScreen({ visible, name }) {
  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#04060c]"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45 } }}
        >
          <div className="flex flex-col items-center gap-6 text-center">
            <motion.div
              className="h-20 w-20 rounded-[28px] border border-white/10 bg-white/6"
              animate={{ rotate: 360 }}
              transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
            />
            <div>
              <p className="text-xs uppercase tracking-[0.36em] text-slate-400">Loading Portfolio</p>
              <p className="mt-3 text-2xl font-semibold tracking-[-0.04em] text-white">{name}</p>
            </div>
            <div className="h-1.5 w-40 overflow-hidden rounded-full bg-white/8">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-sky-300 via-white to-emerald-300"
                initial={{ x: '-100%' }}
                animate={{ x: '100%' }}
                transition={{ duration: 1.15, repeat: Infinity, ease: 'easeInOut' }}
              />
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 24,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed left-0 top-0 z-[70] h-1 w-full origin-left bg-gradient-to-r from-cyan-300 via-sky-400 to-emerald-300"
    />
  );
}

export function Navbar({ activeSection, navItems, menuOpen, setMenuOpen, resumeHref }) {
  const getClassName = (id) =>
    activeSection === id
      ? 'rounded-full bg-white/10 px-3 py-2 text-sm font-medium text-white'
      : 'rounded-full px-3 py-2 text-sm font-medium text-slate-300 transition hover:bg-white/6 hover:text-white';

  return (
    <header className="sticky top-0 z-50 border-b border-white/8 bg-[rgba(4,7,15,0.72)] backdrop-blur-xl">
      <Container className="flex h-20 items-center justify-between">
        <a href="#hero" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/6 text-sm font-semibold tracking-[0.18em] text-white">
            DS
          </div>
          <div className="hidden sm:block">
            <p className="text-sm font-semibold text-white">Digambar Shukla</p>
            <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Developer Portfolio</p>
          </div>
        </a>

        <nav className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <a key={item.id} href={`#${item.id}`} className={getClassName(item.id)}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href="#contact"
            className="rounded-full border border-white/10 px-4 py-2 text-sm text-slate-200 transition hover:border-white/20 hover:bg-white/6"
          >
            Contact Me
          </a>
          <a
            href={resumeHref}
            download
            className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-950 transition hover:-translate-y-0.5"
          >
            <Download className="h-4 w-4" />
            Download Resume
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((value) => !value)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/6 text-white lg:hidden"
          aria-label="Toggle menu"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </Container>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-white/8 bg-[rgba(5,8,17,0.96)] lg:hidden"
          >
            <Container className="flex flex-col gap-2 py-4">
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={getClassName(item.id)}
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#contact"
                className="mt-2 inline-flex items-center justify-between rounded-2xl border border-white/10 px-4 py-3 text-sm text-slate-100"
                onClick={() => setMenuOpen(false)}
              >
                Contact Me
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href={resumeHref}
                download
                className="inline-flex items-center justify-between rounded-2xl bg-white px-4 py-3 text-sm font-semibold text-slate-950"
                onClick={() => setMenuOpen(false)}
              >
                Download Resume
                <Download className="h-4 w-4" />
              </a>
            </Container>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
