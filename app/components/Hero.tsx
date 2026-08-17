'use client';

import Image from 'next/image';

const trustBadges = [
  { icon: 'redeem', label: 'Meaningful Gifts' },
  { icon: 'verified', label: 'Premium Quality' },
  { icon: 'local_shipping', label: 'Safe Delivery' },
  { icon: 'eco', label: 'Care Support' },
];

export default function Hero() {
  return (
    <section
      className='relative flex flex-col md:flex-row items-center md:min-h-screen'
      aria-labelledby='hero-heading'
    >
      <div className='absolute inset-0 z-0 bg-primary' aria-hidden='true'>
        <video
          src='/assets/hero-video.mp4'
          autoPlay
          loop
          muted
          playsInline
          preload='auto'
          className='w-full h-full object-cover opacity-0 transition-opacity duration-500'
          onLoadStart={(e) => {
            e.currentTarget.style.opacity = '0';
          }}
          onCanPlay={(e) => {
            e.currentTarget.style.opacity = '1';
          }}
        />
        <div
          className='absolute inset-0 hero-gradient'
          aria-hidden='true'
        ></div>
      </div>
      <div className='relative z-10 w-full max-w-container-max mx-auto px-margin-desktop text-on-primary animate-fade-in-up py-24 md:py-0'>
        <div className='flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-12 md:min-h-[60vh] lg:min-h-[calc(100vh-100px)]'>
          <div className='max-w-2xl lg:max-w-none text-center lg:text-left'>
            <h1
              id='hero-heading'
              className='text-display-lg font-heading font-bold mb-6 leading-tight text-white'
            >
              Every Plant is a Letter from Nature.
            </h1>
            <p className='text-body-xl mb-10 text-white/95 drop-shadow-lg'>
              Discover plants that bring beauty, meaning, and memories into your
              life. Carefully curated specimens shipped directly to your
              sanctuary.
            </p>
            <div className='flex flex-nowrap gap-3 md:gap-4 justify-center lg:justify-start'>
              <button className='btn-primary whitespace-nowrap px-4 py-3 text-[13px] md:px-8 md:py-4 md:text-[14px]'>Explore Plants</button>
              <button className='btn-secondary whitespace-nowrap px-4 py-3 text-[13px] md:px-8 md:py-4 md:text-[14px]'>Gift a Plant</button>
            </div>
          </div>
          <div
            className='hidden md:block flex-shrink-0 w-48 h-48 lg:w-64 lg:h-64 rounded-lg overflow-hidden border-2 border-on-primary/20 animate-fade-in-up relative'
            style={{ animationDelay: '300ms' }}
          >
            <Image
              src='/assets/logo.jpeg'
              alt='The Botanical Epistle logo'
              fill
              className='object-cover'
              priority
              sizes='(max-width: 1024px) 192px, 256px'
            />
          </div>
        </div>
      </div>
      <div
        className='hidden md:block md:absolute bottom-12 left-0 w-full z-10 px-margin-desktop animate-fade-in-up'
        style={{ animationDelay: '400ms' }}
      >
        <div className='max-w-container-max mx-auto flex flex-wrap items-center justify-center gap-8 text-on-primary/80'>
          {trustBadges.map((badge) => (
            <div key={badge.label} className='flex items-center gap-3'>
              <span
                className='material-symbols-outlined text-2xl'
                aria-hidden='true'
              >
                {badge.icon}
              </span>
              <span className='text-label-sm font-body font-semibold uppercase tracking-widest'>
                {badge.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}