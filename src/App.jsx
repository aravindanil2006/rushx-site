import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import {
  Menu,
  X,
  ArrowRight,
  Zap,
  Leaf,
  Droplets,
  Activity,
  Sparkles,
  Star,
  MapPin,
  Mail,
  ChevronDown,
} from 'lucide-react';

// Helper to get the correct asset path with Vite's base URL for GitHub Pages
const assetPath = (path) => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;

/* ------------------------------------------------------------------ */
/*  Shared animation helpers                                           */
/* ------------------------------------------------------------------ */
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

/* ------------------------------------------------------------------ */
/*  Navbar                                                             */
/* ------------------------------------------------------------------ */
const NAV_LINKS = [
  { label: 'Flavors', href: '#flavors' },
  { label: 'Why RushX', href: '#why' },
  { label: 'Ingredients', href: '#ingredients' },
  { label: 'FAQ', href: '#faq' },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'glass-nav py-3' : 'bg-transparent py-6'
      }`}
    >
      <nav className="container mx-auto px-6 flex justify-between items-center" aria-label="Main navigation">
        <a href="#top" className="flex items-center space-x-2" aria-label="RushX home">
          <Zap className="text-rush-lime fill-rush-lime" size={32} />
          <span className="text-3xl font-black tracking-tighter italic">RUSHX</span>
        </a>

        <ul className="hidden md:flex items-center space-x-10 text-sm font-bold uppercase tracking-widest">
          {NAV_LINKS.map((link) => (
            <li key={link.label}>
              <a href={link.href} className="hover:text-rush-lime transition-colors">
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center space-x-4">
          <a
            href="#flavors"
            className="hidden md:block bg-white text-black px-8 py-3 rounded-full font-black text-sm uppercase tracking-tighter hover:bg-rush-lime hover:scale-105 transition-all active:scale-95"
          >
            Shop Now
          </a>
          <button
            className="md:hidden p-2 -mr-2"
            onClick={() => setIsMenuOpen((v) => !v)}
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X size={32} /> : <Menu size={32} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-black/95 backdrop-blur-lg border-b border-white/10 p-6 md:hidden flex flex-col space-y-4 font-bold text-lg"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="py-2 border-b border-white/5 hover:text-rush-lime transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#flavors"
              onClick={() => setIsMenuOpen(false)}
              className="bg-white text-black px-8 py-4 rounded-full font-black text-sm uppercase tracking-tighter w-full text-center mt-2"
            >
              Shop Now
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

/* ------------------------------------------------------------------ */
/*  Hero                                                               */
/* ------------------------------------------------------------------ */
const Hero = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const y2 = useTransform(scrollY, [0, 500], [0, -150]);
  const y3 = useTransform(scrollY, [0, 500], [0, -80]);
  const y4 = useTransform(scrollY, [0, 500], [0, 60]);
  const rotate = useTransform(scrollY, [0, 500], [-5, 10]);

  return (
    <section id="top" className="relative min-h-screen flex items-center pt-24 overflow-hidden">
      {/* Background splash */}
      <motion.img
        style={{ y: y1 }}
        initial={{ scale: 1.2, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.35 }}
        transition={{ duration: 1.5 }}
        src={assetPath('/assets/images/image12.png')}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[130%] max-w-none opacity-35 pointer-events-none mix-blend-screen"
        alt=""
        aria-hidden="true"
      />
      <div className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full bg-rush-lime/20 blur-[180px] pointer-events-none" />
      <div className="absolute bottom-0 -left-40 w-[500px] h-[500px] rounded-full bg-rush-citrus/10 blur-[160px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
        <div className="order-2 lg:order-1">
          <motion.div
            initial="hidden"
            animate="show"
            variants={stagger}
          >
            <motion.p
              variants={fadeUp}
              className="inline-block mb-6 border border-white/20 rounded-full px-5 py-2 text-xs md:text-sm font-bold uppercase tracking-[0.25em] text-white/70"
            >
              The Ultimate Energy Boost
            </motion.p>

            <motion.h1
              variants={fadeUp}
              className="text-6xl sm:text-7xl md:text-8xl xl:text-[9rem] font-black leading-[0.82] tracking-tighter mb-8 italic"
            >
              FUEL <br />
              <span className="text-rush-lime">THE</span> <br />
              RUSH.
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="text-lg md:text-xl text-white/70 max-w-md mb-10 leading-relaxed"
            >
              Bold flavor. Clean energy. Three signature RushX drinks built for the moments
              you refuse to slow down.
            </motion.p>

            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4">
              <a
                href="#flavors"
                className="bg-rush-lime text-black px-10 py-5 rounded-full font-black text-base md:text-lg uppercase tracking-tighter inline-flex items-center justify-center gap-3 hover:scale-105 hover:bg-white transition-all"
              >
                <span>Explore Flavors</span>
                <ArrowRight size={22} />
              </a>
              <a
                href="#why"
                className="border border-white/30 text-white px-10 py-5 rounded-full font-black text-base md:text-lg uppercase tracking-tighter inline-flex items-center justify-center gap-3 hover:border-rush-lime hover:text-rush-lime transition-all"
              >
                Why RushX?
              </a>
            </motion.div>
          </motion.div>
        </div>

        <div className="order-1 lg:order-2 relative h-[360px] sm:h-[480px] md:h-[620px] xl:h-[700px] flex items-center justify-center">
          <motion.div
            style={{ y: y2, rotate }}
            initial={{ y: 100, opacity: 0, rotate: -15 }}
            animate={{ y: 0, opacity: 1, rotate: -5 }}
            transition={{ duration: 1, delay: 0.2, type: 'spring' }}
            className="relative z-20"
          >
            <img
              src={assetPath('/assets/images/image16.png')}
              alt="RushX Citrus Charge energy drink can"
              className="h-[340px] sm:h-[460px] md:h-[600px] xl:h-[660px] object-contain drop-shadow-[0_0_60px_rgba(204,255,0,0.3)]"
            />
          </motion.div>

          {/* Floating fruits */}
          <motion.img
            style={{ y: y3 }}
            animate={{ y: [0, -20, 0], rotate: [0, 10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            src={assetPath('/assets/images/image15.png')}
            className="absolute top-0 right-0 w-24 sm:w-40 md:w-56 z-30 drop-shadow-2xl"
            alt="Orange"
          />
          <motion.img
            style={{ y: y4 }}
            animate={{ y: [0, 24, 0], rotate: [0, -15, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            src={assetPath('/assets/images/image14.png')}
            className="absolute bottom-4 left-0 w-24 sm:w-36 md:w-48 z-10 opacity-80"
            alt="Blueberries"
          />
        </div>
      </div>
    </section>
  );
};

/* ------------------------------------------------------------------ */
/*  Marquee                                                            */
/* ------------------------------------------------------------------ */
const Marquee = () => {
  const text = 'Lightning Lime • Berry Blast • Pineapple Punch • ';
  return (
    <div className="bg-rush-lime py-5 sm:py-6 overflow-hidden border-y-4 border-black" aria-hidden="true">
      <div className="flex whitespace-nowrap animate-marquee will-change-transform">
        {[0, 1].map((group) => (
          <div key={group} className="flex shrink-0">
            {[...Array(4)].map((_, i) => (
              <span
                key={i}
                className="text-black text-2xl sm:text-4xl font-black italic tracking-tighter uppercase mx-6 sm:mx-8"
              >
                {text}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/*  Product Introduction                                               */
/* ------------------------------------------------------------------ */
const Intro = () => (
  <section className="py-24 md:py-32 relative overflow-hidden">
    <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7 }}
        className="relative"
      >
        <div className="relative rounded-[3rem] overflow-hidden bg-gradient-to-br from-rush-lime via-[#9fdc00] to-[#3a7d00] aspect-square">
          <img
            src={assetPath('/assets/images/image18.png')}
            alt="RushX Lightning Lime can"
            className="absolute inset-0 w-full h-full object-contain p-10 rotate-6 hover:rotate-0 hover:scale-105 transition-transform duration-700"
          />
        </div>
        <motion.img
          animate={{ y: [0, -14, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          src={assetPath('/assets/images/image21.png')}
          alt=""
          aria-hidden="true"
          className="absolute -bottom-8 -right-6 w-32 md:w-44 opacity-90 pointer-events-none"
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7 }}
      >
        <span className="text-rush-lime font-black uppercase tracking-[0.3em] text-xs md:text-sm">
          Meet RushX
        </span>
        <h2 className="text-5xl md:text-7xl font-black italic tracking-tighter leading-[0.85] mt-4 mb-8">
          ENERGY, <br />
          <span className="text-stroke">REIMAGINED.</span>
        </h2>
        <p className="text-lg md:text-xl text-white/70 leading-relaxed mb-6">
          RushX is a bold line of energy drinks created around one idea: real momentum
          should taste incredible. Three distinct flavors, one unmistakable rush.
        </p>
        <p className="text-lg text-white/50 leading-relaxed mb-10">
          No filler. No compromise. Just clean energy, sharp flavor, and a can that looks
          as good as it hits.
        </p>
        <div className="grid grid-cols-3 gap-6">
          {[
            { value: '03', label: 'Signature Flavors' },
            { value: '100%', label: 'Bold Flavor' },
            { value: '0g', label: 'Added Sugar' },
          ].map((stat) => (
            <div key={stat.label}>
              <p className="text-4xl md:text-5xl font-black italic text-rush-lime leading-none">
                {stat.value}
              </p>
              <p className="text-xs md:text-sm font-bold uppercase tracking-wider text-white/50 mt-2">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  </section>
);

/* ------------------------------------------------------------------ */
/*  Flavors / Showcase                                                 */
/* ------------------------------------------------------------------ */
const FLAVORS = [
  {
    name: 'Lightning Lime',
    color: 'from-[#d4ff33] via-[#b6e800] to-[#7cae00]',
    accent: 'text-black',
    textColor: 'text-black',
    img: assetPath('/assets/images/image18.png'),
    fruit: assetPath('/assets/images/image21.png'),
    tag: 'Zesty & Sharp',
    desc: 'Electric citrus bite with a crisp, clean finish.',
  },
  {
    name: 'Berry Blast',
    color: 'from-[#8a2be2] via-[#5c1a9e] to-[#2a0b4d]',
    accent: 'text-white',
    textColor: 'text-white',
    img: assetPath('/assets/images/image19.png'),
    fruit: assetPath('/assets/images/image44.png'),
    tag: 'Wild & Sweet',
    desc: 'Deep berry sweetness layered with a cool, smooth edge.',
  },
  {
    name: 'Pineapple Punch',
    color: 'from-[#ffe14d] via-[#ffd700] to-[#c9a800]',
    accent: 'text-black',
    textColor: 'text-black',
    img: assetPath('/assets/images/image20.png'),
    fruit: assetPath('/assets/images/image31.png'),
    tag: 'Island Vibe',
    desc: 'Tropical pineapple with a crisp, uplifting snap.',
  },
];

const ProductCard = ({ flavor, index }) => (
  <motion.article
    variants={fadeUp}
    whileHover={{ y: -16 }}
    className={`relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br ${flavor.color} ${flavor.textColor} p-8 md:p-10 h-[520px] md:h-[560px] group`}
  >
    <div className="relative z-20 flex flex-col h-full">
      <span className="uppercase font-black tracking-[0.2em] text-xs opacity-70">{flavor.tag}</span>
      <h3 className="text-4xl md:text-5xl font-black italic tracking-tighter leading-[0.9] mt-2">
        {flavor.name}
      </h3>
      <p className="mt-3 text-sm md:text-base font-semibold opacity-80 max-w-[15rem]">
        {flavor.desc}
      </p>

      <div className="mt-auto flex items-center gap-3">
        <a
          href="#cta"
          className="bg-black text-white px-6 py-3 rounded-full font-black text-xs uppercase tracking-wider inline-flex items-center gap-2 group-hover:gap-3 transition-all"
        >
          Get It <ArrowRight size={16} />
        </a>
        <span className="text-xs font-black uppercase tracking-wider opacity-60">
          0{index + 1}
        </span>
      </div>
    </div>

    <img
      src={flavor.img}
      alt={`${flavor.name} RushX can`}
      className="absolute -bottom-6 -right-6 h-[75%] object-contain drop-shadow-2xl transition-transform duration-700 group-hover:scale-110 group-hover:-rotate-6 z-10"
      loading="lazy"
    />
    <img
      src={flavor.fruit}
      alt=""
      aria-hidden="true"
      className="absolute top-6 right-6 w-24 md:w-32 opacity-0 group-hover:opacity-100 group-hover:rotate-12 transition-all duration-700 z-20 pointer-events-none"
      loading="lazy"
    />
    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-500 z-0" />
  </motion.article>
);

const Flavors = () => (
  <section id="flavors" className="py-24 md:py-32">
    <div className="container mx-auto px-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16"
      >
        <h2 className="text-6xl md:text-8xl xl:text-9xl font-black tracking-tighter italic leading-[0.8]">
          CHOOSE <br /> YOUR <span className="text-stroke">ENERGY</span>
        </h2>
        <p className="text-lg md:text-xl font-bold text-white/50 max-w-sm">
          Three signature flavors. One relentless rush. Pick your favorite and feel the difference.
        </p>
      </motion.div>

      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.1 }}
        variants={stagger}
        className="grid md:grid-cols-3 gap-6 md:gap-8"
      >
        {FLAVORS.map((flavor, i) => (
          <ProductCard key={flavor.name} flavor={flavor} index={i} />
        ))}

        {/* Call-to-action card */}
        <motion.div
          variants={fadeUp}
          className="rounded-[2.5rem] border border-white/15 bg-white/[0.03] p-10 h-[520px] md:h-[560px] flex flex-col justify-between"
        >
          <div>
            <span className="text-rush-lime font-black uppercase tracking-[0.2em] text-xs">
              The Full Lineup
            </span>
            <h3 className="text-4xl md:text-5xl font-black italic tracking-tighter leading-[0.9] mt-4">
              CAN'T <br /> PICK ONE?
            </h3>
          </div>
          <div>
            <p className="text-white/50 font-semibold mb-6">
              Build your own mix of all three RushX flavors.
            </p>
            <a
              href="#cta"
              className="inline-flex items-center gap-3 bg-rush-lime text-black px-8 py-4 rounded-full font-black uppercase tracking-tighter text-sm hover:scale-105 transition-transform"
            >
              Order the Lineup <ArrowRight size={18} />
            </a>
          </div>
        </motion.div>
      </motion.div>
    </div>
  </section>
);

/* ------------------------------------------------------------------ */
/*  Why RushX / Benefits                                               */
/* ------------------------------------------------------------------ */
const WHY_ITEMS = [
  {
    icon: Leaf,
    title: 'Clean Ingredients',
    desc: 'Every can is built on a simple, transparent formula with no unnecessary extras.',
  },
  {
    icon: Activity,
    title: 'Sustained Energy',
    desc: 'A balanced boost designed to keep you going without the hard drop.',
  },
  {
    icon: Sparkles,
    title: 'Bold Flavor',
    desc: 'Three unmistakable tastes crafted to be as memorable as the rush itself.',
  },
  {
    icon: Droplets,
    title: 'Refreshing Finish',
    desc: 'Crisp, cold, and easy to drink from the first sip to the last.',
  },
];

const Why = () => (
  <section id="why" className="py-24 md:py-32 bg-white text-black">
    <div className="container mx-auto px-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="flex flex-col md:flex-row justify-between items-end gap-8 mb-16 md:mb-20"
      >
        <h2 className="text-6xl md:text-8xl xl:text-9xl font-black tracking-tighter italic leading-[0.8]">
          WHY <br /> RUSHX?
        </h2>
        <p className="text-lg md:text-xl max-w-sm font-bold text-black/60 md:text-right">
          Built for people who want more from their energy drink — flavor, focus, and
          a formula you can feel good about.
        </p>
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-12">
        {WHY_ITEMS.map((item, i) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="border-t-4 border-black pt-8 group"
          >
            <item.icon className="w-10 h-10 mb-6 group-hover:text-rush-citrus transition-colors" />
            <h3 className="text-2xl md:text-3xl font-black italic tracking-tight mb-4">
              {item.title}
            </h3>
            <p className="text-base md:text-lg font-semibold text-black/60 leading-relaxed">
              {item.desc}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

/* ------------------------------------------------------------------ */
/*  How it works / Ingredients strip                                   */
/* ------------------------------------------------------------------ */
const INGREDIENTS = [
  {
    title: 'Natural Caffeine',
    desc: 'A steady, smooth lift to help you stay sharp.',
    img: assetPath('/assets/images/image22.png'),
  },
  {
    title: 'Real Fruit Flavors',
    desc: 'Lime, berry, and pineapple — each one distinct.',
    img: assetPath('/assets/images/image15.png'),
  },
  {
    title: 'Hydration Support',
    desc: 'A refreshing balance that keeps you feeling at your best.',
    img: assetPath('/assets/images/image6.png'),
  },
];

const Ingredients = () => (
  <section id="ingredients" className="py-24 md:py-32 relative overflow-hidden">
    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(204,255,0,0.12),transparent_60%)] pointer-events-none" />
    <div className="container mx-auto px-6 relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16 md:mb-20"
      >
        <span className="text-rush-lime font-black uppercase tracking-[0.3em] text-xs md:text-sm">
          What's Inside
        </span>
        <h2 className="text-5xl md:text-8xl font-black tracking-tighter italic leading-[0.85] mt-4">
          THE RUSH <span className="text-stroke">FORMULA</span>
        </h2>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-6 md:gap-8">
        {INGREDIENTS.map((item, i) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.12 }}
            className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-white/[0.03] p-10 pt-0 h-[420px] flex flex-col justify-end group"
          >
            <motion.img
              src={item.img}
              alt=""
              aria-hidden="true"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5 + i, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute top-6 right-6 w-36 md:w-44 drop-shadow-2xl group-hover:scale-110 transition-transform duration-500"
              loading="lazy"
            />
            <span className="text-rush-lime font-black text-sm tracking-widest mb-3">
              0{i + 1}
            </span>
            <h3 className="text-3xl md:text-4xl font-black italic tracking-tighter mb-3">
              {item.title}
            </h3>
            <p className="text-white/60 font-semibold leading-relaxed">{item.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

/* ------------------------------------------------------------------ */
/*  FAQ                                                                */
/* ------------------------------------------------------------------ */
const FAQ_ITEMS = [
  {
    q: 'What flavors does RushX come in?',
    a: 'RushX is available in three signature flavors: Lightning Lime, Berry Blast, and Pineapple Punch.',
  },
  {
    q: 'What makes RushX different?',
    a: 'RushX focuses on bold, memorable flavors and a clean, refreshing energy experience — built for people who want a boost without sacrificing taste.',
  },
  {
    q: 'Where can I buy RushX?',
    a: 'You can order RushX directly through our website. Get in touch with our team for retail and stockist information.',
  },
  {
    q: 'How should I enjoy RushX?',
    a: 'RushX is best served ice-cold. Chill it in the fridge, crack it open, and enjoy the rush whenever you need it.',
  },
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section id="faq" className="py-24 md:py-32">
      <div className="container mx-auto px-6 max-w-4xl">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-6xl font-black tracking-tighter italic mb-14 md:mb-16 text-center"
        >
          FREQUENTLY ASKED <span className="text-rush-lime">QUESTIONS</span>
        </motion.h2>

        <div className="space-y-3">
          {FAQ_ITEMS.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <div key={faq.q} className="border border-white/10 rounded-2xl overflow-hidden bg-white/[0.02]">
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="w-full flex justify-between items-center gap-6 py-5 md:py-6 px-6 md:px-8 text-left hover:text-rush-lime transition-colors"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${i}`}
                  id={`faq-trigger-${i}`}
                >
                  <span className="text-lg md:text-2xl font-black uppercase tracking-tight">
                    {faq.q}
                  </span>
                  <ChevronDown
                    className={`shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180 text-rush-lime' : ''}`}
                    size={26}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-panel-${i}`}
                      role="region"
                      aria-labelledby={`faq-trigger-${i}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <p className="text-base md:text-lg text-white/60 px-6 md:px-8 pb-6 md:pb-8 leading-relaxed">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

