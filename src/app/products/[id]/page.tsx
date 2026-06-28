import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Product, ApiResponse } from '@/types/product';
import ArrowBadgeButton from '@/components/ui/ArrowBadgeButton';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

async function getProduct(id: string): Promise<Product | null> {
  try {
    const res = await fetch(`${API_URL}/products/${id}`, { cache: 'no-store' });
    if (!res.ok) return null;
    const data: ApiResponse<Product> = await res.json();
    return data.success ? data.data : null;
  } catch { return null; }
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = await getProduct(id);
  if (!product) notFound();

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-zinc-500 hover:text-zinc-900 text-sm font-medium transition-colors mb-8"
      >
        ← Volver a productos
      </Link>

      <div className="grid md:grid-cols-2 gap-12">
        {/* Imagen */}
        <div className="bg-neutral-100 rounded-3xl overflow-hidden aspect-square relative">
          {product.imageUrl ? (
            <Image
              src={product.imageUrl}
              alt={product.nombre}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-7xl">🛍️</div>
          )}
        </div>

        {/* Info */}
        <div className="flex flex-col justify-center">
          {product.category && (
            <p className="text-xs font-bold text-lime-600 uppercase tracking-widest mb-3">
              {product.category.nombre}
            </p>
          )}
          <h1 className="font-[family-name:var(--font-archivo)] font-black text-4xl uppercase tracking-tight text-zinc-950 mb-4 leading-tight">
            {product.nombre}
          </h1>
          <p className="font-[family-name:var(--font-archivo)] font-black text-5xl text-zinc-950 mb-6">
            S/ {product.precio}
          </p>
          {product.descripcion && (
            <p className="text-zinc-500 leading-relaxed mb-8">{product.descripcion}</p>
          )}

          <div className="flex gap-3 flex-wrap">
            <ArrowBadgeButton label="Agregar al carrito" />
            <Link href="/">
              <ArrowBadgeButton label="Seguir comprando" dark />
            </Link>
          </div>

          <div className="mt-8 pt-8 border-t border-zinc-100 text-xs text-zinc-400">
            ID del producto: {product.id}
          </div>
        </div>
      </div>
    </div>
  );
}
