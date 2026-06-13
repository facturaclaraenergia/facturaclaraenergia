export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#1a4731] text-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-2xl">⚡</span>
              <span className="font-bold text-lg">Factura Clara Energía</span>
            </div>
            <p className="text-[#d8f3dc]/70 text-sm">Servicio independiente de revisión de facturas.</p>
          </div>

          <div className="flex gap-6">
            <a href="/aviso-legal" className="text-[#d8f3dc]/70 text-sm hover:text-white transition-colors">
              Aviso legal
            </a>
            <a href="/privacidad" className="text-[#d8f3dc]/70 text-sm hover:text-white transition-colors">
              Privacidad
            </a>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6">
          <p className="text-[#d8f3dc]/50 text-xs leading-relaxed max-w-3xl mb-4">
            La información ofrecida es orientativa y no sustituye la lectura completa de las condiciones
            contractuales. Factura Clara Energía no es una comercializadora de energía y no realiza cambios
            contractuales en nombre del usuario. El servicio consiste exclusivamente en el análisis y explicación
            de la información contenida en las facturas aportadas por el cliente.
          </p>
          <p className="text-[#d8f3dc]/40 text-xs">
            © {year} Factura Clara Energía · Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
