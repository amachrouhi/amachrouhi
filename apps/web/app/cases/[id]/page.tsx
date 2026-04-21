'use client';

import { Layout } from '@/components/layout';
import { useToken } from '@/components/auth-guard';
import { api } from '@/lib/api';
import { useEffect, useState } from 'react';

export default function CaseDetailPage({ params }: { params: { id: string } }) {
  const token = useToken();
  const [data, setData] = useState<any>();

  useEffect(() => {
    if (!token) return;
    api(`/cases/${params.id}`, token).then(setData);
  }, [token, params.id]);

  return (
    <Layout>
      <h1 className="text-2xl font-semibold">{data?.caseCode} · {data?.firstName} {data?.lastName}</h1>
      <div className="grid md:grid-cols-2 gap-4 mt-4">
        <div className="card">
          <h2 className="font-semibold mb-2">Semáforo de riesgo</h2>
          <p>Nivel global: <strong>{data?.riskScores?.[0]?.overallLevel ?? 'Sin valoración'}</strong></p>
          <p className="text-sm text-slate-600 mt-2">{data?.riskScores?.[0]?.explanation}</p>
        </div>
        <div className="card">
          <h2 className="font-semibold mb-2">Recomendación de recursos</h2>
          <ul className="list-disc pl-4 text-sm">
            {data?.resourceMatches?.map((m: any) => <li key={m.id}>{m.resource.name} · score {m.score}</li>)}
          </ul>
        </div>
      </div>
    </Layout>
  );
}
