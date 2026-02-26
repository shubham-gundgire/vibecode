// Fixed behind all page content — revealed by the ContactSection scrolling away above it
export default function Footer() {
  const socials = ['Instagram', 'Vimeo', 'LinkedIn', 'Facebook']
  const navItems = ['Home', 'Work', 'Services', 'About', 'Contact']

  const linkClass = 'footer-link'

  return (
    <footer
      className="fixed inset-0 z-0 overflow-hidden"
      style={{ backgroundColor: '#e63d27' }}
    >
      {/* ── Giant company name — full-width watermark ── */}
      <div
        className="absolute top-0 left-0 right-0 select-none pointer-events-none flex items-center"
        style={{ height: '50vh' }}
      >
        <p
          className="font-black uppercase text-black/[0.10] whitespace-nowrap leading-none w-full text-center"
          style={{
            fontFamily   : 'var(--font-montserrat)',
            fontSize     : '12vw',
            letterSpacing: '-0.03em',
            lineHeight   : 1,
          }}
        >
          OPENSLATE
        </p>
      </div>

      {/* ── Main grid content ── */}
      <div className="absolute inset-0 flex flex-col justify-end px-14 pb-12">

        {/* Info columns */}
        <div className="grid grid-cols-4 gap-10 mb-12">

          {/* Reach Out */}
          <div>
            <p
              className="text-white/40 text-[9px] tracking-[0.3em] uppercase mb-5 font-semibold"
              style={{ fontFamily: 'var(--font-poppins)' }}
            >
              / REACH OUT
            </p>
            <a
              href="mailto:info@openslate.com"
              className={linkClass}
              style={{ fontFamily: 'var(--font-poppins)' }}
            >
              info@openslate.com
            </a>
            <p
              className="text-white text-sm mt-1"
              style={{ fontFamily: 'var(--font-poppins)' }}
            >
              / +44 (0)20 3002 0224
            </p>
          </div>

          {/* Find Us */}
          <div>
            <p
              className="text-white/40 text-[9px] tracking-[0.3em] uppercase mb-5 font-semibold"
              style={{ fontFamily: 'var(--font-poppins)' }}
            >
              / FIND US
            </p>
            <address
              className="not-italic text-white text-sm leading-relaxed"
              style={{ fontFamily: 'var(--font-poppins)' }}
            >
              OpenSlate VFX Ltd<br />
              Studio 01<br />
              45 Bermondsey Street<br />
              London, SE1 3XF
            </address>
          </div>

          {/* Social */}
          <div>
            <p
              className="text-white/40 text-[9px] tracking-[0.3em] uppercase mb-5 font-semibold"
              style={{ fontFamily: 'var(--font-poppins)' }}
            >
              / SOCIAL
            </p>
            {socials.map((s) => (
              <a
                key={s}
                href="#"
                className={linkClass}
                style={{ fontFamily: 'var(--font-poppins)' }}
              >
                {s}
              </a>
            ))}
          </div>

          {/* Nav */}
          <div>
            <p
              className="text-white/40 text-[9px] tracking-[0.3em] uppercase mb-5 font-semibold"
              style={{ fontFamily: 'var(--font-poppins)' }}
            >
              / NAV
            </p>
            {navItems.map((n) => (
              <a
                key={n}
                href="#"
                className={linkClass}
                style={{ fontFamily: 'var(--font-poppins)' }}
              >
                {n}
              </a>
            ))}
          </div>
        </div>

        {/* ── Bottom row: Newsletter + copyright ── */}
        <div className="flex items-end justify-between border-t border-white/15 pt-8">
          <a
            href="#"
            className="relative flex items-center gap-5 group cursor-pointer"
          >
            <span
              className="relative text-white font-black uppercase leading-none
                after:content-[''] after:absolute after:bottom-0 after:left-0
                after:h-[2px] after:w-0 after:bg-white
                after:transition-[width] after:duration-300 after:ease-out
                group-hover:after:w-full"
              style={{
                fontFamily : 'var(--font-montserrat)',
                fontSize   : 'clamp(2.2rem, 4.5vw, 4rem)',
              }}
            >
              Newsletter
            </span>
            <span className="text-white text-2xl group-hover:translate-x-2 transition-transform duration-300">
              →
            </span>
          </a>

          <p
            className="text-white/30 text-[9px] tracking-[0.2em] text-right leading-relaxed"
            style={{ fontFamily: 'var(--font-poppins)' }}
          >
            © OPENSLATE VFX 2026 / SITE CREDITS<br />/ PRIVACY / UP
          </p>
        </div>
      </div>
    </footer>
  )
}
