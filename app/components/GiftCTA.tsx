'use client';

import Image from 'next/image';
import Link from 'next/link';

export default function GiftCTA() {
  return (
    <section
      className='relative min-h-[450px] flex items-center overflow-hidden'
      aria-labelledby='gift-cta-heading'
    >
      <div className='absolute inset-0 z-0' aria-hidden='true'>
        <Image
          src='/assets/giftbg.png'
          alt='Botanical Gift Boxes arranged elegantly'
          fill
          className='w-full h-full object-cover'
          sizes='100vw'
          priority
        />
        <div className='absolute inset-0 bg-black/50' aria-hidden='true'></div>
      </div>
      <div className='relative z-10 w-full max-w-container-max mx-auto px-margin-desktop animate-fade-in-up'>
        <div className='max-w-xl text-left animate-fade-in-up'>
          <span className='text-label-sm font-body font-semibold uppercase tracking-widest text-white mb-4 block'>
            The Epistle Collection
          </span>
          <h2
            id='gift-cta-heading'
            className='text-headline-md font-heading text-white mb-6'
            style={{ animationDelay: '100ms' }}
          >
            Plants as a Gift
          </h2>
          <p
            className='text-body-xl text-white/90 mb-8 leading-relaxed'
            style={{ animationDelay: '200ms' }}
          >
            Some gifts are beautiful for a moment. A plant is beautiful for a
            lifetime. Our signature gift boxes are designed to carry your most
            meaningful messages through the living language of nature.
          </p>
          <Link
            href='/plants'
            className='inline-block bg-white text-primary font-body font-medium text-label-md uppercase tracking-widest px-6 sm:px-10 py-3 sm:py-4 rounded-none hover:bg-white/90 transition-colors duration-200 active:scale-95'
            style={{ animationDelay: '300ms' }}
          >
            EXPLORE GIFT BOX
          </Link>
        </div>
      </div>
    </section>
  );
}
