'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useCart } from './CartContext';

const rarePlants = [
  {
    name: 'Monstera Albo Variegata',
    image: '/assets/300.jpeg',
    price: 350,
    priceText: '350 TK',
    slug: 'monstera-albo-variegata',
  },
  {
    name: 'Philodendron Pink Princess',
    image: '/assets/450.jpeg',
    price: 450,
    priceText: '450 TK',
    slug: 'philodendron-pink-princess',
  },
  {
    name: 'Anthurium Clarinervium',
    image: '/assets/500.jpeg',
    price: 550,
    priceText: '550 TK',
    slug: 'anthurium-clarinervium',
  },
  {
    name: 'Alocasia Dragon Scale',
    image: '/assets/650.jpeg',
    price: 600,
    priceText: '600 TK',
    slug: 'alocasia-dragon-scale',
  },
];

export default function RareExoticCollections() {
  const { addToCart } = useCart();

  const handleAddToCart = (plant: (typeof rarePlants)[0]) => {
    addToCart({
      id: plant.slug,
      name: plant.name,
      price: plant.price,
      priceText: plant.priceText,
      image: plant.image,
      slug: plant.slug,
    });
  };

  return (
    <section
      className='py-16 bg-surface px-margin-desktop'
      aria-labelledby='rare-heading'
    >
      <div className='max-w-container-max mx-auto'>
        <div className='text-center mb-12 animate-fade-in-up'>
          <h2 id='rare-heading' className='text-headline-md font-heading mb-4'>
            Rare & Exotic Plant Collections
          </h2>
          <p className='text-script-lg text-secondary'>the collector's edit</p>
        </div>
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter mb-8 max-w-[1000px] mx-auto'>
          {rarePlants.map((plant, index) => (
            <article
              key={plant.name}
              className='bg-surface-container-low rounded-none overflow-hidden animate-fade-in-up border border-outline-variant/50 hover:shadow-xl transition-all duration-500'
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <Link href={`/plants/${plant.slug}`} className='block'>
                <div className='aspect-square relative overflow-hidden'>
                  <Image
                    src={plant.image}
                    alt={plant.name}
                    fill
                    className='object-cover transition-transform duration-500 group-hover:scale-105'
                    sizes='(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 25vw'
                  />
                </div>
              </Link>
              <div className='p-4 space-y-2 text-center'>
                <Link href={`/plants/${plant.slug}`} className='block'>
                  <h3 className='text-sm font-heading text-primary hover:text-primary-container transition-colors line-clamp-1'>
                    {plant.name}
                  </h3>
                </Link>
                <span className='text-headline-sm mb-2 font-heading text-primary'>
                  {plant.priceText}
                </span>

                <div className='flex flex-col items-center gap-2 pt-2'>
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      handleAddToCart(plant);
                    }}
                    className='w-full bg-primary text-on-primary font-body font-medium text-label-sm py-2.5 rounded-none hover:opacity-90 transition-opacity flex items-center justify-center gap-1.5'
                    aria-label='Add to cart'
                  >
                    <span className='material-symbols-outlined text-base'>
                      add_shopping_cart
                    </span>
                    <span>Add to Cart</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
        <div className='text-center animate-fade-in-up'>
          <Link
            href='/plants'
            className='inline-flex items-center gap-2 px-8 py-3 border-2 border-primary text-primary font-body font-medium text-label-md uppercase tracking-widest hover:bg-primary hover:text-on-primary transition-all duration-200 active:scale-95 rounded-none'
          >
            SEE ALL RARE PLANTS
            <span className='material-symbols-outlined'>arrow_forward</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
