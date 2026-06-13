const plans = [
  {
    name: "Revisión básica hogar",
    price: "15",
    badge: null,
    description: "Para quien quiere una primera opinión clara y rápida.",
    includes: [
      "1 factura (luz o gas)",
      "Resumen en lenguaje claro",
      "1 recomendación principal",
      "Respuesta en 1–3 días laborables",
    ],
    cta: "Empezar revisión básica",
  },
  {
    name: "Revisión completa hogar",
    price: "29",
    badge: "Más popular",
    description: "Para quienes tienen luz y gas y quieren una visión completa.",
    includes: [
      "Luz + gas (hasta 2 facturas)",
      "Explicación detallada de cada concepto",
      "Checklist para llamar a tu compañía",
      "Comparativa mercado libre vs. regulado",
      "Respuesta en 1–3 días laborables",
    ],
    cta: "Empezar revisión completa",
  },
  {
    name: "Revisión negocio / local",
    price: "desde 49",
    badge: null,
    description: "Para autónomos y negocios con facturas más complejas.",
    includes: [
      "Análisis de facturas del local",
      "Revisión de potencia y horarios",
      "Identificación de posibles mejoras",
      "Consulta de seguimiento incluida",
      "Respuesta en 2–5 días laborables",
    ],
    cta: "Solicitar revisión de negocio",
  },
];

export default function Pricing() {
  return (
    <section id="precio" className="bg-gray-50 py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <span className="text-[#40916c] font-semibold text-sm uppercase tracking-wider">Precios</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-2 mb-4">
            Transparencia también en el precio
          </h2>
          <p className="text-gray-600 text-lg max-w-xl mx-auto">
            Sin sorpresas. Precio fijo antes de empezar.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((plan, i) => (
            <div
              key={i}
              className={`relative bg-white rounded-2xl p-8 border-2 transition-shadow hover:shadow-lg ${
                plan.badge ? "border-[#1a4731] shadow-md" : "border-gray-100"
              }`}
            >
              {plan.badge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="bg-[#1a4731] text-white text-xs font-bold px-4 py-1 rounded-full">
                    {plan.badge}
                  </span>
                </div>
              )}

              <div className="mb-6">
                <h3 className="font-bold text-gray-900 text-lg mb-2">{plan.name}</h3>
                <p className="text-gray-500 text-sm">{plan.description}</p>
              </div>

              <div className="mb-6">
                <span className="text-4xl font-bold text-[#1a4731]">{plan.price}</span>
                <span className="text-gray-500 text-lg"> €</span>
                <span className="text-gray-400 text-sm ml-1">/ revisión</span>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.includes.map((item, j) => (
                  <li key={j} className="flex items-start gap-2.5 text-sm text-gray-600">
                    <svg className="w-5 h-5 text-[#40916c] shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>

              <a
                href="#formulario"
                className={`block text-center py-3 rounded-xl font-semibold text-sm transition-colors ${
                  plan.badge
                    ? "bg-[#1a4731] text-white hover:bg-[#2d6a4f]"
                    : "border-2 border-[#1a4731] text-[#1a4731] hover:bg-[#d8f3dc]"
                }`}
              >
                {plan.cta}
              </a>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <div className="inline-flex items-center gap-2 bg-white border border-gray-200 rounded-xl px-6 py-4 text-sm text-gray-600">
            <span className="text-xl">🤝</span>
            <span>
              <strong className="text-gray-800">Sin riesgo:</strong> Si no encontramos nada útil que comentar, te lo decimos claramente.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
