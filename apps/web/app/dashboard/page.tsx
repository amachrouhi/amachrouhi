'use client';

import { useEffect, useState } from 'react';
import { Layout } from '@/components/layout';
import { useToken } from '@/components/auth-guard';
import { api } from '@/lib/api';

export default function DashboardPage() {
  const token = useToken();
  const [data, setData] = useState<any>();

  useEffect(() => {
    if (!token) return;
    api('/analytics/dashboard', token).then(setData);
  }, [token]);

  return (
    <Layout>
      <h1 className="text-2xl font-semibold mb-4">Panel principal</h1>
      <p className="text-sm text-slate-600 mb-6">Orientación técnica para apoyar la intervención profesional, no diagnóstico clínico.</p>
      <div className="grid md:grid-cols-4 gap-4">
        {[
          ['Expedientes activos', data?.activeCases ?? '-'],
          ['Casos críticos', data?.criticalCases ?? '-'],
          ['Alertas pendientes', data?.pendingFollowups ?? '-'],
          ['Recursos activos', data?.resources ?? '-'],
        ].map(([label, value]) => (
          <div key={String(label)} className="card">
            <p className="text-xs uppercase text-slate-500">{label}</p>
            <p className="text-3xl font-bold mt-2">{value}</p>
          </div>
        ))}
      </div>
    </Layout>
  );
}
