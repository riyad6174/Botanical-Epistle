'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import Image from 'next/image';
import Link from 'next/link';

const sliderImages = [
  { src: '/assets/300.jpeg', alt: 'Botanical gift box arrangement 1' },
  { src: '/assets/450.jpeg', alt: 'Botanical gift box arrangement 2' },
  { src: '/assets/500.jpeg', alt: 'Botanical gift box arrangement 3' },
  { src: '/assets/650.jpeg', alt: 'Botanical gift box arrangement 4' },
  { src: '/assets/gifts.jpeg', alt: 'Botanical gift box arrangement 5' },
  { src: '/assets/gift-box.jpeg', alt: 'Botanical gift box arrangement 6' },
];

const steps = [
  {
    icon: 'eco',
    title: 'Choose Your Plant',
    description:
      'Select from our seasonal collection of indoor wonders, each carrying its own unique story and symbolism.',
  },
  {
    icon: 'edit_note',
    title: 'Add Your Message',
    description:
      'Personalize your gift with a handwritten letter from the heart, perfectly paired with your botanical choice.',
  },
  {
    icon: 'redeem',
    title: 'Beautifully Packaged',
    description:
      'Your plants are wrapped in sustainable linen and placed in our signature premium gift box with artisanal care.',
  },
  {
    icon: 'favorite',
    title: 'Delivered with Love',
    description:
      'Sent via our specialized botanical courier to ensure your living gift arrives in perfect health and harmony.',
  },
];

export default function PlantGiftBox() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const intervalRef = useRef<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const goToSlide = useCallback((index: number) => {
    setCurrentIndex(index);
  }, []);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % sliderImages.length);
  }, []);

  useEffect(() => {
    if (isHovered) return;
    intervalRef.current = window.setInterval(nextSlide, 4000);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isHovered, nextSlide]);

  const handleMouseEnter = () => setIsHovered(true);
  const handleMouseLeave = () => setIsHovered(false);

  return (
    <section
      className='py-16 px-margin-desktop'
      aria-labelledby='gift-box-heading'
    >
      <div className='max-w-container-max mx-auto'>
        <div className='text-center mb-16 animate-fade-in-up'>
          <h2
            id='gift-box-heading'
            className='text-headline-md font-heading text-primary mb-4'
          >
            Our Plant Gift Box
          </h2>
          <p className='text-script-lg text-secondary'>
            Thoughtfully curated gifts for life&apos;s most meaningful
            moments.
          </p>
        </div>
        <div className='bg-surface-container-low rounded-2xl p-5 md:p-8 lg:p-12'>
          <div className='grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-center'>
            <div
              ref={containerRef}
              className='relative overflow-hidden animate-fade-in-up'
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
              aria-roledescription='carousel'
              aria-label='Plant Gift Box gallery'
            >
              <div
                className='flex transition-transform duration-700 ease-out'
                style={{ transform: `translateX(-${currentIndex * 100}%)` }}
              >
                {sliderImages.map((image, index) => (
                  <div key={index} className='w-full flex-shrink-0'>
                    <div className='aspect-square relative'>
                      <Image
                        src={image.src}
                        alt={image.alt}
                        fill
                        className='object-cover'
                        sizes='(max-width: 1024px) 100vw, 50vw'
                        priority={index === 0}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <div
                className='absolute inset-0 border-[8px] border-white/10 pointer-events-none'
                aria-hidden='true'
              ></div>

              <div
                className='absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2'
                aria-label='Slide pagination'
              >
                {sliderImages.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => goToSlide(index)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      index === currentIndex
                        ? 'bg-primary w-6'
                        : 'bg-white/50 hover:bg-white/80'
                    }`}
                    aria-label={`Go to slide ${index + 1}`}
                    aria-current={index === currentIndex ? 'true' : 'false'}
                  />
                ))}
              </div>
            </div>

            <div className='flex flex-col animate-fade-in-up' style={{ animationDelay: '100ms' }}>
              <div className='space-y-6 md:space-y-10'>
                {steps.map((step, index) => (
                  <div
                    key={step.title}
                    className='flex gap-6 feature-step group animate-fade-in-up'
                    style={{ animationDelay: `${200 + index * 100}ms` }}
                  >
                    <div className='feature-step-icon flex-shrink-0 w-12 h-12 flex items-center justify-center bg-primary/5 text-primary group-hover:bg-primary group-hover:text-on-primary transition-all duration-300 rounded-lg'>
                      <span
                        className='material-symbols-outlined text-2xl'
                        aria-hidden='true'
                      >
                        {step.icon}
                      </span>
                    </div>
                    <div>
                      <h3 className='text-label-md font-body font-bold text-primary uppercase tracking-wide mb-1'>
                        {step.title}
                      </h3>
                      <p className='text-body-md font-body text-secondary text-sm'>
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <div className='mt-12 animate-fade-in-up' style={{ animationDelay: '600ms' }}>
                <Link href='/plants' className='btn-primary px-10 inline-block text-center'>
                  DESIGN YOUR GIFT BOX
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}