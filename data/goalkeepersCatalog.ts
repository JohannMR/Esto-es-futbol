export type GoalkeeperCategory = "europa" | "latam";

export type Goalkeeper = {
  id: string;
  name: string;
  number: string;
  country: string;
  club: string;
  category: GoalkeeperCategory;
  image: string;
  bio: string;
  hand: string;
  height: string;
  age: number;
  titles: string;
  stats: {
    reflejos: number;
    estirada: number;
    pies: number;
    saque: number;
    manoAMano: number;
  };
};

export const goalkeepersCatalog: Goalkeeper[] = [
  {
    id: "courtois",
    name: "Thibaut Courtois",
    number: "01",
    country: "Bélgica",
    club: "Real Madrid",
    category: "europa",
    image: "/images/goalkeepers/courtois.jpg",
    bio: "Muralla belga de envergadura imponente. Decisivo en finales europeas con atajadas imposibles abajo y arriba.",
    hand: "Izquierda",
    height: "2.00 m",
    age: 34,
    titles: "2x Champions League · Trofeo Yashin",
    stats: { reflejos: 94, estirada: 95, pies: 80, saque: 84, manoAMano: 93 },
  },
  {
    id: "alisson",
    name: "Alisson Becker",
    number: "01",
    country: "Brasil",
    club: "Liverpool FC",
    category: "europa",
    image: "/images/goalkeepers/alisson.jpg",
    bio: "Arquero completo de élite mundial. Lectura anticipada en el mano a mano y precisión milimétrica con los pies.",
    hand: "Derecha",
    height: "1.93 m",
    age: 33,
    titles: "Champions League · Copa América · Guante de Oro",
    stats: { reflejos: 92, estirada: 90, pies: 89, saque: 90, manoAMano: 94 },
  },
  {
    id: "martinez",
    name: "Emiliano Martínez",
    number: "23",
    country: "Argentina",
    club: "Aston Villa",
    category: "latam",
    image: "/images/goalkeepers/martinez.jpg",
    bio: "Especialista en instancias límite y penales. Personalidad de acero, liderazgo en el área y reflejos felinos.",
    hand: "Derecha",
    height: "1.95 m",
    age: 34,
    titles: "Campeón Mundial 2022 · 2x Trofeo Yashin",
    stats: { reflejos: 93, estirada: 91, pies: 84, saque: 86, manoAMano: 92 },
  },
  {
    id: "donnarumma",
    name: "Gianluigi Donnarumma",
    number: "99",
    country: "Italia",
    club: "Paris Saint-Germain",
    category: "europa",
    image: "/images/goalkeepers/donnarumma.png",
    bio: "Potencia física descomunal bajo los tres palos. Reacción instantánea en remates a quemarropa.",
    hand: "Derecha",
    height: "1.96 m",
    age: 27,
    titles: "Eurocopa 2020 MVP · Trofeo Yashin",
    stats: { reflejos: 94, estirada: 92, pies: 78, saque: 81, manoAMano: 90 },
  },
  {
    id: "ospina",
    name: "David Ospina",
    number: "01",
    country: "Colombia",
    club: "Atlético Nacional",
    category: "latam",
    image: "/images/goalkeepers/ospina.jpg",
    bio: "Referente histórico del arco colombiano. Agilidad explosiva, achique valiente y jerarquía internacional.",
    hand: "Derecha",
    height: "1.83 m",
    age: 38,
    titles: "FA Cup · Coppa Italia · Récord Selección Colombia",
    stats: { reflejos: 90, estirada: 87, pies: 82, saque: 84, manoAMano: 89 },
  },
  {
    id: "vargas",
    name: "Camilo Vargas",
    number: "12",
    country: "Colombia",
    club: "Atlas FC",
    category: "latam",
    image: "/images/goalkeepers/vargas.jpg",
    bio: "Atajador incansable de la escuela bogotana. Seguridad aérea, reflejos puros y especialista en penales.",
    hand: "Derecha",
    height: "1.85 m",
    age: 37,
    titles: "Bicampeón Liga MX · Balón de Oro Liga MX",
    stats: { reflejos: 91, estirada: 89, pies: 80, saque: 83, manoAMano: 88 },
  },
];
