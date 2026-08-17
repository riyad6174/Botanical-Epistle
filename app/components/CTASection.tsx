'use client';

import Image from 'next/image';
import Link from 'next/link';

export default function CTSection() {
  return (
    <section
      className='relative flex items-center overflow-hidden md:min-h-[400px]'
      aria-labelledby='cta-heading'
    >
      <div className='absolute inset-0 z-0' aria-hidden='true'>
        <Image
          src='/assets/gifts.jpeg'
          alt='Lush indoor garden with various plants'
          fill
          className='w-full h-full object-cover'
          sizes='100vw'
          priority
        />
        <div className='absolute inset-0 bg-black/40' aria-hidden='true'></div>
      </div>
      <div className='relative z-10 w-full max-w-container-max mx-auto px-margin-desktop text-center animate-fade-in-up py-16 md:py-0'>
        <span className='text-label-sm font-body font-semibold uppercase tracking-widest text-white/90 mb-4 block'>
          Ready to Begin Your Journey?
        </span>
        <h2
          id='cta-heading'
          className='text-display-lg font-heading font-bold text-white mb-6'
        >
          Bring Nature Home Today
        </h2>
        <p className='text-body-xl text-white/90 mb-10 max-w-2xl mx-auto'>
          Join thousands of plant parents who've discovered the joy of living
          with nature. Your perfect plant companion is waiting.
        </p>
        <div className='flex flex-wrap justify-center gap-4'>
          <Link
            href='/plants'
            className='bg-white text-primary font-body font-medium text-label-md uppercase tracking-widest px-6 sm:px-10 py-3 sm:py-4 rounded-none hover:bg-white/90 transition-colors duration-200 active:scale-95 text-sm sm:text-base'
          >
            SHOP PLANTS
          </Link>
          <Link
            href='/stories'
            className='border-2 border-white text-white font-body font-medium text-label-md uppercase tracking-widest px-6 sm:px-10 py-3 sm:py-4 rounded-none hover:bg-white hover:text-primary transition-colors duration-200 active:scale-95 text-sm sm:text-base'
          >
            READ STORIES
          </Link>
        </div>
      </div>
    </section>
  );
}
