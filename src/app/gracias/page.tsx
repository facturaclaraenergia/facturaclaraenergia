import type { Metadata } from "next";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Solicitud recibida — Factura Clara Energía",
};

export default function GraciasPage() {
  return (
    <>
      <main className="min-h-screen flex flex-col items-center justify-center bg-white px-4 py-20">
        <div className="max-w-lg mx-auto text-center">
          <div className="w-20 h-20 bg-[#d8f3dc] rounded-full flex items-center justify-center mx-auto mb-6 text-4xl">
            ✅
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            ¡Solicitud recibida!
          </h1>
          <p className="text-gray-600 text-lg mb-6 leading-relaxed">
            Hemos recibido tu factura y tus datos. En <strong>1–3 días laborables</strong> recibirás
            en tu email el análisis completo con todas nuestras observaciones.
          </p>

          <div className="bg-gray-50 rounded-2xl p-6 text-left space-y-3 mb-8">
            <p className="text-sm font-semibold text-gray-700 mb-3">¿Qué pasa ahora?</p>
            {[
              "Revisamos tu factura en detalle.",
              "Identificamos todos los conceptos y su significado.",
              "Detectamos si hay algo que pueda optimizarse.",
              "Te enviamos el informe por email, en lenguaje claro.",
            ].map((step, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className="w-6 h-6 bg-[#1a4731] text-white rounded-full flex items-center justify-center text-xs font-bold shrink-0">
                  {i + 1}
                </div>
                <p className="text-sm text-gray-600">{step}</p>
              </div>
            ))}
          </div>

          <p className="text-xs text-gray-400 mb-8">
            Si tienes alguna duda urgente o quieres añadir información, responde al email de confirmación
            que habrás recibido.
          </p>

          <a
            href="/"
            className="inline-block bg-[#1a4731] text-white px-8 py-3 rounded-xl font-semibold text-sm hover:bg-[#2d6a4f] transition-colors"
          >
            Volver al inicio
          </a>
        </div>
      </main>
      <Footer />
    </>
  );
}
