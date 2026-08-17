import { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { getPlantBySlug } from "../../data/plants";
import AddToCartActions from "./AddToCartActions";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const plant = getPlantBySlug(slug);

  if (!plant) {
    return { title: "Plant Not Found" };
  }

  return {
    title: `${plant.name} | The Botanical Epistle`,
    description: plant.description,
    openGraph: {
      title: plant.name,
      description: plant.description,
      images: plant.image,
    },
  };
}

export default async function PlantDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const plant = getPlantBySlug(slug);

  if (!plant) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-background">
      <nav className="px-margin-desktop py-4 bg-surface/50 backdrop-blur-sm border-b border-outline-variant/30" aria-label="Breadcrumb">
        <ol className="max-w-container-max mx-auto flex items-center gap-2 text-sm">
          <li>
            <Link href="/" className="text-secondary hover:text-primary transition-colors">Home</Link>
          </li>
          <li className="text-secondary">/</li>
          <li>
            <Link href="/plants" className="text-secondary hover:text-primary transition-colors">Plants</Link>
          </li>
          <li className="text-secondary">/</li>
          <li className="text-primary font-medium">{plant.name}</li>
        </ol>
      </nav>

      <main className="max-w-container-max mx-auto px-margin-desktop py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-surface-container relative">
            <Image
              src={plant.image}
              alt={plant.name}
              fill
              className="object-cover"
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>

          <div className="space-y-8">
            <div>
              <span className="text-label-sm font-body font-semibold uppercase tracking-widest text-secondary">the collector's edit</span>
              <h1 className="text-headline-md font-heading text-primary mt-2">{plant.name}</h1>
              <p className="text-headline-sm font-heading text-primary mt-2">{plant.priceText}</p>
            </div>

            <div className="prose max-w-none text-secondary">
              <p className="text-body-lg mb-6">{plant.description}</p>
            </div>

            <div className="grid grid-cols-2 gap-4 bg-surface-container-low rounded-xl p-4 md:p-6 border border-outline-variant/30">
              <div>
                <span className="text-label-sm font-semibold text-secondary">Height</span>
                <p className="text-body-md text-primary font-medium">{plant.height}</p>
              </div>
              <div>
                <span className="text-label-sm font-semibold text-secondary">Pot Size</span>
                <p className="text-body-md text-primary font-medium">{plant.potSize}</p>
              </div>
              <div>
                <span className="text-label-sm font-semibold text-secondary">Light</span>
                <p className="text-body-md text-primary font-medium">{plant.light}</p>
              </div>
              <div>
                <span className="text-label-sm font-semibold text-secondary">Water</span>
                <p className="text-body-md text-primary font-medium">{plant.water}</p>
              </div>
              <div>
                <span className="text-label-sm font-semibold text-secondary">Humidity</span>
                <p className="text-body-md text-primary font-medium">{plant.humidity}</p>
              </div>
              <div>
                <span className="text-label-sm font-semibold text-secondary">Temperature</span>
                <p className="text-body-md text-primary font-medium">{plant.temperature}</p>
              </div>
              <div>
                <span className="text-label-sm font-semibold text-secondary">Soil</span>
                <p className="text-body-md text-primary font-medium">{plant.soil}</p>
              </div>
              <div>
                <span className="text-label-sm font-semibold text-secondary">Fertilizer</span>
                <p className="text-body-md text-primary font-medium">{plant.fertilizer}</p>
              </div>
              <div>
                <span className="text-label-sm font-semibold text-secondary">Best For</span>
                <p className="text-body-md text-primary font-medium">{plant.bestFor}</p>
              </div>
              <div>
                <span className="text-label-sm font-semibold text-secondary">Care Level</span>
                <p className="text-body-md text-primary font-medium">{plant.careLevel}</p>
              </div>
            </div>

            <AddToCartActions plant={plant} />

            <div className="flex items-center gap-4">
              <button className="p-3 border border-outline-variant/50 rounded-lg hover:bg-surface-container transition-colors" aria-label="Add to wishlist">
                <span className="material-symbols-outlined text-xl text-secondary">favorite</span>
              </button>
              <button className="p-3 border border-outline-variant/50 rounded-lg hover:bg-surface-container transition-colors" aria-label="Share">
                <span className="material-symbols-outlined text-xl text-secondary">share</span>
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
