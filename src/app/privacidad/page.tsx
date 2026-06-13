import type { Metadata } from "next";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Política de Privacidad — Factura Clara Energía",
};

export default function PrivacidadPage() {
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
        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Política de Privacidad</h1>
          <p className="text-gray-400 text-sm mb-10">Última actualización: junio de 2026</p>

          <div className="space-y-8 text-gray-600 text-sm leading-relaxed">
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mb-3">1. Responsable del tratamiento</h2>
              <p>
                El responsable del tratamiento de datos personales es <strong>Factura Clara Energía</strong>.
                Para cualquier consulta relacionada con el tratamiento de tus datos, puedes escribirnos
                a través del formulario disponible en la web.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-gray-900 mb-3">2. Datos que recopilamos</h2>
              <p>Recopilamos los siguientes datos a través del formulario de solicitud:</p>
              <ul className="mt-3 space-y-2 list-disc list-inside">
                <li>Nombre</li>
                <li>Dirección de email</li>
                <li>Número de teléfono (opcional)</li>
                <li>Tipo de cliente (hogar, autónomo, negocio)</li>
                <li>Gasto mensual aproximado</li>
                <li>Nombre de la compañía energética actual</li>
                <li>Comentarios adicionales (opcionales)</li>
                <li>Copia de factura energética (PDF, JPG o PNG)</li>
              </ul>
              <p className="mt-3">
                <strong>No recopilamos</strong> DNI/NIF, datos bancarios, IBAN, contraseñas ni credenciales
                de acceso a portales de compañías energéticas.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-gray-900 mb-3">3. Finalidad del tratamiento</h2>
              <p>Los datos recogidos se utilizan exclusivamente para:</p>
              <ul className="mt-3 space-y-2 list-disc list-inside">
                <li>Realizar el análisis de la factura energética solicitado.</li>
                <li>Enviar el informe de revisión al email proporcionado.</li>
                <li>Responder a consultas o dudas relacionadas con el servicio.</li>
              </ul>
              <p className="mt-3">
                No utilizamos los datos para publicidad, ni los cedemos a terceros comerciales ni a compañías energéticas.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-gray-900 mb-3">4. Base legal</h2>
              <p>
                El tratamiento se basa en el <strong>consentimiento expreso</strong> del usuario, otorgado
                mediante el checkbox del formulario, de conformidad con el Reglamento (UE) 2016/679 (RGPD)
                y la Ley Orgánica 3/2018 (LOPDGDD).
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-gray-900 mb-3">5. Conservación de datos</h2>
              <p>
                Los datos y la factura aportada se conservarán durante el tiempo necesario para prestar el
                servicio y, como máximo, durante 12 meses desde la finalización del mismo, salvo obligación
                legal de conservación superior.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-gray-900 mb-3">6. Derechos del usuario</h2>
              <p>Puedes ejercer los siguientes derechos en cualquier momento:</p>
              <ul className="mt-3 space-y-2 list-disc list-inside">
                <li><strong>Acceso:</strong> conocer qué datos tenemos sobre ti.</li>
                <li><strong>Rectificación:</strong> corregir datos incorrectos.</li>
                <li><strong>Supresión:</strong> solicitar la eliminación de tus datos.</li>
                <li><strong>Portabilidad:</strong> recibir tus datos en formato estructurado.</li>
                <li><strong>Oposición:</strong> oponerte al tratamiento de tus datos.</li>
                <li><strong>Retirar el consentimiento</strong> en cualquier momento.</li>
              </ul>
              <p className="mt-3">
                Para ejercer estos derechos, contáctanos a través del formulario de la web. También tienes
                derecho a presentar una reclamación ante la{" "}
                <strong>Agencia Española de Protección de Datos (AEPD)</strong>.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-gray-900 mb-3">7. Seguridad</h2>
              <p>
                Aplicamos medidas técnicas y organizativas adecuadas para proteger los datos personales
                contra accesos no autorizados, pérdida o divulgación. La transferencia de información
                se realiza a través de conexiones cifradas (HTTPS).
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
