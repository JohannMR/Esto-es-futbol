export type ImageCredit = {
  id: string;
  title: string;
  author: string;
  license: string;
  source: string;
};

export type PlayerAccent = "blue" | "cyan" | "white";

export type HeroPlayer = {
  id: string;
  name: string;
  lineOne: string;
  lineTwo: string;
  number: string;
  position: string;
  country: string;
  club: string;
  statLabel: string;
  statValue: string;
  image: string | null;
  imageAlt: string;
  accent: PlayerAccent;
  initials: string;
  role?: "Jugador" | "Arquero";
  creditId?: string;
};

export type HeroPortal = {
  id: string;
  index: string;
  kicker: string;
  title: string[];
  description: string;
  background: string;
  backgroundAlt: string;
  backgroundPosition: string;
  tone: "electric" | "ice" | "cyan";
  players: HeroPlayer[];
};

export const imageCredits: ImageCredit[] = [
  {
    id: "ronaldo",
    title: "Ronaldo in 2018",
    author: "Антон Зайцев",
    license: "CC BY-SA 3.0",
    source: "https://commons.wikimedia.org/wiki/File:Ronaldo_in_2018.jpg",
  },
  {
    id: "messi",
    title: "Lionel Messi WC2022",
    author: "Hossein Zohrevand",
    license: "CC BY 4.0",
    source: "https://commons.wikimedia.org/wiki/File:Lionel_Messi_WC2022.jpg",
  },
  {
    id: "mbappe",
    title: "Kylian Mbappé France",
    author: "Антон Зайцев",
    license: "CC BY-SA 3.0",
    source:
      "https://commons.wikimedia.org/wiki/File:Kylian_Mbapp%C3%A9_France.jpg",
  },
  {
    id: "yamal",
    title: "Lamine Yamal in 2025",
    author: "Biso",
    license: "CC BY 4.0",
    source:
      "https://commons.wikimedia.org/wiki/File:Lamine_Yamal_in_2025.jpg",
  },
  {
    id: "james",
    title: "James Rodríguez (cropped)",
    author: "Copa2014.gov.br",
    license: "CC BY 3.0 BR",
    source:
      "https://commons.wikimedia.org/wiki/File:James_Rodr%C3%ADguez_(cropped).jpg",
  },
  {
    id: "cardona",
    title: "Edwin Cardona",
    author: "TheSportsDB",
    license: "Uso editorial",
    source: "https://www.thesportsdb.com/player/34175819-Edwin-Cardona",
  },
  {
    id: "stadium-night",
    title: "Etihad Stadium at night - 2015",
    author: "Higor Douglas",
    license: "CC BY-SA 4.0",
    source:
      "https://commons.wikimedia.org/wiki/File:Etihad_Stadium_at_night_-_2015.jpg",
  },
  {
    id: "stadium-europe",
    title: "Wembley Stadium at night",
    author: "Mark Hillary",
    license: "CC BY 2.0",
    source:
      "https://commons.wikimedia.org/wiki/File:Wembley_Stadium_at_night_(303125581).jpg",
  },
  {
    id: "stadium-latam",
    title: "Estadio Atanasio Girardot 2024",
    author: "Oo. Denis .oO",
    license: "CC BY 4.0",
    source:
      "https://commons.wikimedia.org/wiki/File:Estadio_Atanasio_Girardot_2024.jpg",
  },
];

