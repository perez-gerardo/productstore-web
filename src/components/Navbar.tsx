'use client';

import Link from 'next/link';
import { ShoppingBag, User, Settings } from 'lucide-react';
import { useEffect, useState } from 'react';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

interface AuthUser {
  id: number;
  email: string;
  rol: 'CUSTOMER' | 'ADMIN';
}

export default function Navbar() {
  const [user, setUser] = useState<AuthUser | null>(null);

  useEffect(() => {
    fetch(`${API_URL}/auth/me`, { credentials: 'include' })
      .then((r) => r.json())
      .then((d) => { if (d.success) setUser(d.data); })
      .catch(() => {});
  }, []);

  const handleLogout = async () => {
    await fetch(`${API_URL}/auth/logout`, { method: 'POST', credentials: 'include' });
    setUser(null);
    window.location.href = '/';
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-zinc-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center h-16 gap-8">
          {/* Links izquierda */}
          <div className="hidden md:flex items-center gap-6 text-sm font-medium text-zinc-500">
            <Link href="/" className="hover:text-zinc-900 transition-colors">Productos</Link>
            {user?.rol === 'ADMIN' && (
              <Link href="/admin" className="hover:text-zinc-900 transition-colors">Admin</Link>
            )}
          </div>

          {/* Logo centrado */}
          <Link
            href="/"
            className="flex-1 text-center font-[family-name:var(--font-archivo)] font-black text-xl tracking-tight text-zinc-950 uppercase"
          >
            Product<span className="text-lime-400">Store</span>
          </Link>

          {/* Iconos derecha */}
          <div className="flex items-center gap-4">
            {user ? (
              <>
                {user.rol === 'ADMIN' && (
                  <Link href="/admin" className="text-zinc-400 hover:text-zinc-900 transition-colors" title="Admin">
                    <Settings size={18} />
                  </Link>
                )}
                <button
                  onClick={handleLogout}
                  className="text-zinc-400 hover:text-zinc-900 transition-colors text-xs font-medium"
                  title="Cerrar sesión"
                >
                  <User size={18} />
                </button>
              </>
            ) : (
              <Link href="/login" className="text-zinc-400 hover:text-zinc-900 transition-colors text-xs font-medium flex items-center gap-1">
                <User size={18} />
                <span className="hidden md:inline">Iniciar sesión</span>
              </Link>
            )}
            <Link href="/" className="text-zinc-400 hover:text-zinc-900 transition-colors" title="Tienda">
              <ShoppingBag size={18} />
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
