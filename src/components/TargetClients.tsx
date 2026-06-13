const clients = [
  {
    icon: "🏠",
    title: "Hogares",
    desc: "Familias que quieren entender si pagan lo justo y si pueden optimizar su factura doméstica.",
  },
  {
    icon: "💼",
    title: "Autónomos",
    desc: "Profesionales que trabajan desde casa o en un local y tienen dudas sobre su tarifa.",
  },
  {
    icon: "☕",
    title: "Bares y cafeterías",
    desc: "Negocios con alta demanda energética donde un ajuste de potencia puede suponer un ahorro significativo.",
  },
  {
    icon: "✂️",
    title: "Peluquerías",
    desc: "Locales con equipos especializados y horarios concretos que permiten optimizar la tarifa.",
  },
  {
    icon: "🛍️",
    title: "Tiendas pequeñas",
    desc: "Comercios locales que a menudo tienen contratos de hace años sin revisar.",
  },
  {
    icon: "🎨",
    title: "Estudios y locales",
    desc: "Estudios de fotografía, pilates, tatuaje u otros espacios con necesidades energéticas específicas.",
  },
];

export default function TargetClients() {
  return (
    <section id="para-quien" className="bg-white py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <span className="text-[#40916c] font-semibold text-sm uppercase tracking-wider">Para quién</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-2 mb-4">
            ¿Esto es para mí?
          </h2>
          <p className="text-gray-600 text-lg max-w-xl mx-auto">
            Si tienes una factura de luz o gas en España, este servicio puede serte útil.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {clients.map((c, i) => (
            <div key={i} className="flex gap-4 p-6 bg-gray-50 rounded-xl hover:bg-[#d8f3dc]/30 transition-colors">
              <div className="text-4xl shrink-0">{c.icon}</div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">{c.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{c.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <p className="text-gray-500 text-sm">
            ¿No ves tu caso? <a href="#formulario" className="text-[#1a4731] font-semibold hover:underline">Contáctanos</a> y te decimos si podemos ayudarte.
          </p>
        </div>
      </div>
    </section>
  );
}