export const heroPortals: HeroPortal[] = [
  {
    id: "entrada",
    index: "01",
    kicker: "Pasión en estado puro",
    title: ["Esto es", "fútbol"],
    description:
      "Noventa minutos donde el mundo se detiene, la grada ruge y cada jugada se vuelve eterna.",
    background: "/images/stadium/stadium-night.jpg",
    backgroundAlt: "Estadio iluminado de noche con reflectores y césped encendido",
    backgroundPosition: "center 42%",
    tone: "electric",
    players: [],
  },
  {
    id: "elite",
    index: "02",
    kicker: "Leyendas en movimiento",
    title: ["La élite", "mundial"],
    description:
      "Cuatro nombres, cuatro formas de entender el juego. Potencia, visión, velocidad y desborde se encuentran en el mismo túnel.",
    background: "/images/stadium/stadium-europe.webp",
    backgroundAlt: "Estadio de Wembley iluminado de noche",
    backgroundPosition: "center 58%",
    tone: "ice",
    players: [
      {
        id: "ronaldo",
        name: "Cristiano Ronaldo",
        lineOne: "Cristiano",
        lineTwo: "Ronaldo",
        number: "07",
        position: "Delantero",
        country: "Portugal",
        club: "Al Nassr",
        statLabel: "Vel. punta",
        statValue: "33.6 km/h",
        image: "/images/players/ronaldo.webp",
        imageAlt: "Retrato de Cristiano Ronaldo durante la final de la Champions League 2018",
        accent: "blue",
        initials: "CR",
        creditId: "ronaldo",
      },
      {
        id: "messi",
        name: "Lionel Messi",
        lineOne: "Lionel",
        lineTwo: "Messi",
        number: "10",
        position: "Enganche",
        country: "Argentina",
        club: "Inter Miami",
        statLabel: "Visión de juego",
        statValue: "360°",
        image: "/images/players/messi.webp",
        imageAlt: "Retrato de Lionel Messi con la camiseta de Argentina",
        accent: "cyan",
        initials: "LM",
        creditId: "messi",
      },
      {
        id: "mbappe",
        name: "Kylian Mbappé",
        lineOne: "Kylian",
        lineTwo: "Mbappé",
        number: "09",
        position: "Delantero",
        country: "Francia",
        club: "Real Madrid",
        statLabel: "Aceleración",
        statValue: "0-30 en 3.8 s",
        image: "/images/players/mbappe.jpg",
        imageAlt: "Retrato de Kylian Mbappé con la camiseta de Francia",
        accent: "white",
        initials: "KM",
        creditId: "mbappe",
      },
      {
        id: "yamal",
        name: "Lamine Yamal",
        lineOne: "Lamine",
        lineTwo: "Yamal",
        number: "19",
        position: "Extremo",
        country: "España",
        club: "Barcelona",
        statLabel: "Desborde 1 v 1",
        statValue: "Élite",
        image: "/images/players/yamal.webp",
        imageAlt: "Retrato de Lamine Yamal con la camiseta de España",
        accent: "cyan",
        initials: "LY",
        creditId: "yamal",
      },
    ],
  },
  {
    id: "cafetera",
    index: "03",
    kicker: "Magia sudamericana",
    title: ["Talento", "cafetero"],
    description:
      "Zurda, pausa, gol y muralla bajo los tres palos. Siete referentes colombianos entre jugadores de campo y arqueros.",
    background: "/images/stadium/stadium-latam.webp",
    backgroundAlt: "Estadio Atanasio Girardot iluminado de noche",
    backgroundPosition: "center 52%",
    tone: "cyan",
    players: [
      {
        id: "james",
        name: "James Rodríguez",
        lineOne: "James",
        lineTwo: "Rodríguez",
        number: "10",
        position: "Enganche",
        country: "Colombia",
        club: "Selección Colombia",
        statLabel: "Gol del Mundial",
        statValue: "Puskás 2014",
        image: "/images/players/james.webp",
        imageAlt: "Retrato de James Rodríguez con la camiseta de Colombia",
        accent: "cyan",
        initials: "JR",
        role: "Jugador",
        creditId: "james",
      },
      {
        id: "diaz",
        name: "Luis Díaz",
        lineOne: "Luis",
        lineTwo: "Díaz",
        number: "07",
        position: "Extremo Izquierdo",
        country: "Colombia",
        club: "Bayern Múnich",
        statLabel: "Desborde",
        statValue: "94 VEL",
        image: "/images/players/diaz.png",
        imageAlt: "Retrato de Luis Díaz",
        accent: "blue",
        initials: "LD",
        role: "Jugador",
      },
      {
        id: "cardona",
        name: "Edwin Cardona",
        lineOne: "Edwin",
        lineTwo: "Cardona",
        number: "10",
        position: "Volante Creativo",
        country: "Colombia",
        club: "Atlético Nacional",
        statLabel: "Último pase",
        statValue: "Magia",
        image: "/images/players/cardona.jpg",
        imageAlt: "Retrato de Edwin Cardona celebrando en la cancha",
        accent: "white",
        initials: "EC",
        role: "Jugador",
        creditId: "cardona",
      },
      {
        id: "quintero",
        name: "Juan Fernando Quintero",
        lineOne: "Juan F.",
        lineTwo: "Quintero",
        number: "10",
        position: "Mediapunta",
        country: "Colombia",
        club: "Racing / Colombia",
        statLabel: "Pegada",
        statValue: "Zurda",
        image: "/images/players/quintero.jpg",
        imageAlt: "Retrato de Juan Fernando Quintero",
        accent: "cyan",
        initials: "JQ",
        role: "Jugador",
      },
      {
        id: "falcao",
        name: "Radamel Falcao",
        lineOne: "Radamel",
        lineTwo: "Falcao",
        number: "09",
        position: "Delantero Centro",
        country: "Colombia",
        club: "Millonarios / Leyenda",
        statLabel: "Goles",
        statValue: "El Tigre",
        image: "/images/players/falcao.jpg",
        imageAlt: "Retrato de Radamel Falcao",
        accent: "blue",
        initials: "RF",
        role: "Jugador",
      },
      {
        id: "morelos",
        name: "Alfredo Morelos",
        lineOne: "Alfredo",
        lineTwo: "Morelos",
        number: "09",
        position: "Delantero",
        country: "Colombia",
        club: "Atlético Nacional",
        statLabel: "Potencia",
        statValue: "85 OVR",
        image: "/images/players/morelos.jpg",
        imageAlt: "Retrato de Alfredo Morelos",
        accent: "cyan",
        initials: "AM",
        role: "Jugador",
      },
      {
        id: "ospina",
        name: "David Ospina",
        lineOne: "David",
        lineTwo: "Ospina",
        number: "01",
        position: "Arquero",
        country: "Colombia",
        club: "Atlético Nacional",
        statLabel: "Reflejos",
        statValue: "88 OVR",
        image: "/images/goalkeepers/ospina.jpg",
        imageAlt: "Retrato de David Ospina",
        accent: "cyan",
        initials: "DO",
        role: "Arquero",
      },
      {
        id: "vargas",
        name: "Camilo Vargas",
        lineOne: "Camilo",
        lineTwo: "Vargas",
        number: "12",
        position: "Arquero",
        country: "Colombia",
        club: "Atlas FC",
        statLabel: "Estirada",
        statValue: "87 OVR",
        image: "/images/goalkeepers/vargas.jpg",
        imageAlt: "Retrato de Camilo Vargas",
        accent: "white",
        initials: "CV",
        role: "Arquero",
      },
    ],
  },
];

export function getCredit(creditId?: string) {
  if (!creditId) return undefined;
  return imageCredits.find((credit) => credit.id === creditId);
}
