// Lista de medios. Para agregar o quitar uno, edita solo este archivo.
// feed = RSS del medio (si falla, la tarjeta igual abre la página).
const FUENTES = [
  { id: "silla", nombre: "La Silla Vacía", url: "https://www.lasillavacia.com", feed: "https://www.lasillavacia.com/feed/", idioma: "es", tags: ["Política", "Investigación"], color: "#111111" },
  { id: "cuestion", nombre: "Cuestión Pública", url: "https://cuestionpublica.com", feed: "https://cuestionpublica.com/feed/", idioma: "es", tags: ["Investigación"], color: "#e63946" },
  { id: "voragine", nombre: "Vorágine", url: "https://voragine.co", feed: "https://voragine.co/feed/", idioma: "es", tags: ["Investigación"], color: "#1d3557" },
  { id: "mutante", nombre: "Mutante", url: "https://www.mutante.org", feed: "https://www.mutante.org/feed/", idioma: "es", tags: ["Sociedad", "Fútbol"], color: "#6a4c93" },
  { id: "070", nombre: "Cerosetenta (070)", url: "https://cerosetenta.uniandes.edu.co", feed: "https://cerosetenta.uniandes.edu.co/feed/", idioma: "es", tags: ["Crónica", "Cultura"], color: "#2a9d8f" },
  { id: "verdad", nombre: "Verdad Abierta", url: "https://verdadabierta.com", feed: "https://verdadabierta.com/feed/", idioma: "es", tags: ["Conflicto", "Paz"], color: "#8d5524" },
  { id: "minuto30", nombre: "Minuto30", url: "https://www.minuto30.com", feed: "https://www.minuto30.com/feed/", idioma: "es", tags: ["Medellín", "Deportes"], color: "#f77f00", nota: "Medio comercial con publicidad" },
  { id: "creports", nombre: "Colombia Reports", url: "https://colombiareports.com", feed: "https://colombiareports.com/feed/", idioma: "en", tags: ["English", "Sports"], color: "#003893" },
  { id: "citypaper", nombre: "The City Paper", url: "https://thecitypaperbogota.com", feed: "https://thecitypaperbogota.com/feed/", idioma: "en", tags: ["English", "Bogotá"], color: "#264653" }
];
if (typeof self !== "undefined") self.FUENTES = FUENTES;
