import Link from 'next/link';
import Image from 'next/image';
import { Product, ApiResponse } from '@/types/product';
import ArrowBadgeButton from '@/components/ui/ArrowBadgeButton';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

interface Category { id: number; nombre: string; }

async function getProducts(categoryId?: string): Promise<Product[]> {
  try {
    const url = categoryId
      ? `${API_URL}/products?categoryId=${categoryId}`
      : `${API_URL}/products`;
    const res = await fetch(url, { cache: 'no-store' });
    if (!res.ok) return [];
    const data: ApiResponse<Product[]> = await res.json();
    return data.success ? data.data : [];
  } catch { return []; }
}

async function getCategories(): Promise<Category[]> {
  try {
    const res = await fetch(`${API_URL}/categories`, { cache: 'no-store' });
    if (!res.ok) return [];
    const data: ApiResponse<Category[]> = await res.json();
    return data.success ? data.data : [];
  } catch { return []; }
}

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  const [products, categories] = await Promise.all([getProducts(category), getCategories()]);

  return (
    <>
      {/* Hero */}
      <section className="bg-zinc-950 text-white py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <p className="text-lime-400 text-xs font-semibold uppercase tracking-[0.2em] mb-4">
            Mini Marketplace · TECSUP
          </p>
          <h1 className="font-[family-name:var(--font-archivo)] font-black text-5xl md:text-7xl uppercase tracking-tight leading-none mb-6">
            Tecnología<br />
            <span className="text-lime-300">al mejor</span><br />
            precio.
          </h1>
          <p className="text-zinc-400 max-w-md mb-8 text-base leading-relaxed">
            Encuentra laptops, periféricos, monitores y más. Catálogo actualizado en tiempo real.
          </p>
          <Link href="#catalogo">
            <ArrowBadgeButton label="Ver catálogo" />
          </Link>
        </div>
      </section>

      {/* Catálogo */}
      <section id="catalogo" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-10">
          <h2 className="font-[family-name:var(--font-archivo)] font-extrabold text-3xl uppercase tracking-tight text-zinc-950">
            Productos
          </h2>
          {/* Filtro categorías */}
          {categories.length > 0 && (
            <div className="flex flex-wrap gap-2">
              <Link
                href="/"
                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition border ${
                  !category
                    ? 'bg-zinc-950 text-white border-zinc-950'
                    : 'border-zinc-200 text-zinc-600 hover:border-zinc-400'
                }`}
              >
                Todos
              </Link>
              {categories.map((cat) => (
                <Link
                  key={cat.id}
                  href={`/?category=${cat.id}`}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold transition border ${
                    category === String(cat.id)
                      ? 'bg-zinc-950 text-white border-zinc-950'
                      : 'border-zinc-200 text-zinc-600 hover:border-zinc-400'
                  }`}
                >
                  {cat.nombre}
                </Link>
              ))}
            </div>
          )}
        </div>

        {products.length === 0 ? (
          <div className="text-center py-24 text-zinc-400">No hay productos disponibles.</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <Link
                key={product.id}
                href={`/products/${product.id}`}
                className="group bg-neutral-100 rounded-3xl p-6 flex flex-col gap-4 hover:shadow-xl transition-shadow"
              >
                {/* Imagen */}
                <div className="bg-white rounded-2xl overflow-hidden aspect-video relative">
                  {product.imageUrl ? (
                    <Image
                      src={product.imageUrl}
                      alt={product.nombre}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-4xl">🛍️</div>
                  )}
                </div>

                {/* Meta */}
                {product.category && (
                  <p className="text-xs font-bold text-lime-600 uppercase tracking-widest">
                    {product.category.nombre}
                  </p>
                )}
                <h3 className="font-[family-name:var(--font-archivo)] font-bold text-lg text-zinc-900 leading-tight">
                  {product.nombre}
                </h3>
                {product.descripcion && (
                  <p className="text-zinc-500 text-sm leading-relaxed line-clamp-2 flex-1">
                    {product.descripcion}
                  </p>
                )}
                <div className="flex items-center justify-between mt-auto">
                  <p className="font-[family-name:var(--font-archivo)] font-black text-2xl text-zinc-950">
                    S/ {product.precio}
                  </p>
                  <span className="w-9 h-9 rounded-full bg-zinc-950 text-lime-300 flex items-center justify-center text-lg group-hover:bg-lime-300 group-hover:text-zinc-950 transition-colors">
                    →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
