/**
 * CONFIGURACIÓN CENTRALIZADA — VIRAL ME
 * 
 * Modifica estos valores para personalizar los enlaces de contacto,
 * redes sociales, correo y datos de la agencia.
 */

export const AGENCY_CONFIG = {
  name: "VIRAL ME",
  tagline: "Creative Content Agency",
  country: "El Salvador",
  city: "San Salvador",
  
  // WhatsApp: Número oficial de El Salvador (+503 7601-3969)
  whatsapp: {
    phoneNumber: "50376013969",
    defaultMessage: "Hola Viral Me, me gustaría hablar sobre un proyecto de contenido para mi marca.",
    getLink: function () {
      return `https://wa.me/${this.phoneNumber}?text=${encodeURIComponent(this.defaultMessage)}`;
    }
  },

  // Contacto & Redes
  contact: {
    email: "viralmesv@gmail.com",
    phoneDisplay: "+503 7601-3969",
    instagram: "https://instagram.com/viralme.agency", // Placeholder
    tiktok: "https://tiktok.com/@viralme.agency", // Placeholder
    linkedin: "https://linkedin.com/company/viralme-agency", // Placeholder
  },

  // Navegación principal
  navigation: [
    { label: "Inicio", href: "#hero" },
    { label: "Nosotros", href: "#about" },
    { label: "Servicios", href: "#services" },
    { label: "Proyectos", href: "#projects" },
    { label: "Cotizador", href: "#cotizador" },
    { label: "FAQ", href: "#faq" },
    { label: "Contacto", href: "#contact" },
  ]
};
