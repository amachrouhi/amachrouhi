import Link from 'next/link';

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen grid grid-cols-[250px_1fr]">
      <aside className="bg-brand-900 text-white p-5 space-y-6">
        <h1 className="text-lg font-bold">SIAJ PRO / SIAJ2026</h1>
        <nav className="space-y-2 text-sm">
          <Link className="block hover:text-blue-200" href="/dashboard">Dashboard</Link>
          <Link className="block hover:text-blue-200" href="/cases">Expedientes</Link>
          <Link className="block hover:text-blue-200" href="/resources">Recursos</Link>
          <Link className="block hover:text-blue-200" href="/analytics">Analítica</Link>
          <Link className="block hover:text-blue-200" href="/settings">Configuración</Link>
        </nav>
      </aside>
      <main className="p-6">{children}</main>
    </div>
  );
}