/* ------------------------------------------------------------------ */
/*  Marquee band + CTA                                                 */
/* ------------------------------------------------------------------ */
const WordTape = () => (
  <div className="relative overflow-hidden py-6 border-y border-white/10 bg-white/[0.02]" aria-hidden="true">
    <div className="flex whitespace-nowrap animate-marquee will-change-transform">
      {[0, 1].map((group) => (
        <div key={group} className="flex shrink-0 items-center">
          {['RUSHX', 'ENERGY', 'FLAVOR', 'SIGNATURE'].map((word, i) => (
            <span key={i} className="flex items-center">
              <span className="text-transparent text-5xl md:text-8xl font-black italic tracking-tighter uppercase mx-6 stroke-white/20 [text-stroke:2px_rgba(255,255,255,0.25)]">
                {word}
              </span>
              <Star className="text-rush-lime fill-rush-lime w-6 h-6 md:w-10 md:h-10" />
            </span>
          ))}
        </div>
      ))}
    </div>
  </div>
);

const CTA = () => (
  <section id="cta" className="relative py-28 md:py-40 overflow-hidden bg-rush-lime text-black text-center">
    <div className="absolute inset-0 pointer-events-none opacity-[0.08] select-none">
      <div className="flex whitespace-nowrap animate-marquee text-[18rem] md:text-[30rem] font-black italic tracking-tighter leading-none">
        <span className="shrink-0">RUSHX&nbsp;</span>
        <span className="shrink-0">RUSHX&nbsp;</span>
      </div>
    </div>

    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      className="container mx-auto px-6 relative z-10"
    >
      <p className="font-black uppercase tracking-[0.3em] text-xs md:text-sm mb-6">
        The Ultimate Energy Boost
      </p>
      <h2 className="text-7xl sm:text-8xl md:text-[11rem] font-black tracking-tighter italic leading-[0.8] mb-10">
        DON'T <br /> BLINK.
      </h2>
      <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
        <a
          href="#top"
          className="bg-black text-white px-12 py-6 rounded-full font-black text-lg md:text-xl uppercase tracking-tighter hover:scale-110 transition-all active:scale-95 shadow-2xl inline-flex items-center gap-3"
        >
          Order Now <ArrowRight size={22} />
        </a>
      </div>
    </motion.div>
  </section>
);

