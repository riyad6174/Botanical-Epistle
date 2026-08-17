'use client';

import Image from 'next/image';

const steps = [
  'Open the seed compartment.',
  'Add soil to the cup.',
  'Sow the seed.',
  'Water it and place it in a suitable spot.',
  'Watch your little plant grow day by day.',
];

export default function SeedToGrowCup() {
  return (
    <section className='py-16 px-margin-desktop' aria-labelledby='seed-cup-heading'>
      <div className='max-w-container-max mx-auto'>
        <div className='grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center'>
          <div className='animate-fade-in-up'>
            <span className='text-label-sm font-body font-semibold uppercase tracking-widest text-secondary mb-3 block'>
              Seed-to-Grow Cup
            </span>
            <h2 id='seed-cup-heading' className='text-headline-md font-heading text-primary mb-4'>
              Drink it. Plant it. Watch it grow.
            </h2>
            <p className='text-script-lg text-secondary mb-6'>
              What if your cup could become something more?
            </p>
            <p className='text-body-lg text-secondary mb-6'>
              At The Botanical Epistle, we&apos;re giving our paper cups a second life. Each specially
              designed cup comes with a small seed capsule built into the bottom.
            </p>
            <p className='text-body-md font-body font-semibold text-primary mb-4'>
              After enjoying your drink, simply:
            </p>
            <ol className='space-y-4 mb-8'>
              {steps.map((step, index) => (
                <li key={step} className='flex items-start gap-4'>
                  <span className='flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 text-primary font-heading font-semibold flex items-center justify-center text-sm'>
                    {index + 1}
                  </span>
                  <span className='text-body-md text-secondary pt-1'>{step}</span>
                </li>
              ))}
            </ol>
            <p className='text-body-lg text-secondary mb-2'>
              Instead of becoming waste, your cup can become the beginning of something green.
            </p>
            <p className='text-script text-primary'>A little cup today. A little life tomorrow.</p>
          </div>
          <div
            className='relative aspect-[4/5] lg:aspect-square rounded-2xl overflow-hidden animate-fade-in-up'
            style={{ animationDelay: '150ms' }}
          >
            <Image
              src='/assets/cup.jpeg'
              alt='Seed-to-Grow Cup with a built-in seed capsule at the bottom, ready to be planted'
              fill
              className='object-cover'
              sizes='(max-width: 1024px) 100vw, 50vw'
            />
          </div>
        </div>
      </div>
    </section>
  );
}
