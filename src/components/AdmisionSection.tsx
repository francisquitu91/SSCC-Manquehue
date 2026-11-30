import React, { useState, useEffect } from 'react';
import { ArrowLeft, ArrowUpRight, GraduationCap, Image } from 'lucide-react';

interface AdmisionSectionProps {
  onBack: () => void;
}

const AdmisionSection: React.FC<AdmisionSectionProps> = ({ onBack }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className={`min-h-screen bg-white text-[#20315f] transition-opacity duration-1000 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
      <div className="bg-white shadow-lg">
        <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
          <button
            onClick={onBack}
            className="group mb-4 flex items-center text-[#20315f] transition-all duration-300 hover:opacity-75"
          >
            <ArrowLeft className="mr-2 h-5 w-5 transition-transform group-hover:-translate-x-1" />
            Volver al inicio
          </button>
          <h1 className={`text-4xl font-bold text-[#20315f] transition-all duration-1000 md:text-5xl ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            Admisión Pre Kínder
          </h1>
        </div>
      </div>

      <nav aria-label="Accesos rápidos de admisión" className="sticky top-0 z-40 border-b border-[#20315f]/20 bg-white shadow-md">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex overflow-x-auto hide-scrollbar">
            <button
              onClick={() => scrollToSection('portada-admision')}
              className="flex flex-shrink-0 items-center space-x-2 whitespace-nowrap border-b-2 border-transparent px-6 py-4 text-[#20315f] transition-all duration-300 hover:border-[#20315f] hover:bg-[#a7d7ef]/20 hover:text-[#20315f]"
            >
              <Image aria-hidden="true" className="h-5 w-5" />
              <span className="font-semibold">Portada</span>
            </button>
            <button
              onClick={() => scrollToSection('proceso-admision')}
              className="flex flex-shrink-0 items-center space-x-2 whitespace-nowrap border-b-2 border-transparent px-6 py-4 text-[#20315f] transition-all duration-300 hover:border-[#20315f] hover:bg-[#a7d7ef]/20 hover:text-[#20315f]"
            >
              <GraduationCap aria-hidden="true" className="h-5 w-5" />
              <span className="font-semibold">Proceso de postulación</span>
            </button>
          </div>
        </div>
      </nav>

      <section id="portada-admision" aria-label="Portada de admisión Pre Kínder 2028" className="scroll-mt-24 bg-white">
        <picture>
          <source media="(max-width: 767px)" srcSet="https://i.postimg.cc/vB4nPYx9/admisionfotocelular.jpg" />
          <img
            src="https://i.postimg.cc/Hn4kzRzz/fotoportadacomputador.jpg"
            alt="Portada de admisión del Colegio SSCC Manquehue"
            className="block h-auto w-full"
          />
        </picture>
      </section>

      <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <section
          id="proceso-admision"
          aria-labelledby="prekinder-admission-heading"
          className={`scroll-mt-24 rounded-3xl border border-[#20315f]/20 bg-white p-8 shadow-xl transition-all duration-1000 sm:p-10 lg:p-14 ${isVisible ? 'opacity-100' : 'opacity-0'}`}
        >
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.18em] text-[#20315f]">
            Proceso de postulación 2028
          </p>
          <h2
            id="prekinder-admission-heading"
            className="mb-6 text-3xl font-bold leading-tight text-[#20315f] sm:text-4xl"
          >
            Abierta admisión Pre Kínder 2028
          </h2>
          <p className="mb-5 text-justify text-base leading-7 text-[#20315f] sm:text-lg">
            En el Colegio SSCC Manquehue formamos mucho más que buenos estudiantes: formamos
            personas que piensan, escuchan y ponen sus talentos al servicio de los demás. Creemos
            en una educación que combina excelencia académica, valores y comunidad.
          </p>
          <p className="mb-5 text-justify text-lg leading-7 text-[#20315f] sm:text-xl">
            Porque el futuro va a necesitar inteligencia, sí. Pero, sobre todo, va a necesitar
            <span className="font-semibold text-[#20315f]"> corazón.</span>
          </p>
          <p className="mb-8 text-justify text-lg font-bold leading-7 text-[#20315f] sm:text-xl">
            ¡Bienvenidos los nuevos Manquehuinos de corazón!
          </p>
          <div className="flex justify-center">
            <a
              href="https://manquehue.postulaciones.colegium.com/loginColegio"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#a7d7ef] px-6 py-4 text-center font-semibold text-[#20315f] shadow-lg transition-colors hover:brightness-95 focus:outline-none focus:ring-2 focus:ring-[#20315f] focus:ring-offset-2"
            >
              Ingresa aquí para comenzar tu proceso de postulación
              <ArrowUpRight aria-hidden="true" className="h-5 w-5 shrink-0" />
            </a>
          </div>
        </section>
      </main>
    </div>
  );
};

export default AdmisionSection;
