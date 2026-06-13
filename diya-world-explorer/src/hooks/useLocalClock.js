import { useEffect, useState } from 'react';

// Live local time for a given IANA timezone, formatted "LOCAL HH:MM".
export function useLocalClock(tz) {
  const [time, setTime] = useState('--:--');
  useEffect(() => {
    const tick = () => {
      try {
        const t = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: tz }).format(new Date());
        setTime(t);
      } catch (e) { /* invalid tz */ }
    };
    tick();
    const i = setInterval(tick, 30000);
    return () => clearInterval(i);
  }, [tz]);
  return time;
}
