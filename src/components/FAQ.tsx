"use client";

import { useState } from "react";

const faqs = [
  {
    q: "¿Sois una comercializadora de energía?",
    a: "No. Somos un servicio independiente de análisis y revisión de facturas. No vendemos energía ni tenemos acuerdos comerciales con ninguna compañía eléctrica o gasista. Nuestra única fuente de ingresos es el pago directo del cliente por el servicio de revisión.",
  },
  {
    q: "¿Me vais a cambiar de compañía sin avisarme?",
    a: "Absolutamente no. No tenemos capacidad ni acceso para modificar ningún contrato. Nuestro trabajo es exclusivamente analizar la información que tú nos proporcionas y ofrecerte una opinión. Cualquier cambio contractual lo tendrías que hacer tú directamente con tu compañía.",
  },
  {
    q: "¿Necesitáis mi DNI o mis datos bancarios?",
    a: "No. Para revisar tu factura solo necesitamos la propia factura (en PDF o imagen) y tus datos de contacto básicos para poder enviarte el informe. Nunca pedimos DNI, IBAN, ni acceso a tu área de cliente.",
  },
  {
    q: "¿Podéis garantizar que voy a ahorrar?",
    a: "No. Sería deshonesto prometerte un ahorro garantizado sin haber visto tu factura. Lo que sí garantizamos es que recibirás un análisis honesto: si encontramos margen de mejora, te lo explicamos; si creemos que ya tienes una tarifa razonable, también te lo decimos claramente.",
  },
  {
    q: "¿Sirve también para revisar facturas de gas?",
    a: "Sí. Revisamos facturas de gas natural: tarifa TUR, precio del término variable, término fijo, contador y posibles servicios adicionales incluidos en la factura.",
  },
  {
    q: "¿El servicio sirve para negocios y locales comerciales?",
    a: "Sí. Tenemos una revisión específica para negocios que incluye el análisis de la potencia contratada según los horarios de actividad, el tipo de tarifa (2.0TD, 3.0TD) y las posibilidades de ajuste.",
  },
  {
    q: "¿Qué hago si tengo una cláusula de permanencia en mi contrato?",
    a: "Parte del análisis incluye identificar si tienes permanencia y cuándo finaliza. Con esa información podrás saber en qué momento te conviene actuar (cambiar, renegociar, etc.) sin pagar penalizaciones. Nosotros no gestionamos la baja, pero te explicamos el escenario completo.",
  },
];

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border border-gray-200 rounded-xl overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-5 text-left hover:bg-gray-50 transition-colors"
      >
        <span className="font-medium text-gray-900 text-sm pr-4">{q}</span>
        <svg
          className={`w-5 h-5 text-[#40916c] shrink-0 transition-transform ${open ? "rotate-180" : ""}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      {open && (
        <div className="px-5 pb-5">
          <p className="text-gray-600 text-sm leading-relaxed">{a}</p>
        </div>
      )}
    </div>
  );
}

export default function FAQ() {
  return (
    <section id="preguntas" className="bg-gray-50 py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <span className="text-[#40916c] font-semibold text-sm uppercase tracking-wider">FAQ</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-2 mb-4">
            Preguntas frecuentes
          </h2>
          <p className="text-gray-600">
            Resolvemos las dudas más habituales antes de que las tengas.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <FAQItem key={i} q={faq.q} a={faq.a} />
          ))}
        </div>

        <div className="mt-10 text-center">
          <p className="text-gray-500 text-sm">
            ¿Tienes otra pregunta?{" "}
            <a href="#formulario" className="text-[#1a4731] font-semibold hover:underline">
              Escríbenos en el formulario
            </a>{" "}
            y te respondemos.
          </p>
        </div>
      </div>
    </section>
  );
}
