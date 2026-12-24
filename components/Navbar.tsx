"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, Phone, X, MapPin } from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";
import { siteConfig } from "@/lib/site-config";
import { NAV_ITEMS } from "@/lib/nav";
import AngularButton from "@/components/ui/AngularButton";
import InstagramIcon from "@/components/icons/InstagramIcon";
import TikTokIcon from "@/components/icons/TikTokIcon";

// Georgian labels run much wider than English, so the full desktop bar (and
// the visible phone number) kicks in later for KA. Class strings are literal
// so Tailwind can see them.
const DESKTOP_FLEX = { en: "lg:flex", ka: "xl:flex" } as const;
const MOBILE_HIDE = { en: "lg:hidden", ka: "xl:hidden" } as const;
const PHONE_TEXT = { en: "hidden xl:inline", ka: "hidden 2xl:inline" } as const;

export default function Navbar() {
  const { lang, setLang, t } = useLanguage();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [prevPathname, setPrevPathname] = useState(pathname);

  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setMenuOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const primaryPhone = siteConfig.phones[0];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || menuOpen
          ? "bg-apex-black/95 backdrop-blur-sm border-b border-white/10"
          : "bg-gradient-to-b from-black/70 to-transparent border-b border-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex min-h-11 shrink-0 items-center gap-2.5" aria-label={`${siteConfig.name} — ${t.nav.home}`}>
          <Image
            src="/logo.png"
            alt=""
            width={40}
            height={40}
            className="h-9 w-9 object-contain"
          />
          <span className="font-display text-xl tracking-wide text-white">
            APEX
          </span>
        </Link>

        <div className={`hidden items-center gap-5 xl:gap-8 ${DESKTOP_FLEX[lang]}`}>
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.key}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`whitespace-nowrap font-heading text-[13px] uppercase tracking-[0.08em] transition-colors xl:text-sm xl:tracking-[0.12em] ${
                  active ? "text-apex-red-bright" : "text-white/85 hover:text-apex-red-bright"
                }`}
              >
                {t.nav[item.key]}
              </Link>
            );
          })}
        </div>

        <div className={`hidden items-center gap-3 xl:gap-4 ${DESKTOP_FLEX[lang]}`}>
          <a
            href={`tel:${primaryPhone.tel}`}
            aria-label={`${t.nav.call}: ${primaryPhone.display}`}
            title={primaryPhone.display}
            className="flex min-h-11 min-w-11 items-center justify-center gap-1.5 whitespace-nowrap font-heading text-sm tracking-wider text-white/85 transition-colors hover:text-apex-red-bright"
          >
            <Phone className="h-4 w-4 shrink-0 text-apex-red-bright" />
            <span className={PHONE_TEXT[lang]}>{primaryPhone.display}</span>
          </a>
          <LangToggle lang={lang} setLang={setLang} />
          <AngularButton href="/contact" className="whitespace-nowrap text-sm">
            {t.nav.joinNow}
          </AngularButton>
        </div>

        <div className={`flex items-center gap-1.5 ${MOBILE_HIDE[lang]}`}>
          <LangToggle lang={lang} setLang={setLang} />
          <a
            href={`tel:${primaryPhone.tel}`}
            aria-label={`${t.nav.call}: ${primaryPhone.display}`}
            className="flex h-11 w-11 items-center justify-center text-apex-red-bright"
          >
            <Phone className="h-5 w-5" />
          </a>
          <button
            type="button"
            aria-label={t.nav.toggleMenu}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((v) => !v)}
            className="-mr-2 flex h-11 w-11 items-center justify-center text-white"
          >
            {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div
          id="mobile-menu"
          className={`max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-white/10 bg-apex-black px-4 pb-6 pt-2 ${MOBILE_HIDE[lang]}`}
        >
          <div className="flex flex-col">
            {NAV_ITEMS.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.key}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`flex min-h-12 items-center border-b border-white/5 font-heading text-base uppercase tracking-[0.12em] ${
                    active ? "text-apex-red-bright" : "text-white/85"
                  }`}
                >
                  {t.nav[item.key]}
                </Link>
              );
            })}
          </div>

          <div className="mt-5 grid grid-cols-1 gap-2">
            {siteConfig.phones.map((p) => (
              <a
                key={p.tel}
                href={`tel:${p.tel}`}
                className="clip-card-sm flex min-h-12 items-center gap-3 border border-white/15 bg-apex-black-soft px-4 font-heading text-base tracking-wider text-white"
              >
                <Phone className="h-5 w-5 text-apex-red-bright" />
                {p.display}
              </a>
            ))}
          </div>

          <a
            href={siteConfig.map.linkUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 flex items-start gap-2 text-sm text-apex-gray"
          >
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-apex-red" />
            <span>{siteConfig.address[lang]}</span>
          </a>

          <div className="mt-3 flex gap-2">
            <a
              href={siteConfig.socials.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="flex h-11 w-11 items-center justify-center border border-white/15 text-white"
            >
              <InstagramIcon className="h-5 w-5" />
            </a>
            <a
              href={siteConfig.socials.tiktok.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TikTok"
              className="flex h-11 w-11 items-center justify-center border border-white/15 text-white"
            >
              <TikTokIcon className="h-5 w-5" />
            </a>
          </div>

          <AngularButton href="/contact" className="mt-5 w-full">
            {t.nav.joinNow}
          </AngularButton>
        </div>
      )}
    </header>
  );
}

function LangToggle({
  lang,
  setLang,
}: {
  lang: "en" | "ka";
  setLang: (lang: "en" | "ka") => void;
}) {
  return (
    <div role="group" aria-label="Language" className="flex items-center border border-white/20 font-heading text-xs uppercase tracking-wider">
      {(["en", "ka"] as const).map((code) => (
        <button
          key={code}
          type="button"
          onClick={() => setLang(code)}
          lang={code}
          title={code === "en" ? "English" : "ქართული"}
          aria-pressed={lang === code}
          className={`flex h-10 min-w-10 items-center justify-center px-2.5 transition-colors ${
            lang === code ? "bg-apex-red text-white" : "text-white/70 hover:text-white"
          }`}
        >
          {code === "en" ? "EN" : "GE"}
        </button>
      ))}
    </div>
  );
}
