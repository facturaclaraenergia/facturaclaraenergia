"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";

const ENDPOINT = process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT ?? "";

export default function LeadForm() {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const [form, setForm] = useState({
    nombre: "",
    email: "",
    telefono: "",
    tipoCliente: "",
    gastoMensual: "",
    compania: "",
    comentario: "",
    consentimiento: false,
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    setFileName(file ? file.name : null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.consentimiento) return;
    setError(null);

    // Demo mode: no endpoint configured
    if (!ENDPOINT) {
      setSubmitting(true);
      await new Promise((r) => setTimeout(r, 1000));
      router.push("/gracias");
      return;
    }

    setSubmitting(true);

    try {
      const data = new FormData();
      data.append("nombre", form.nombre);
      data.append("email", form.email);
      if (form.telefono) data.append("telefono", form.telefono);
      data.append("tipo_cliente", form.tipoCliente);
      data.append("gasto_mensual", form.gastoMensual);
      data.append("compania", form.compania);
      if (form.comentario) data.append("comentario", form.comentario);
      data.append(
        "consentimiento",
        "Acepta que Factura Clara Energía revise la factura con fines de evaluación preliminar."
      );

      const file = fileInputRef.current?.files?.[0];
      if (file) data.append("factura", file);

      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
      });

      if (res.ok) {
        router.push("/gracias");
      } else {
        const json = await res.json().catch(() => ({}));
        const msg =
          (json as { errors?: Array<{ message: string }> }).errors
            ?.map((err) => err.message)
            .join(", ") ?? "Error desconocido. Inténtalo de nuevo.";
        setError(msg);
        setSubmitting(false);
      }
    } catch {
      setError("No se pudo conectar. Comprueba tu conexión e inténtalo de nuevo.");
      setSubmitting(false);
    }
  };

  return (
    <section id="formulario" className="bg-white py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-10">
          <span className="text-[#40916c] font-semibold text-sm uppercase tracking-wider">Empezar</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-2 mb-4">
            Solicita tu revisión
          </h2>
          <p className="text-gray-600">
            Rellena el formulario y adjunta tu factura. Sin DNI, sin IBAN, sin datos bancarios.
          </p>
        </div>

        {/* Demo mode notice */}
        {!ENDPOINT && (
          <div className="mb-6 flex items-start gap-3 bg-amber-50 border border-amber-200 rounded-xl p-4">
            <span className="text-amber-500 text-lg shrink-0">⚠️</span>
            <p className="text-amber-800 text-sm leading-relaxed">
              <strong>Modo demo:</strong> La variable{" "}
              <code className="bg-amber-100 px-1 rounded text-xs">NEXT_PUBLIC_FORMSPREE_ENDPOINT</code>{" "}
              no está configurada. El formulario simula el envío pero no transmite ningún dato.
              Configura tu endpoint de Formspree en <code className="bg-amber-100 px-1 rounded text-xs">.env.local</code> para activarlo.
            </p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 shadow-sm space-y-5">
          {/* Nombre */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Nombre <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="nombre"
              required
              value={form.nombre}
              onChange={handleChange}
              placeholder="Tu nombre"
              className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#40916c] focus:border-transparent transition-all"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Email <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              name="email"
              required
              value={form.email}
              onChange={handleChange}
              placeholder="tu@email.com"
              className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#40916c] focus:border-transparent transition-all"
            />
          </div>

          {/* Teléfono */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Teléfono <span className="text-gray-400 font-normal">(opcional)</span>
            </label>
            <input
              type="tel"
              name="telefono"
              value={form.telefono}
              onChange={handleChange}
              placeholder="6XX XXX XXX"
              className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#40916c] focus:border-transparent transition-all"
            />
          </div>

          {/* Tipo de cliente */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Tipo de cliente <span className="text-red-500">*</span>
            </label>
            <select
              name="tipoCliente"
              required
              value={form.tipoCliente}
              onChange={handleChange}
              className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#40916c] focus:border-transparent transition-all bg-white"
            >
              <option value="">Selecciona una opción</option>
              <option value="hogar">Hogar</option>
              <option value="autonomo">Autónomo</option>
              <option value="negocio">Negocio / local</option>
            </select>
          </div>

          {/* Gasto mensual */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Gasto mensual aproximado en energía <span className="text-red-500">*</span>
            </label>
            <select
              name="gastoMensual"
              required
              value={form.gastoMensual}
              onChange={handleChange}
              className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#40916c] focus:border-transparent transition-all bg-white"
            >
              <option value="">Selecciona una opción</option>
              <option value="menos-50">Menos de 50 €</option>
              <option value="50-100">Entre 50 y 100 €</option>
              <option value="100-200">Entre 100 y 200 €</option>
              <option value="mas-200">Más de 200 €</option>
              <option value="no-se">No lo sé</option>
            </select>
          </div>

          {/* Compañía */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Compañía actual <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="compania"
              required
              value={form.compania}
              onChange={handleChange}
              placeholder="Ej. Iberdrola, Endesa, Naturgy..."
              className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#40916c] focus:border-transparent transition-all"
            />
          </div>

          {/* Comentario */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              ¿Qué te preocupa de tu factura?{" "}
              <span className="text-gray-400 font-normal">(opcional)</span>
            </label>
            <textarea
              name="comentario"
              value={form.comentario}
              onChange={handleChange}
              rows={3}
              placeholder="Cuéntanos brevemente lo que quieres revisar o lo que no entiendes..."
              className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#40916c] focus:border-transparent transition-all resize-none"
            />
          </div>

          {/* Subida de factura */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Adjunta tu factura <span className="text-red-500">*</span>
            </label>
            <div
              className="border-2 border-dashed border-gray-200 rounded-xl p-6 text-center cursor-pointer hover:border-[#40916c] hover:bg-[#d8f3dc]/20 transition-all"
              onClick={() => fileInputRef.current?.click()}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,.jpg,.jpeg,.png"
                required
                onChange={handleFile}
                className="hidden"
              />
              {fileName ? (
                <div className="flex items-center justify-center gap-2 text-[#1a4731]">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-sm font-medium">{fileName}</span>
                </div>
              ) : (
                <>
                  <svg className="w-8 h-8 text-gray-300 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                  </svg>
                  <p className="text-sm text-gray-500">
                    <span className="font-medium text-[#1a4731]">Haz clic para subir</span> o arrastra aquí
                  </p>
                  <p className="text-xs text-gray-400 mt-1">PDF, JPG o PNG · Máx. 20 MB</p>
                </>
              )}
            </div>
          </div>

          {/* Consentimiento */}
          <div className="flex items-start gap-3 bg-gray-50 rounded-xl p-4">
            <input
              type="checkbox"
              name="consentimiento"
              id="consentimiento"
              required
              checked={form.consentimiento}
              onChange={handleChange}
              className="mt-0.5 h-4 w-4 rounded border-gray-300 accent-[#1a4731] shrink-0"
            />
            <label htmlFor="consentimiento" className="text-xs text-gray-600 leading-relaxed">
              Acepto que <strong>Factura Clara Energía</strong> revise la factura enviada con el único fin
              de realizar una evaluación preliminar. No se realizará ningún cambio contractual sin
              autorización expresa. He leído la{" "}
              <a href="/privacidad" className="text-[#1a4731] underline" target="_blank">
                política de privacidad
              </a>
              .
            </label>
          </div>

          {/* Aviso de datos */}
          <div className="flex items-center gap-2 text-xs text-gray-400">
            <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
            No pedimos DNI, IBAN ni datos bancarios. Tu información está segura.
          </div>

          {/* Error message */}
          {error && (
            <div className="flex items-start gap-2 bg-red-50 border border-red-200 rounded-xl p-4">
              <span className="text-red-500 shrink-0">✕</span>
              <p className="text-red-700 text-sm">{error}</p>
            </div>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={submitting || !form.consentimiento}
            className="w-full bg-[#1a4731] text-white py-4 rounded-xl font-semibold text-base hover:bg-[#2d6a4f] disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
          >
            {submitting ? (
              <>
                <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Enviando...
              </>
            ) : (
              "Enviar solicitud de revisión"
            )}
          </button>
        </form>
      </div>
    </section>
  );
}
