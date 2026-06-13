const steps = [
  {
    num: "01",
    icon: "📄",
    title: "Subes tu factura",
    desc: "Nos envías una copia de tu factura de luz y/o gas en formato PDF, JPG o PNG. Sin DNI ni datos bancarios.",
  },
  {
    num: "02",
    icon: "🔍",
    title: "La revisamos",
    desc: "Analizamos todos los conceptos: potencia, precio de energía, servicios adicionales, permanencias y más. En 1–3 días laborables.",
  },
  {
    num: "03",
    icon: "📝",
    title: "Recibes una explicación clara",
    desc: "Te enviamos un informe en lenguaje humano con todo lo que hemos encontrado, sin tecnicismos innecesarios.",
  },
  {
    num: "04",
    icon: "✅",
    title: "Tú decides",
    desc: "Decides si cambiar de tarifa, llamar a tu compañía para renegociar, o quedarte igual. La decisión es tuya, siempre.",
  },
];

export default function HowItWorks() {
  return (
    <section id="como-funciona" className="bg-white py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <span className="text-[#40916c] font-semibold text-sm uppercase tracking-wider">Proceso</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-2 mb-4">
            Cómo funciona
          </h2>
          <p className="text-gray-600 text-lg max-w-xl mx-auto">
            Simple, transparente y sin compromisos. Cuatro pasos y ya está.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, i) => (
            <div key={i} className="relative">
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-10 left-full w-full h-0.5 bg-[#d8f3dc] z-0" style={{ width: "calc(100% - 2.5rem)", left: "calc(50% + 2rem)" }} />
              )}
              <div className="relative z-10 text-center">
                <div className="w-20 h-20 bg-[#d8f3dc] rounded-full flex items-center justify-center mx-auto mb-4 text-3xl">
                  {step.icon}
                </div>
                <div className="text-xs font-bold text-[#40916c] tracking-widest mb-2">PASO {step.num}</div>
                <h3 className="font-bold text-gray-900 text-lg mb-3">{step.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-14 bg-[#f8fafc] border border-gray-100 rounded-2xl p-6 sm:p-8 text-center">
          <p className="text-gray-700 text-base">
            <strong className="text-[#1a4731]">Importante:</strong> No realizamos ningún cambio contractual.
            No accedemos a tu área de cliente. Solo analizamos la información que tú nos proporcionas.
          </p>
        </div>
      </div>
    </section>
  );
}
