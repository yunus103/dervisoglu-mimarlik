"use client";

import { useState } from "react";
import Link from "next/link";
import { FaInstagram, FaFacebook, FaTiktok } from "react-icons/fa";
import { SanityImage } from "@/components/ui/SanityImage";
import { QuickQuoteModal } from "@/components/forms/QuickQuoteModal";
import { SanityImage as SanityImageType, CtaLink, SocialLink } from "@/types";

interface HeroSectionProps {
  data?: {
    heroImage?: SanityImageType;
    heroTitle?: string;
    heroSubtitle?: string;
    heroCtaLabel?: string;
    heroCtaLink?: CtaLink;
    heroSecondaryCtaLabel?: string;
    heroSecondaryCtaLink?: CtaLink;
  };
  socialLinks?: SocialLink[];
}

export function resolveLink(linkData?: CtaLink) {
  if (!linkData) return "/hizmetler";
  if (linkData.linkType === "manual") return linkData.manual || "/hizmetler";

  const ref = linkData.internal;
  if (!ref || !ref._type) return "/hizmetler";

  switch (ref._type) {
    case "service":
      return `/hizmetler/${ref.slug}`;
    case "project":
      return `/projeler/${ref.slug}`;
    case "blogPost":
      return `/${ref.slug}`;
    case "aboutPage":
      return `/hakkimizda`;
    case "contactPage":
      return `/iletisim`;
    default:
      return "/hizmetler";
  }
}

const SOCIAL_PLATFORMS = [
  {
    key: "tiktok",
    label: "TikTok",
    icon: FaTiktok,
    bgClass: "bg-black border border-white/20",
    hoverClass: "hover:bg-neutral-900 hover:shadow-[0_4px_16px_rgba(255,255,255,0.25)]",
  },
  {
    key: "facebook",
    label: "Facebook",
    icon: FaFacebook,
    bgClass: "bg-[#1877F2]",
    hoverClass: "hover:bg-[#166fe5] hover:shadow-[0_4px_16px_rgba(24,119,242,0.45)]",
  },
  {
    key: "instagram",
    label: "Instagram",
    icon: FaInstagram,
    bgClass: "bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888]",
    hoverClass: "hover:opacity-95 hover:shadow-[0_4px_16px_rgba(220,39,67,0.45)]",
  },
] as const;

export function HeroSection({ data, socialLinks = [] }: HeroSectionProps) {
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);

  const title = data?.heroTitle;
  const subtitle = data?.heroSubtitle;
  const ctaLabel = data?.heroCtaLabel;
  const secondaryCtaLabel = data?.heroSecondaryCtaLabel;

  const activeSocials = SOCIAL_PLATFORMS.map((platform) => {
    const match = socialLinks.find(
      (s) => s.platform?.toLowerCase() === platform.key && s.url
    );
    return match?.url ? { ...platform, url: match.url } : null;
  }).filter((item): item is (typeof SOCIAL_PLATFORMS)[number] & { url: string } => item !== null);

  return (
    <>
      {/* Sabit header'ın altına uzanır (-mt-20) ve tam ekranı kaplar.
          svh birimi, mobil tarayıcı adres çubuğu açılıp kapanırken
          yüksekliğin zıplamasını engeller. */}
      <section className="relative -mt-20 flex min-h-[100svh] flex-col bg-primary text-white">
        {/* Arka plan fotoğrafı — çerçevesiz, tam kanama */}
        <div aria-hidden className="absolute inset-0 overflow-hidden">
          {data?.heroImage?.asset ? (
            <>
              <SanityImage
                image={data.heroImage}
                fill
                sizes="100vw"
                quality={90}
                className="object-cover"
                priority
              />
              {/* Metnin okunabilirliği için sol-alt odaklı ve fotoğraf canlılığını koruyan yumuşak katmanlar */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#0F172A]/90 via-[#0F172A]/50 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/80 via-transparent to-[#0F172A]/30" />
            </>
          ) : (
            <div className="absolute inset-0 bg-[linear-gradient(160deg,#0F172A_0%,#1E3A5F_55%,#24476F_100%)]" />
          )}
        </div>

        {/* Sağ Tarafta Sabit Sosyal Medya Butonları */}
        {activeSocials.length > 0 && (
          <aside
            aria-label="Sosyal Medya Hesaplarımız"
            className="absolute right-4 sm:right-6 lg:right-8 xl:right-12 top-1/2 -translate-y-1/2 z-20 flex flex-col items-center gap-3 sm:gap-4"
          >
            {activeSocials.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.key}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${social.label} sayfamızı ziyaret edin`}
                  title={social.label}
                  className={`group flex h-[52px] w-[52px] sm:h-[64px] sm:w-[64px] lg:h-[72px] lg:w-[72px] items-center justify-center rounded-xl shadow-xl transition-all duration-200 hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white text-white ${social.bgClass} ${social.hoverClass}`}
                >
                  <Icon className="text-[28px] sm:text-[34px] lg:text-[38px] transition-transform duration-200 group-hover:scale-110" />
                </a>
              );
            })}
          </aside>
        )}

        {/* Tez cümlesi, sola-alta hizalı */}
        <div className="relative z-10 mx-auto flex w-full max-w-[1400px] flex-1 flex-col justify-end px-4 pr-20 pb-14 pt-32 sm:px-8 sm:pr-24 lg:px-12 lg:pb-20">
          {title && (
            <h1 className="display max-w-[16ch] text-[2.75rem] font-extrabold uppercase leading-[0.95] sm:text-6xl lg:text-[5.25rem]">
              {title}
            </h1>
          )}

          {subtitle && (
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-white/80">
              {subtitle}
            </p>
          )}

          <div className="mt-10 flex flex-wrap items-center gap-4 sm:gap-6">
            {ctaLabel && (
              <button
                type="button"
                onClick={() => setIsQuoteOpen(true)}
                className="cursor-pointer bg-white px-7 py-4 text-base font-semibold text-primary transition-all duration-200 hover:bg-white/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                {ctaLabel}
              </button>
            )}

            {secondaryCtaLabel && (
              <Link
                prefetch={false}
                href={resolveLink(data?.heroSecondaryCtaLink)}
                className="cursor-pointer border border-white/40 bg-white/10 px-7 py-4 text-base font-semibold text-white backdrop-blur-sm transition-all duration-200 hover:border-white hover:bg-white hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                {secondaryCtaLabel}
              </Link>
            )}
          </div>
        </div>
      </section>

      <QuickQuoteModal isOpen={isQuoteOpen} onClose={() => setIsQuoteOpen(false)} />
    </>
  );
}
