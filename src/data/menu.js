/**
 * Menú principal. Lo usan NavBar.jsx y las páginas índice
 * /especialidades y /pruebas-clinicas, para que no se desincronicen.
 */
export const menuItems = [
  { label: "La Clínica", href: "/laclinica" },
  {
    label: "Especialidades",
    href: "/especialidades",
    subItems: [
      { label: "Otorrino", href: "/otorrino" },
      { label: "Audiología", href: "/audiologia" },
      { label: "Audífonos", href: "/audifonos-tenerife" },
      { label: "Acúfenos", href: "/acufenos-tenerife" },
      { label: "Audición y Memoria", href: "/audicion-y-memoria" },
      { label: "Niños y Adolescentes", href: "/deteccion-precoz-de-la-sordera" },
      { label: "Vértigo", href: "/vertigo-trastornos" },
      { label: "Voz", href: "/analisis-acustico-de-la-voz" },
    ],
  },
  {
    label: "Pruebas Clínicas",
    href: "/pruebas-clinicas",
    subItems: [
      { label: "Audiometría", href: "/audiometria" },
      { label: "Audiometría Infantil", href: "/audinfantil" },
      { label: "Timpanometría", href: "/timpanometria" },
      { label: "Otoemisiones Acústicas", href: "/otoemisiones-acusticas" },
      { label: "Potenciales Evocados Auditivos", href: "/potenciales-evocados-auditivos" },
      { label: "Vértigo", href: "/pruebas_vestibulares" },

    ],
  },
  { label: "Fundación Barajas", href: "https://fundacionbarajas.es" },
  { label: "Contacto", href: "/contacto" },
];

export const specialties = menuItems.find((item) => item.label === "Especialidades").subItems;
export const clinicalTests = menuItems.find((item) => item.label === "Pruebas Clínicas").subItems;
