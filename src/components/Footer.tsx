import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-zinc-950 text-zinc-400 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <p className="font-[family-name:var(--font-archivo)] font-black text-2xl text-white uppercase tracking-tight mb-3">
              Product<span className="text-lime-400">Store</span>
            </p>
            <p className="text-sm leading-relaxed max-w-sm">
              Mini marketplace universitario construido con Node.js + Next.js. Tecnología al mejor precio.
            </p>
          </div>

          {/* Nav */}
          <div>
            <p className="text-xs font-semibold text-white uppercase tracking-widest mb-4">Tienda</p>
            <ul className="space-y-2 text-sm">
              <li><Link href="/" className="hover:text-white transition-colors">Productos</Link></li>
              <li><Link href="/admin" className="hover:text-white transition-colors">Admin</Link></li>
            </ul>
          </div>

          {/* Account */}
          <div>
            <p className="text-xs font-semibold text-white uppercase tracking-widest mb-4">Cuenta</p>
            <ul className="space-y-2 text-sm">
              <li><Link href="/login" className="hover:text-white transition-colors">Iniciar sesión</Link></li>
              <li><Link href="/register" className="hover:text-white transition-colors">Registrarse</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-zinc-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <p>© {new Date().getFullYear()} ProductStore. Todos los derechos reservados.</p>
          <p className="text-zinc-600">Semana 15 — Desarrollo de Aplicaciones Web Avanzado · TECSUP</p>
        </div>
      </div>
    </footer>
  );
}
