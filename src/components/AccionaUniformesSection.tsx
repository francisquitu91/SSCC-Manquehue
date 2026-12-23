import { Shirt } from 'lucide-react';

export default function AccionaUniformesSection() {
  return (
    <section className="bg-white py-10 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-2xl bg-white shadow-xl ring-1 ring-gray-100">
          <div className="grid lg:grid-cols-2">
            <a
              href="https://www.accionauniformes.cl/"
              target="_blank"
              rel="noopener noreferrer"
              className="block bg-gray-50"
            >
              <img
                src="https://i.postimg.cc/9ft7mFhd/ayudamutuadisenosintitulo1953.png"
                alt="Uniformes Acciona"
                className="h-full min-h-64 w-full object-contain"
              />
            </a>

            <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
              <div className="mb-4 flex items-center gap-3 text-indigo-700">
                <Shirt className="h-7 w-7" />
                <h2 className="text-2xl sm:text-3xl font-bold text-[#2E3A87]">
                  Uniformes disponibles en Acciona
                </h2>
              </div>
              <div className="space-y-4 text-base leading-relaxed text-gray-700">
                <p>
                  El uniforme del colegio se vende en la oficina de Acciona que estará abierta todos los días hasta el viernes 15 de enero en el horario de 9:00 a 13:00 hrs.
                </p>
                <p>
                  Volveremos a abrir el lunes 22 de febrero en el mismo horario. A partir del lunes 1 de marzo retomaremos el horario normal de 8:00 a 14:00 hrs.
                </p>
                <p>
                  También puedes comprar tus uniformes en{' '}
                  <a
                    href="https://www.accionauniformes.cl/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-indigo-700 underline hover:text-indigo-900"
                  >
                    www.accionauniformes.cl
                  </a>
                  {' '}con retiro en tienda o despacho a domicilio.
                </p>
              </div>
              <a
                href="https://www.accionauniformes.cl/"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex w-full items-center justify-center rounded-lg bg-indigo-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-indigo-700 sm:w-fit"
              >
                Comprar en Acciona
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
