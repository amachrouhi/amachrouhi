import './globals.css';

export const metadata = {
  title: 'SIAJ PRO / SIAJ2026',
  description: 'Sistema Inteligente de Análisis Juvenil',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
