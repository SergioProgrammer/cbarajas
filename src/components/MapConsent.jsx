import { useEffect, useState } from "react";
import { CONSENT_CHANGE_EVENT, readConsent } from "../lib/consent.js";

/**
 * Mapa de Google Maps sujeto a consentimiento.
 *
 * El iframe de Google Maps envía datos a Google y puede instalar cookies de
 * terceros, así que solo se carga:
 *  - automáticamente, si el usuario aceptó la categoría «Mapas» en el selector
 *    de cookies (o «Aceptar todo»); o
 *  - puntualmente, si pulsa «Cargar mapa» (esa decisión no se guarda).
 * Si retira el consentimiento de «Mapas», el mapa se descarga.
 * Sin cargar el mapa, el usuario puede abrir la ubicación en Google Maps
 * (enlace externo, en una pestaña nueva).
 */
const MAPS_EMBED_URL =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3507.351696385232!2d-16.259378124193983!3d28.468953275754515!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xc41cc8142e23e89%3A0x52217ad24d010376!2sCl%C3%ADnica%20Barajas!5e0!3m2!1ses!2ses!4v1755937038013!5m2!1ses!2ses";

const MAPS_LINK_URL =
  "https://www.google.com/maps/search/?api=1&query=Cl%C3%ADnica+Barajas%2C+C.+de+P%C3%A9rez+de+Rozas+8%2C+38004+Santa+Cruz+de+Tenerife";

export default function MapConsent({ height = 450, className = "" }) {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (readConsent()?.preferences?.maps) setLoaded(true);

    const handleChange = (event) => setLoaded(!!event.detail?.maps);
    window.addEventListener(CONSENT_CHANGE_EVENT, handleChange);
    return () => window.removeEventListener(CONSENT_CHANGE_EVENT, handleChange);
  }, []);

  if (loaded) {
    return (
      <iframe
        src={MAPS_EMBED_URL}
        width="100%"
        height={height}
        style={{ border: 0, display: "block" }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title="Mapa de Clínica Barajas en Google Maps"
        className={className}
      />
    );
  }

  return (
    <div
      className={`flex w-full flex-col items-center justify-center gap-4 bg-teal-50 p-6 text-center ${className}`}
      style={{ minHeight: height }}
    >
      <p className="font-semibold text-teal-800">
        C. de Pérez de Rozas, 8 · 38004 Santa Cruz de Tenerife
      </p>
      <p className="max-w-sm text-sm text-gray-600">
        El mapa lo ofrece Google Maps. Al cargarlo, Google recibirá datos de tu navegación
        y podrá instalar sus propias cookies. Más información en la{" "}
        <a href="/cookies" className="text-teal-700 underline">
          Política de Cookies
        </a>
        . Para verlo siempre, activa «Mapas» en la{" "}
        <a href="/cookies" data-cookie-settings className="text-teal-700 underline">
          configuración de cookies
        </a>
        .
      </p>
      <div className="flex flex-col gap-3 sm:flex-row">
        <button
          type="button"
          onClick={() => setLoaded(true)}
          className="rounded-lg bg-teal-600 px-5 py-3 font-semibold text-white shadow hover:bg-teal-700 transition"
        >
          Cargar mapa
        </button>
        <a
          href={MAPS_LINK_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-lg border border-teal-600 px-5 py-3 font-semibold text-teal-700 hover:bg-teal-100 transition"
        >
          Abrir en Google Maps
        </a>
      </div>
    </div>
  );
}
