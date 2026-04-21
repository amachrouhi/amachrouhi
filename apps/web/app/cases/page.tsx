'use client';

import { Layout } from '@/components/layout';
import { useToken } from '@/components/auth-guard';
import { api } from '@/lib/api';
import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function CasesPage() {
  const token = useToken();
  const [cases, setCases] = useState<any[]>([]);
  const [q, setQ] = useState('');

  useEffect(() => {
    if (!token) return;
    api(`/cases${q ? `?q=${encodeURIComponent(q)}` : ''}`, token).then(setCases);
  }, [token, q]);

  return (
    <Layout>
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-semibold">Gestión de expedientes</h1>
      </div>
      <input className="w-full max-w-md rounded border p-2 mb-4" placeholder="Buscar por nombre, NIE, expediente" value={q} onChange={(e)=>setQ(e.target.value)} />
      <div className="card overflow-auto">
        <table className="w-full text-sm">
          <thead><tr className="text-left text-slate-500"><th>Expediente</th><th>Joven</th><th>Estado</th><th>Riesgo</th></tr></thead>
          <tbody>
            {cases.map((c) => (
              <tr key={c.id} className="border-t">
                <td className="py-2"><Link className="text-blue-700" href={`/cases/${c.id}`}>{c.caseCode}</Link></td>
                <td>{c.firstName} {c.lastName}</td>
                <td>{c.status}</td>
                <td>{c.riskScores?.[0]?.overallLevel ?? 'N/A'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Layout>
  );
}
