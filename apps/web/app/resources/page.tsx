'use client';
import { Layout } from '@/components/layout';
import { useToken } from '@/components/auth-guard';
import { api } from '@/lib/api';
import { useEffect, useState } from 'react';

export default function ResourcesPage() {
  const token = useToken();
  const [resources, setResources] = useState<any[]>([]);
  useEffect(() => { if (token) api('/resources', token).then(setResources); }, [token]);

  return <Layout>
    <h1 className="text-2xl font-semibold mb-4">Derivación de recursos</h1>
    <div className="grid md:grid-cols-2 gap-4">
      {resources.map((r) => <div className="card" key={r.id}><h2 className="font-semibold">{r.name}</h2><p className="text-sm">{r.type}</p><p className="text-xs text-slate-500 mt-2">Plazas: {r.slotsAvailable}</p></div>)}
    </div>
  </Layout>;
}
