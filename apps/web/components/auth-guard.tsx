'use client';

import { useEffect, useState } from 'react';

export function useToken() {
  const [token, setToken] = useState<string | null>(null);
  useEffect(() => {
    const t = localStorage.getItem('token');
    if (!t) window.location.href = '/login';
    setToken(t);
  }, []);
  return token;
}
