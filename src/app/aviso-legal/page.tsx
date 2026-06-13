import type { Metadata } from "next";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Aviso Legal — Factura Clara Energía",
};

export default function AvisoLegalPage() {
  return (
    <>
      <header className="bg-white border-b border-gray-100 px-4 py-4">
        <div className="max-w-4xl mx-auto">
          <a href="/" className="flex items-center gap-2 w-fit">
            <span className="text-xl">⚡</span>
            <span className="font-bold text-[#1a4731]">Factura Clara Energía</span>
          </a>
        </div>
      </header>

      <main className="bg-white px-4 py-16">
        <div className="max-w-3xl mx-auto prose prose-sm prose-gray">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Aviso Legal</h1>
          <p className="text-gray-400 text-sm mb-10">Última actualización: junio de 2026</p>

          <div className="space-y-8 text-gray-600 text-sm leading-relaxed">
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mb-3">1. Identificación del titular</h2>
              <p>
                El presente sitio web es titularidad de <strong>Factura Clara Energía</strong>, servicio de
                auditoría y revisión independiente de facturas de energía domésticas y de pequeños negocios en España.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-gray-900 mb-3">2. Objeto del servicio</h2>
              <p>
                Factura Clara Energía es un servicio de asesoramiento informativo sobre facturas de electricidad
                y gas. <strong>No somos comercializadora de energía</strong>, no vendemos electricidad ni gas, y no
                estamos vinculados comercialmente con ninguna compañía del sector energético.
              </p>
              <p className="mt-3">
                El servicio consiste exclusivamente en el análisis de la información contenida en las facturas
                aportadas voluntariamente por el cliente, con el fin de ofrecer una explicación comprensible
                y orientaciones sobre posibles optimizaciones.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-gray-900 mb-3">3. Carácter informativo</h2>
              <p>
                Toda la información proporcionada tiene carácter orientativo y no constituye asesoramiento
                legal, fiscal ni contractual vinculante. No se garantiza ningún ahorro económico. Las
                recomendaciones emitidas son opiniones profesionales basadas en la información aportada por
                el cliente.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-gray-900 mb-3">4. Responsabilidad</h2>
              <p>
                Factura Clara Energía no será responsable de las decisiones tomadas por el usuario a partir
                de la información proporcionada. Cualquier cambio contractual o negociación con la compañía
                energética es responsabilidad exclusiva del usuario.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-gray-900 mb-3">5. Propiedad intelectual</h2>
              <p>
                Los contenidos de este sitio web —textos, diseño, logotipos e imágenes— son propiedad de
                Factura Clara Energía. Queda prohibida su reproducción sin autorización expresa.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-gray-900 mb-3">6. Legislación aplicable</h2>
              <p>
                El presente aviso legal se rige por la legislación española, en particular por la Ley 34/2002
                de Servicios de la Sociedad de la Información y de Comercio Electrónico (LSSI-CE).
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
