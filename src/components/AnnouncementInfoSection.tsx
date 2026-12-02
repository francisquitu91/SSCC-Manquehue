import { useEffect, useState } from 'react';
import { Loader2 } from 'lucide-react';
import { driveRoutesSupabase } from '../lib/supabase';

interface AnnouncementData {
  id: number;
  is_active: boolean;
  title: string;
  link_url?: string | null;
}

export default function AnnouncementInfoSection() {
  const [announcement, setAnnouncement] = useState<AnnouncementData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnnouncement();

    const intervalId = setInterval(fetchAnnouncement, 30000);

    return () => clearInterval(intervalId);
  }, []);

  const fetchAnnouncement = async () => {
    try {
      const { data, error } = await driveRoutesSupabase
        .from('announcement_popup')
        .select('*')
        .order('id', { ascending: true })
        .limit(1);

      if (error && error.code !== 'PGRST116') {
        console.error('Error fetching announcement info:', error);
        setAnnouncement(null);
        return;
      }

      if (data && data.length > 0 && data[0].is_active) {
        setAnnouncement(data[0]);
      } else {
        setAnnouncement(null);
      }
    } catch (error) {
      console.error('Error fetching announcement info:', error);
      setAnnouncement(null);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <button
        type="button"
        disabled
        className="inline-flex max-w-[18rem] flex-col items-center justify-center rounded-none border-2 border-white px-6 py-3 text-center text-xs font-bold uppercase leading-tight tracking-wide text-white drop-shadow-lg sm:text-sm"
      >
        <Loader2 className="h-5 w-5 animate-spin text-white/90" />
        <span className="mt-1">Ver aviso</span>
      </button>
    );
  }

  if (!announcement) {
    return null;
  }

  if (!announcement.link_url) {
    return null;
  }

  return (
    <a
      href={announcement.link_url}
      className="inline-flex max-w-[18rem] flex-col items-center justify-center rounded-none border-2 border-white px-6 py-3 text-center text-xs font-bold uppercase leading-tight tracking-wide text-white drop-shadow-lg transition-all duration-300 hover:bg-white hover:text-gray-800 sm:text-sm"
    >
      <span className="text-[9px] leading-none opacity-90">Ver</span>
      <span className="mt-1 whitespace-normal break-words leading-tight">
        {announcement.title}
      </span>
    </a>
  );
}