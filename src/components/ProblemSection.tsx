const problems = [
  {
    icon: "⚡",
    title: "Potencia contratada",
    desc: "¿Tienes más potencia de la que necesitas? Muchos hogares pagan por potencia que nunca usan.",
  },
  {
    icon: "🏪",
    title: "Mercado libre vs. regulado",
    desc: "El mercado libre no siempre es más barato. Depende de tu consumo y de cuándo consumes.",
  },
  {
    icon: "🛠️",
    title: "Servicios de mantenimiento",
    desc: "Seguros y revisiones incluidos en la factura que quizás ya tienes cubiertos por otra vía.",
  },
  {
    icon: "🔒",
    title: "Permanencias ocultas",
    desc: "Contratos con cláusulas de permanencia que nadie te explicó bien al firmar.",
  },
  {
    icon: "💶",
    title: "Precio por kWh",
    desc: "¿Sabes cuánto pagas exactamente por cada kilovatio hora? ¿Es competitivo en el mercado actual?",
  },
  {
    icon: "🔥",
    title: "Gas TUR y tarifas reguladas",
    desc: "La Tarifa de Último Recurso del gas tiene reglas propias. No todo el mundo sabe que puede acceder a ella.",
  },
  {
    icon: "⏰",
    title: "Descuentos que caducan",
    desc: "Ofertas de bienvenida que expiran y dejan de aplicarse sin que nadie te avise.",
  },
  {
    icon: "❓",
    title: "Conceptos incomprensibles",
    desc: "\"Término de potencia\", \"peajes de acceso\", \"complemento de reactiva\"… Nadie sabe qué es eso.",
  },
];

export default function ProblemSection() {
  return (
    <section className="bg-[#1a4731] py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Tu factura de energía es difícil de entender. A propósito.
          </h2>
          <p className="text-[#d8f3dc] text-lg max-w-2xl mx-auto">
            Las compañías energéticas no tienen ningún incentivo para que entiendas bien lo que pagas.
            Aquí están los puntos que más confusión generan:
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {problems.map((p, i) => (
            <div key={i} className="bg-white/10 border border-white/20 rounded-xl p-5 hover:bg-white/15 transition-colors">
              <div className="text-2xl mb-3">{p.icon}</div>
              <h3 className="font-semibold text-white mb-2 text-sm">{p.title}</h3>
              <p className="text-[#d8f3dc]/80 text-xs leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a
            href="#formulario"
            className="bg-white text-[#1a4731] px-8 py-4 rounded-xl text-base font-semibold hover:bg-[#d8f3dc] transition-colors inline-block"
          >
            Quiero que revisen mi factura
          </a>
        </div>
      </div>
    </section>
  );
}
