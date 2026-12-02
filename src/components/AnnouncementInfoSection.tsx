import { useEffect, useState } from 'react';
import { ArrowRight, Download, Loader2, X } from 'lucide-react';
import { driveRoutesSupabase } from '../lib/supabase';
import { handleProtectedDownload } from '../lib/downloadRateLimit';

interface AnnouncementData {
  id: number;
  is_active: boolean;
  title: string;
  message: string;
  document_url: string | null;
  document_name: string | null;
  image_url?: string | null;
  image_name?: string | null;
  image_enabled?: boolean;
  link_url?: string | null;
  link_text?: string | null;
}

export default function AnnouncementInfoSection() {
  const [announcement, setAnnouncement] = useState<AnnouncementData | null>(null);
  const [loading, setLoading] = useState(true);
  const [isMobilePopupOpen, setIsMobilePopupOpen] = useState(false);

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

  const openMobilePopup = () => setIsMobilePopupOpen(true);
  const closeMobilePopup = () => setIsMobilePopupOpen(false);

  if (loading) {
    return (
      <button
        type="button"
        disabled
        className="inline-flex items-center justify-center rounded-none border-2 border-white px-8 py-3 text-sm font-bold uppercase tracking-wide text-white drop-shadow-lg sm:hidden"
      >
        <Loader2 className="h-5 w-5 animate-spin text-white/90" />
        <span className="ml-2">Ver aviso</span>
      </button>
    );
  }

  if (!announcement) {
    return null;
  }

  return (
    <>
      <button
        type="button"
        onClick={openMobilePopup}
        className="inline-flex max-w-[18rem] flex-col items-center justify-center rounded-none border-2 border-white px-4 py-3 text-center text-[10px] font-bold uppercase leading-tight tracking-wide text-white drop-shadow-lg transition-all duration-300 hover:bg-white hover:text-gray-800 sm:hidden"
      >
        <span className="text-[9px] leading-none opacity-90">Ver</span>
        <span className="mt-1 whitespace-normal break-words text-[10px] leading-tight">
          {announcement.title}
        </span>
      </button>

      {isMobilePopupOpen && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center bg-black/55 p-4 sm:hidden">
          <div className="w-full max-w-sm rounded-3xl bg-white shadow-2xl">
            <div className="flex items-start justify-between gap-3 border-b border-gray-100 px-5 py-4">
              <div className="min-w-0">
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-slate-500">Aviso activo</p>
                <h3 className="mt-1 text-sm font-semibold text-slate-900">{announcement.title}</h3>
              </div>
              <button
                type="button"
                onClick={closeMobilePopup}
                className="rounded-full p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-800"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-4 px-5 py-4">
              <p className="whitespace-pre-line text-sm leading-relaxed text-slate-700">
                {announcement.message}
              </p>
              <div className="flex flex-col gap-2">
                {announcement.document_url && (
                  <button
                    type="button"
                    onClick={handleProtectedDownload(announcement.document_url, announcement.document_name || 'documento')}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white"
                  >
                    <Download className="h-4 w-4" />
                    Descargar adjunto
                  </button>
                )}
                {announcement.link_url && announcement.link_text && (
                  <a
                    href={announcement.link_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-900"
                  >
                    {announcement.link_text}
                    <ArrowRight className="h-4 w-4" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}