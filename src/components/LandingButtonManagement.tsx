import { useEffect, useState } from 'react';
import { ArrowLeft, Save } from 'lucide-react';
import { driveRoutesSupabase } from '../lib/supabase';

interface LandingButtonManagementProps {
  onBack: () => void;
}

export default function LandingButtonManagement({ onBack }: LandingButtonManagementProps) {
  const [title, setTitle] = useState('');
  const [linkUrl, setLinkUrl] = useState('');
  const [isActive, setIsActive] = useState(true);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const load = async () => {
      const { data, error } = await driveRoutesSupabase
        .from('announcement_popup')
        .select('title,link_url,is_active')
        .eq('id', 5)
        .maybeSingle();

      if (!error && data) {
        setTitle(data.title || '');
        setLinkUrl(data.link_url || '');
        setIsActive(Boolean(data.is_active));
      }
      setLoading(false);
    };

    void load();
  }, []);

  const save = async () => {
    setSaving(true);
    const { error } = await driveRoutesSupabase
      .from('announcement_popup')
      .update({ title, link_url: linkUrl, is_active: isActive })
      .eq('id', 5);
    setSaving(false);

    if (error) {
      alert('Error al guardar el botón de portada');
      return;
    }
    alert('Botón de portada guardado exitosamente');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0b2540] to-[#08304a] px-4 py-8">
      <div className="mx-auto max-w-3xl rounded-2xl bg-white p-6 shadow-xl sm:p-8">
        <button onClick={onBack} className="mb-6 flex items-center gap-2 text-indigo-700 hover:text-indigo-900">
          <ArrowLeft className="h-5 w-5" />
          Volver al panel
        </button>
        <h1 className="text-3xl font-bold text-gray-900">Botón de la portada</h1>
        <p className="mt-2 text-gray-600">Este botón es independiente del popup emergente.</p>

        {loading ? (
          <p className="mt-8 text-gray-500">Cargando...</p>
        ) : (
          <div className="mt-8 space-y-5">
            <label className="block">
              <span className="mb-2 block font-semibold text-gray-700">Texto del botón</span>
              <input value={title} onChange={(e) => setTitle(e.target.value)} className="w-full rounded-lg border px-4 py-3" />
            </label>
            <label className="block">
              <span className="mb-2 block font-semibold text-gray-700">URL de destino</span>
              <input value={linkUrl} onChange={(e) => setLinkUrl(e.target.value)} className="w-full rounded-lg border px-4 py-3" />
            </label>
            <label className="flex items-center gap-3">
              <input type="checkbox" checked={isActive} onChange={(e) => setIsActive(e.target.checked)} />
              <span className="font-semibold text-gray-700">Mostrar botón en la portada</span>
            </label>
            <button
              onClick={save}
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-6 py-3 font-semibold text-white hover:bg-indigo-700 disabled:opacity-60"
            >
              <Save className="h-5 w-5" />
              {saving ? 'Guardando...' : 'Guardar botón'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
