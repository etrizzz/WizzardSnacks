import { useEffect, useState } from 'react';
import { getMockRealtimeAnalytics, type RealtimeAnalytics } from '../data/mockRealtime';

export function useRealtimeAnalytics(refreshMs = 5000): RealtimeAnalytics {
  const [data, setData] = useState<RealtimeAnalytics>(() => getMockRealtimeAnalytics());

  useEffect(() => {
    const id = setInterval(() => {
      setData(getMockRealtimeAnalytics());
    }, refreshMs);

    return () => clearInterval(id);
  }, [refreshMs]);

  return data;
}
