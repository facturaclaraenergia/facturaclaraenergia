export default function Hero() {
  return (
    <section className="bg-white pt-16 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 bg-[#d8f3dc] text-[#1a4731] text-sm font-medium px-4 py-1.5 rounded-full mb-6">
          <span className="w-2 h-2 bg-[#40916c] rounded-full"></span>
          Servicio independiente · Sin conflicto de interés
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
          ¿Pagas de más en{" "}
          <span className="text-[#1a4731]">luz o gas?</span>
        </h1>

        <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto mb-10 leading-relaxed">
          Reviso tu factura y te explico, en lenguaje claro, si puedes ahorrar
          o si te conviene quedarte como estás.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
          <a
            href="#formulario"
            className="bg-[#1a4731] text-white px-8 py-4 rounded-xl text-base font-semibold hover:bg-[#2d6a4f] transition-colors shadow-lg shadow-green-900/20"
          >
            Quiero revisar mi factura
          </a>
          <a
            href="#como-funciona"
            className="border-2 border-[#1a4731] text-[#1a4731] px-8 py-4 rounded-xl text-base font-semibold hover:bg-[#d8f3dc] transition-colors"
          >
            Ver cómo funciona
          </a>
        </div>

        <p className="text-sm text-gray-500 flex items-center justify-center gap-2">
          <svg className="w-4 h-4 text-[#40916c] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          No somos comercializadora. No cambiamos tu contrato sin tu autorización.
        </p>
      </div>

      {/* Stats strip */}
      <div className="max-w-4xl mx-auto mt-16 grid grid-cols-2 sm:grid-cols-4 gap-6">
        {[
          { num: "3 de cada 5", label: "hogares tienen la potencia mal contratada" },
          { num: "Muchos clientes", label: "pagan servicios extras que no necesitan" },
          { num: "Días 1–3", label: "tiempo de respuesta" },
          { num: "100%", label: "independiente, sin comisiones de compañías" },
        ].map((stat, i) => (
          <div key={i} className="text-center p-4 bg-gray-50 rounded-xl">
            <div className="text-[#1a4731] font-bold text-lg leading-tight mb-1">{stat.num}</div>
            <div className="text-xs text-gray-500 leading-snug">{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
