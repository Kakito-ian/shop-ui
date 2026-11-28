import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  Droplet,
  Facebook,
  Instagram,
  Mail,
  MapPin,
  Phone,
  Send,
  Sun,
  Twitter,
  Wind,
} from 'lucide-react';
import { BRAND, fadeUp, fadeLeft, fadeRight, MOTION } from '@/lib/brand';

const FLAVOUR_CARDS = [
  {
    icon: Wind,
    title: 'Rich Aroma',
    copy: 'Every cup opens with the deep, roasty perfume of freshly brewed beans — notes of dark chocolate and earth.',
  },
  {
    icon: Droplet,
    title: 'Velvet Texture',
    copy: 'A smooth, creamy mouthfeel that coats the palate and keeps every sip comfortable, from first to last.',
  },
  {
    icon: Sun,
    title: 'Bold Taste',
    copy: 'A careful balance of bright acidity and round sweetness, finished long and satisfying.',
  },
];

const NAV_LINKS = [
  { label: 'Home', href: '#top' },
  { label: 'About', href: '#about' },
  { label: 'Our Coffee', href: '#product-reveal' },
  { label: 'Shop', href: '#shop' },
  { label: 'Contact', href: '#contact' },
];

export function FlavourSection() {
  return (
    <section id="flavour" className="w-full py-24 bg-white px-8 md:px-24 relative overflow-hidden scroll-mt-10">
      <div className="absolute top-0 right-0 w-64 h-64 bg-lime/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" aria-hidden="true" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-amber/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" aria-hidden="true" />
      <div className="container mx-auto relative z-10">
        <motion.header className="text-center mb-16" {...fadeUp}>
          <span className="cc-eyebrow text-amber">The Experience</span>
          <h2 className="cc-h2">
            A Symphony of <span className="text-lime">Flavour</span>
          </h2>
        </motion.header>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {FLAVOUR_CARDS.map((card, index) => (
            <motion.div
              key={card.title}
              className="bg-cream p-8 rounded-[2rem] shadow-lg hover:shadow-2xl hover:bg-forest hover:text-white transition-all duration-300 group cursor-default"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: MOTION.duration, delay: index * MOTION.stagger, ease: MOTION.easeOut as const }}
            >
              <div className="w-16 h-16 rounded-full bg-white text-forest flex items-center justify-center mb-6 group-hover:bg-lime group-hover:text-white transition-colors duration-300">
                <card.icon size={32} strokeWidth={1.8} />
              </div>
              <h3 className="text-2xl font-condensed font-bold uppercase mb-4 text-forest group-hover:text-cream transition-colors">
                {card.title}
              </h3>
              <p className="font-mina text-sm leading-relaxed text-forest-mid/80 group-hover:text-white/80 transition-colors">
                {card.copy}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function AboutSection() {
  return (
    <section id="about" className="relative w-full py-32 bg-cream overflow-hidden scroll-mt-10">
      <img src="/afus-yirgacheffe.jpg" alt="" aria-hidden="true" className="absolute -top-20 -right-20 w-96 rotate-45 opacity-10 pointer-events-none" />
      <img src="/coffee-ritual.jpg" alt="" aria-hidden="true" className="absolute -bottom-20 -left-20 w-80 -rotate-12 opacity-10 pointer-events-none" />
      <div className="container mx-auto px-8 md:px-24 relative z-10 flex flex-col md:flex-row items-center gap-16">
        <motion.div className="w-full md:w-1/2" {...fadeLeft}>
          <span className="cc-eyebrow text-amber">Our Story</span>
          <h2 className="font-condensed font-bold text-forest uppercase leading-[0.9] mb-8 text-6xl md:text-8xl">
            Farm to<br />Cup{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-forest to-lime">Quality</span>
          </h2>
          <p className="text-gray-600 font-mina leading-8 text-lg mb-8 text-justify">
            {BRAND.full} begins on small highland farms we know by name. We buy at
            origin prices that reach the families who grew the crop, roast in
            micro-batches to keep the flavours loud, and deliver within days — never
            months — of the roast date. Good coffee has a postcode, and we are proud
            of ours.
          </p>
          <div className="flex gap-8">
            <div>
              <div className="text-4xl font-condensed font-bold text-forest">100%</div>
              <div className="text-xs uppercase tracking-wider text-gray-500 font-mina mt-1">Highland</div>
            </div>
            <div>
              <div className="text-4xl font-condensed font-bold text-forest">Micro</div>
              <div className="text-xs uppercase tracking-wider text-gray-500 font-mina mt-1">Batch Roasted</div>
            </div>
          </div>
        </motion.div>
        <motion.div
          className="relative w-full md:w-1/2 h-[350px] md:h-[500px]"
          {...fadeRight}
        >
          <div className="absolute inset-0 bg-white rounded-full scale-90 -rotate-6 shadow-xl" aria-hidden="true" />
          <img
            src="/afus-yirgacheffe.jpg"
            alt={`${BRAND.full} specialty coffee`}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-auto object-cover drop-shadow-2xl hover:scale-105 transition-transform duration-700"
          />
        </motion.div>
      </div>
    </section>
  );
}

export function ContactSection({ onNotice }: { onNotice: (message: string) => void }) {
  const [sent, setSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
    onNotice('Thanks — your message is on its way to the roastery.');
    (event.target as HTMLFormElement).reset();
    window.setTimeout(() => setSent(false), 4000);
  }

  const field =
    'bg-cream border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-lime outline-none font-mina text-forest w-full';
  const label = 'text-xs font-bold font-mina text-forest-mid uppercase block mb-2';

  return (
    <section id="contact" className="w-full py-24 bg-cream px-8 md:px-24 scroll-mt-10">
      <div className="container mx-auto">
        <motion.div
          className="flex flex-col lg:flex-row gap-0 lg:gap-16 overflow-visible rounded-[3rem] bg-white shadow-2xl relative"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: MOTION.duration, ease: MOTION.easeOut as const }}
        >
          {/* Form side */}
          <div className="w-full lg:w-3/5 p-8 md:p-16 relative z-10">
            <span className="cc-eyebrow text-forest mb-2">Get In Touch</span>
            <h2 className="font-condensed font-bold text-forest text-4xl md:text-5xl mb-8">We'd Love To Hear From You</h2>
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className={label} htmlFor="contact-name">Name</label>
                  <input id="contact-name" name="name" type="text" placeholder="John Doe" required className={field} data-testid="input-contact-name" />
                </div>
                <div>
                  <label className={label} htmlFor="contact-email">Email</label>
                  <input id="contact-email" name="email" type="email" placeholder="john@example.com" required className={field} data-testid="input-contact-email" />
                </div>
              </div>
              <div>
                <label className={label} htmlFor="contact-subject">Subject</label>
                <input id="contact-subject" name="subject" type="text" placeholder="Wholesale Inquiry" required className={field} data-testid="input-contact-subject" />
              </div>
              <div>
                <label className={label} htmlFor="contact-message">Message</label>
                <textarea id="contact-message" name="message" rows={4} placeholder="How can we help you?" required className={`${field} resize-none`} data-testid="input-contact-message" />
              </div>
              <button
                type="submit"
                className={`font-condensed font-bold uppercase tracking-wider py-4 px-8 rounded-xl transition-all flex items-center gap-2 group ${
                  sent ? 'bg-lime text-forest' : 'bg-forest text-white hover:bg-forest-mid'
                }`}
                data-testid="button-contact-submit"
              >
                {sent ? 'Sent ✓' : 'Send Message'} <Send size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          </div>
          {/* Offset product image side — intentionally asymmetric, overlapping */}
          <div className="w-full lg:w-2/5 bg-forest relative overflow-visible min-h-[280px]">
            <motion.div
              className="absolute inset-0 flex flex-col justify-center p-8 md:p-16 text-white"
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: MOTION.duration, delay: 0.15, ease: MOTION.easeOut as const }}
            >
              <h3 className="text-3xl font-condensed font-bold uppercase text-lime mb-10">Contact Info</h3>
              <div className="space-y-10 relative z-10">
                {[
                  { icon: MapPin, title: 'Visit Us', value: 'Highland Roastery, Ethiopia' },
                  { icon: Phone, title: 'Call Us', value: '+251 1 23 45 67' },
                  { icon: Mail, title: 'Email Us', value: 'hello@afusacoffee.com' },
                ].map((item) => (
                  <div key={item.title} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-white/10 shrink-0 flex items-center justify-center">
                      <item.icon size={20} className="text-lime" />
                    </div>
                    <div>
                      <div className="font-condensed font-bold text-lg uppercase mb-1">{item.title}</div>
                      <div className="font-mina text-white/70 text-sm">{item.value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
            {/* Offset coffee packet image — overlapping the form edge */}
            <motion.img
              src={BRAND.packet}
              alt={`${BRAND.full} coffee packet`}
              className="hidden lg:block absolute -left-20 -bottom-16 w-64 h-auto object-contain drop-shadow-2xl pointer-events-none z-20"
              initial={{ opacity: 0, y: 60, rotate: -8 }}
              whileInView={{ opacity: 1, y: 0, rotate: -4 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: MOTION.duration + 0.2, ease: MOTION.easeOut as const }}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export function Footer({ onNotice }: { onNotice: (message: string) => void }) {
  return (
    <footer id="footer" className="bg-forest text-white pt-24 pb-12 rounded-t-[3rem] -mt-12 relative z-20 scroll-mt-10">
      <div className="container mx-auto px-8 md:px-24">
        <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-16">
          <div className="md:w-1/3">
            <a href="#top" className="inline-flex items-center gap-3 mb-6 hover:scale-105 transition-transform" data-testid="link-footer-brand">
              <img src={BRAND.logo} alt={`${BRAND.full} logo`} className="h-10 w-auto object-contain" />
            </a>
            <p className="text-white/60 font-mina text-sm leading-relaxed max-w-xs">
              {BRAND.tagline} Small-batch specialty coffee from the Ethiopian
              highlands, roasted with care and shared with you.
            </p>
          </div>
          <div className="flex gap-12">
            <div>
              <h4 className="font-condensed font-bold text-lg uppercase tracking-wider mb-6 text-lime">Explore</h4>
              <ul className="space-y-4">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} className="text-sm font-mina text-white/70 hover:text-white transition-colors">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-condensed font-bold text-lg uppercase tracking-wider mb-6 text-lime">Contact</h4>
              <ul className="space-y-4 text-sm font-mina text-white/70">
                <li>hello@afusacoffee.com</li>
                <li>+251 1 23 45 67</li>
                <li>Highland Roastery<br />Ethiopia</li>
              </ul>
            </div>
          </div>
          <div className="md:w-1/3">
            <h4 className="font-condensed font-bold text-lg uppercase tracking-wider mb-6 text-lime">Stay Updated</h4>
            <form
              className="flex"
              onSubmit={(event) => {
                event.preventDefault();
                onNotice('You are on the list — see you at the roastery.');
                (event.target as HTMLFormElement).reset();
              }}
            >
              <input
                className="bg-white/10 border-none outline-none text-white px-4 py-3 rounded-l-full w-full font-mina text-sm placeholder:text-white/40 focus:bg-white/20 transition-all"
                placeholder="Enter your email"
                type="email"
                required
                aria-label="Email address"
                data-testid="input-footer-email"
              />
              <button
                className="bg-lime text-forest font-bold uppercase px-6 py-3 rounded-r-full hover:bg-white transition-colors"
                aria-label="Subscribe"
                data-testid="button-footer-subscribe"
              >
                <Mail size={18} />
              </button>
            </form>
            <div className="flex gap-4 mt-8">
              {[Facebook, Instagram, Twitter].map((Icon, index) => (
                <a
                  key={index}
                  href="#footer"
                  aria-label="Social link"
                  className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-lime hover:border-lime hover:text-forest transition-all"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-xs font-mina text-white/40 gap-4">
          <span>© {new Date().getFullYear()} {BRAND.full} · All rights reserved</span>
          <div className="flex gap-8">
            <a href="#footer" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#footer" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export function SkipLink() {
  return (
    <a
      href="#top"
      className="sr-only focus:not-sr-only focus:fixed focus:z-[1000] focus:left-4 focus:top-4 focus:bg-forest focus:text-cream focus:px-4 focus:py-2 focus:rounded-full"
    >
      Skip to content
    </a>
  );
}
