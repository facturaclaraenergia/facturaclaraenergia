const items = [
  {
    icon: "⚡",
    title: "Potencia contratada",
    desc: "Si tienes más (o menos) potencia de la que realmente necesitas para tu hogar o negocio.",
  },
  {
    icon: "💰",
    title: "Precio de energía",
    desc: "Cuánto pagas por kWh y si el precio pactado es razonable según el mercado actual.",
  },
  {
    icon: "➕",
    title: "Servicios extra",
    desc: "Seguros, mantenimientos o servicios adicionales incluidos en tu factura que quizás no necesitas.",
  },
  {
    icon: "🔒",
    title: "Permanencias",
    desc: "Si estás atado a un contrato y cuándo termina ese compromiso de permanencia.",
  },
  {
    icon: "🏪",
    title: "Mercado libre vs. regulado",
    desc: "Si te conviene más el PVPC o tu tarifa actual según tu perfil de consumo.",
  },
  {
    icon: "🔥",
    title: "Gas TUR",
    desc: "Si eres elegible para la Tarifa de Último Recurso de gas y si te compensa.",
  },
  {
    icon: "🚨",
    title: "Posibles errores o cobros raros",
    desc: "Detectamos conceptos inusuales, importes duplicados o cargos que no deberían estar ahí.",
  },
  {
    icon: "💡",
    title: "Recomendaciones de consumo",
    desc: "Sugerencias concretas sobre cuándo consumir y cómo ajustar hábitos para pagar menos.",
  },
];

export default function WhatWeReview() {
  return (
    <section className="bg-gray-50 py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <span className="text-[#40916c] font-semibold text-sm uppercase tracking-wider">Análisis</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-2 mb-4">
            Qué revisamos en tu factura
          </h2>
          <p className="text-gray-600 text-lg max-w-xl mx-auto">
            Analizamos punto por punto todo lo que aparece en tu factura y lo que debería aparecer y no aparece.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {items.map((item, i) => (
            <div
              key={i}
              className="bg-white border border-gray-100 rounded-xl p-6 hover:border-[#40916c] hover:shadow-md transition-all"
            >
              <div className="text-3xl mb-4">{item.icon}</div>
              <h3 className="font-semibold text-gray-900 mb-2">{item.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