/* ------------------------------------------------------------------ */
/*  Footer                                                             */
/* ------------------------------------------------------------------ */
const Footer = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="bg-black pt-24 pb-12 border-t border-white/10">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-12 gap-12 md:gap-16 mb-20">
          <div className="md:col-span-5">
            <a href="#top" className="flex items-center space-x-2 mb-8 w-fit" aria-label="RushX home">
              <Zap className="text-rush-lime fill-rush-lime" size={44} />
              <span className="text-5xl font-black tracking-tighter italic">RUSHX</span>
            </a>
            <p className="text-lg md:text-xl font-bold text-white/50 max-w-md mb-8">
              Stay updated on our latest flavor drops and news.
            </p>

            {subscribed ? (
              <p className="text-rush-lime font-black uppercase tracking-tight" role="status">
                You're on the list. Welcome to the rush.
              </p>
            ) : (
              <form onSubmit={handleSubmit} className="flex max-w-md">
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email address"
                  className="bg-white/10 border border-white/20 rounded-l-full px-6 py-4 w-full focus:outline-none focus:border-rush-lime text-sm md:text-base"
                />
                <button
                  type="submit"
                  className="bg-rush-lime text-black px-8 md:px-10 py-4 rounded-r-full font-black uppercase tracking-tighter hover:bg-white transition-colors"
                >
                  Join
                </button>
              </form>
            )}
          </div>

          <div className="md:col-span-3">
            <h3 className="text-white/40 uppercase font-black tracking-widest text-xs mb-6">
              Explore
            </h3>
            <ul className="space-y-3 font-bold text-base">
              <li><a href="#flavors" className="hover:text-rush-lime transition-colors">Flavors</a></li>
              <li><a href="#why" className="hover:text-rush-lime transition-colors">Why RushX</a></li>
              <li><a href="#ingredients" className="hover:text-rush-lime transition-colors">Ingredients</a></li>
              <li><a href="#faq" className="hover:text-rush-lime transition-colors">FAQ</a></li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-white/40 uppercase font-black tracking-widest text-xs mb-6">
              Get In Touch
            </h3>
            <ul className="space-y-4 font-bold text-base text-white/70">
              <li className="flex items-center gap-3">
                <Mail size={20} className="text-rush-lime shrink-0" />
                <span>hello@rushx.energy</span>
              </li>
              <li className="flex items-center gap-3">
                <MapPin size={20} className="text-rush-lime shrink-0" />
                <span>Available online and in select stores</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 border-t border-white/10 pt-8 text-white/40 font-bold text-xs md:text-sm uppercase tracking-wider">
          <span>© {new Date().getFullYear()} RushX Energy Drinks. All rights reserved.</span>
          <div className="flex gap-6">
            <a href="#top" className="hover:text-rush-lime transition-colors">Back to Top</a>
            <a href="#faq" className="hover:text-rush-lime transition-colors">Support</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

/* ------------------------------------------------------------------ */
/*  App                                                                */
/* ------------------------------------------------------------------ */
function App() {
  return (
    <div className="bg-black text-white selection:bg-rush-lime selection:text-black">
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Intro />
        <Flavors />
        <Why />
        <Ingredients />
        <WordTape />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}

export default App;
