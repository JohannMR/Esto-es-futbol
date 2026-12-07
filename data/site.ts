export type Stat = {
  value: string;
  label: string;
  detail: string;
};

export type Tactic = {
  index: string;
  title: string;
  description: string;
  metricLabel: string;
  metricValue: string;
};

export type Era = {
  year: string;
  title: string;
  description: string;
};

export const heroStats = [
  { value: "64", label: "FPS de emoción", detail: "Render en tiempo real" },
  { value: "22", label: "Voluntades", detail: "Un solo destino" },
  { value: "90'", label: "Sin pausa", detail: "El tiempo no perdona" },
] as const;

export const manifestoStats: Stat[] = [
  {
    value: "1930",
    label: "El origen",
    detail: "El primer grito que unió al mundo del fútbol.",
  },
  {
    value: "4.800M",
    label: "Latidos sincronizados",
    detail: "Una sola pelota moviendo cada estadio.",
  },
  {
    value: "1",
    label: "Pasión infinita",
    detail: "No importa la época: el juego nos atraviesa.",
  },
];

export const tactics: Tactic[] = [
  {
    index: "01",
    title: "Visión 360",
    description:
      "Leemos cada línea del campo en tiempo real. Donde otros ven once jugadores, nosotros vemos un mapa táctico en vivo.",
    metricLabel: "Sensores activos",
    metricValue: "12 / 12",
  },
  {
    index: "02",
    title: "Presión alta",
    description:
      "La tecnología no reemplaza la garra: la amplifica. Cada dato se convierte en intensidad, cada lectura en una oportunidad.",
    metricLabel: "Datos por segundo",
    metricValue: "8.4K",
  },
  {
    index: "03",
    title: "Control de ritmo",
    description:
      "El partido respira. Aprendemos a leer sus pausas, sus aceleraciones y ese instante exacto donde todo puede cambiar.",
    metricLabel: "Precisión de pase",
    metricValue: "94.7%",
  },
  {
    index: "04",
    title: "Pasión en red",
    description:
      "Millones de aficionados, una sola frecuencia. El estadio ya no tiene tribunas: tiene una red que late con cada gol.",
    metricLabel: "Aficionados conectados",
    metricValue: "4.8B",
  },
];

export const eras: Era[] = [
  {
    year: "1930",
    title: "La voz del estadio",
    description:
      "La radio convirtió un deporte en un ritual compartido. Por primera vez, la emoción viajó más rápido que el balón.",
  },
  {
    year: "1970",
    title: "El color entra en juego",
    description:
      "La televisión pintó la cancha y el mundo entero descubrió que el fútbol también se juega con la mirada.",
  },
  {
    year: "2014",
    title: "La tecnología decide",
    description:
      "El ojo electrónico llegó para confirmar lo que la pasión ya sabía. El margen de error se redujo a centímetros.",
  },
  {
    year: "2026",
    title: "El juego se vuelve inmersivo",
    description:
      "Datos, 3D y tiempo real se unen en una experiencia total. Ya no miramos el partido: entramos en él.",
  },
];

export const tickerItems = [
  "PASIÓN",
  "TECNOLOGÍA",
  "VELOCIDAD",
  "PRECISIÓN",
  "ESTADIO",
  "FUTURO",
  "FÚTBOL",
  "SIN LÍMITES",
] as const;

export const footerLinks = [
  { label: "La experiencia", href: "#experiencia" },
  { label: "El juego", href: "#juego" },
  { label: "El legado", href: "#legado" },
  { label: "Descarga", href: "#descarga" },
] as const;
