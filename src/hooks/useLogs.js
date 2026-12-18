import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';

export function useLogs() {
  const [logs, setLogs] = useState([]);       // 불러온 조행기 목록
  const [loading, setLoading] = useState(true); // 불러오는 중 여부
  const [error, setError] = useState(null);     // 에러 메시지

  async function fetchLogs() {
    setLoading(true);
    setError(null);

    const { data, error: fetchError } = await supabase
      .from('fishing_logs')
      .select('*')
      .order('fishing_date', { ascending: false });

    if (fetchError) {
      setError(fetchError.message);
    } else {
      setLogs(data ?? []);
    }

    setLoading(false);
  }

  useEffect(() => {
    fetchLogs();
  }, []);

  return { logs, loading, error, refetch: fetchLogs };
}