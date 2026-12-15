import Link from 'next/link';
import { lang } from 'next/root-params';
import { getAssetPath } from './getAssetPath';
import { getDictionary } from '../dictionaries';
import ParallaxBackground from './ParallaxBackground';

export default async function Hero() {
  const [dict, locale] = await Promise.all([getDictionary(), lang()]);
  return (
    <section className="relative h-[500px] md:h-[650px] w-full flex items-center justify-center overflow-hidden">
      {/* Parallax background */}
      <ParallaxBackground imageUrl={getAssetPath('/hero.webp')} speed={0.25} />

      {/* Dark overlay for text contrast */}
      <div className="absolute inset-0 z-1 bg-black/50" />

      {/* Animated gradient shader on top of dark overlay */}
      <div
        className="absolute inset-0 z-2 animate-gradient-shift"
        style={{
          background: 'linear-gradient(135deg, rgba(26,26,46,0.6) 0%, rgba(42,10,74,0.4) 25%, rgba(139,92,246,0.2) 50%, rgba(42,10,74,0.4) 75%, rgba(26,26,46,0.6) 100%)',
          backgroundSize: '200% 200%',
        }}
      />


      {/* Shimmer line effect */}
      <div className="absolute inset-0 z-3 overflow-hidden pointer-events-none">
        <div
          className="absolute h-0.5 w-full animate-shimmer"
          style={{
            top: '50%',
            background: 'linear-gradient(90deg, transparent, rgba(139,92,246,0.6), transparent)',
          }}
        />
      </div>

      {/* Floating particles */}
      <div className="absolute inset-0 z-3 overflow-hidden pointer-events-none">
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full"
            style={{
              width: `${3 + (i % 4) * 2}px`,
              height: `${3 + (i % 4) * 2}px`,
              left: `${(i * 3.7) % 100}%`,
              bottom: '-10px',
              background: `radial-gradient(circle, rgba(139,92,246,${0.5 - (i % 5) * 0.08}) 0%, transparent 70%)`,
              animation: `particle-float ${5 + (i % 7) * 1.5}s linear infinite`,
              animationDelay: `${(i * 0.4) % 6}s`,
            }}
          />
        ))}
      </div>

      {/* Branding: Logo | Tagline */}
      <div className="relative z-4 flex flex-col md:flex-row items-center gap-4 md:gap-8 max-w-5xl mx-auto px-4">
        {/* Logo - left, smaller */}
        <img
          src={getAssetPath('/logo.webp')}
          alt="EDW Radio"
          className="h-48 md:h-64 lg:h-80 flex-shrink-0 object-contain"
        />
        {/* Vertical divider bar */}
        <div className="hidden md:block w-px h-32 md:h-48 bg-gradient-to-b from-transparent via-purple-400 to-transparent flex-shrink-0" />
        {/* Tagline - right, big text */}
        <div className="text-center md:text-left">
          <p className="text-xl md:text-3xl lg:text-4xl font-bold text-gradient leading-snug title-bg drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
            {dict.home.tagline}
          </p>
          <p className="text-lg md:text-2xl lg:text-3xl text-purple-300 leading-snug mt-1 drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
            {dict.home.taglineSub}
          </p>
          <Link
            href={`/${locale}/join`}
            className="btn-primary inline-flex rounded-xl py-3 px-8 mt-6 text-lg text-white font-bold no-underline items-center gap-3 hover:scale-105 transition-all duration-300"
          >
            {dict.header.nav.join}
          </Link>
        </div>
      </div>

    </section>
  );
}
