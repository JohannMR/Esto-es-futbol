"use client";

import { useEffect, useState } from "react";
import styles from "./TacticalPitch.module.css";

type FormationKey = "4-3-3" | "4-2-3-1" | "3-5-2";

type PitchPlayer = {
  id: string;
  num: string;
  name: string;
  pos: string;
  x: number;
  y: number;
  role: string;
  zone: string;
  accuracy: string;
};

const FORMATIONS: Record<FormationKey, PitchPlayer[]> = {
  "4-3-3": [
    { id: "gk", num: "01", name: "Portero", pos: "POR", x: 75, y: 310, role: "Inicio limpio desde el área y cobertura de espalda.", zone: "Área propia", accuracy: "94%" },
    { id: "lb", num: "03", name: "Lateral Izq", pos: "LI", x: 220, y: 105, role: "Amplitud por banda izquierda y doblajes.", zone: "Carril izquierdo", accuracy: "88%" },
    { id: "lcb", num: "04", name: "Central Izq", pos: "DFC", x: 205, y: 235, role: "Salida con balón dominado y anticipación.", zone: "Zona central", accuracy: "92%" },
    { id: "rcb", num: "02", name: "Central Der", pos: "DFC", x: 205, y: 385, role: "Juego aéreo y cobertura al lateral derecho.", zone: "Zona central", accuracy: "91%" },
    { id: "rb", num: "06", name: "Lateral Der", pos: "LD", x: 220, y: 515, role: "Proyección ofensiva y centros al segundo palo.", zone: "Carril derecho", accuracy: "87%" },
    { id: "cdm", num: "16", name: "Rodri", pos: "MCD", x: 390, y: 310, role: "Brújula táctica, equilibrio y cambio de frente.", zone: "Círculo central", accuracy: "95%" },
    { id: "lcm", num: "10", name: "James", pos: "MC", x: 525, y: 190, role: "Último pase filtrado entre líneas.", zone: "Tres cuartos", accuracy: "91%" },
    { id: "rcm", num: "05", name: "Bellingham", pos: "MC", x: 525, y: 430, role: "Llegada de segunda línea al área rival.", zone: "Interior derecho", accuracy: "89%" },
    { id: "lw", num: "07", name: "Luis Díaz", pos: "EI", x: 745, y: 115, role: "Desequilibrio 1v1 y diagonal hacia adentro.", zone: "Banda izquierda", accuracy: "84%" },
    { id: "st", num: "09", name: "Mbappé", pos: "DC", x: 825, y: 310, role: "Ruptura al espacio y definición letal.", zone: "Área rival", accuracy: "86%" },
    { id: "rw", num: "19", name: "Yamal", pos: "ED", x: 745, y: 505, role: "Pausa, regate y rosca al segundo palo.", zone: "Banda derecha", accuracy: "88%" },
  ],
  "4-2-3-1": [
    { id: "gk", num: "01", name: "Portero", pos: "POR", x: 75, y: 310, role: "Primer pase seguro y juego con los pies.", zone: "Área propia", accuracy: "94%" },
    { id: "lb", num: "03", name: "Lateral Izq", pos: "LI", x: 215, y: 105, role: "Proyección constante en ataque posicional.", zone: "Carril izquierdo", accuracy: "88%" },
    { id: "lcb", num: "04", name: "Central Izq", pos: "DFC", x: 205, y: 235, role: "Liderazgo defensivo y pase vertical.", zone: "Zona central", accuracy: "92%" },
    { id: "rcb", num: "02", name: "Central Der", pos: "DFC", x: 205, y: 385, role: "Marcaje al nueve rival y salida limpia.", zone: "Zona central", accuracy: "91%" },
    { id: "rb", num: "06", name: "Lateral Der", pos: "LD", x: 215, y: 515, role: "Cierre interior cuando ataca el extremo.", zone: "Carril derecho", accuracy: "87%" },
    { id: "cdm", num: "16", name: "Rodri", pos: "MCD", x: 375, y: 235, role: "Control del ritmo y recuperación tras pérdida.", zone: "Doble pivote", accuracy: "95%" },
    { id: "lcm", num: "08", name: "Valverde", pos: "MCD", x: 375, y: 385, role: "Despliegue físico box-to-box y cobertura.", zone: "Doble pivote", accuracy: "90%" },
    { id: "rcm", num: "10", name: "James", pos: "MCO", x: 585, y: 310, role: "Enganche puro, pausa y asistencia decisiva.", zone: "Mediapunta", accuracy: "92%" },
    { id: "lw", num: "07", name: "Vinícius", pos: "EI", x: 730, y: 115, role: "Aceleración explosiva por banda izquierda.", zone: "Banda izquierda", accuracy: "85%" },
    { id: "st", num: "09", name: "Haaland", pos: "DC", x: 840, y: 310, role: "Fijación de centrales y remate de primera.", zone: "Área rival", accuracy: "83%" },
    { id: "rw", num: "19", name: "Yamal", pos: "ED", x: 730, y: 505, role: "Asociación interior con el mediapunta.", zone: "Banda derecha", accuracy: "88%" },
  ],
  "3-5-2": [
    { id: "gk", num: "01", name: "Portero", pos: "POR", x: 75, y: 310, role: "Líbero atento a balones largos.", zone: "Área propia", accuracy: "94%" },
    { id: "lb", num: "03", name: "Central Izq", pos: "DFC", x: 205, y: 165, role: "Cobertura de banda y salida en conducción.", zone: "Perfil izquierdo", accuracy: "90%" },
    { id: "lcb", num: "04", name: "Líbero", pos: "DFC", x: 185, y: 310, role: "Orden táctico de la línea de tres.", zone: "Eje central", accuracy: "93%" },
    { id: "rcb", num: "02", name: "Central Der", pos: "DFC", x: 205, y: 455, role: "Anticipación agresiva en campo rival.", zone: "Perfil derecho", accuracy: "91%" },
    { id: "rb", num: "07", name: "Carrilero Izq", pos: "CAI", x: 470, y: 80, role: "Ida y vuelta total por todo el carril.", zone: "Banda izquierda", accuracy: "86%" },
    { id: "cdm", num: "16", name: "Rodri", pos: "MCD", x: 395, y: 310, role: "Ancla del mediocampo.", zone: "Centro", accuracy: "95%" },
    { id: "lcm", num: "10", name: "Cardona", pos: "MC", x: 545, y: 215, role: "Cambio de orientación y remate exterior.", zone: "Interior izquierdo", accuracy: "90%" },
    { id: "rcm", num: "05", name: "Bellingham", pos: "MC", x: 545, y: 405, role: "Presión alta y llegada al punto penal.", zone: "Interior derecho", accuracy: "89%" },
    { id: "lw", num: "19", name: "Carrilero Der", pos: "CAD", x: 470, y: 540, role: "Profundidad y centros tensos al área.", zone: "Banda derecha", accuracy: "87%" },
    { id: "st", num: "09", name: "Mbappé", pos: "DC", x: 810, y: 240, role: "Movilidad constante a espaldas de la defensa.", zone: "Frente izquierdo", accuracy: "86%" },
    { id: "rw", num: "10", name: "Messi", pos: "DC", x: 785, y: 380, role: "Descenso para conectar y definir.", zone: "Frente derecho", accuracy: "94%" },
  ],
};

const PLAYS = [
  {
    id: "salida",
    label: "Salida desde el fondo y cambio de frente",
    sequence: ["gk", "lcb", "cdm", "rb", "rw", "st"],
  },
  {
    id: "tikitaka",
    label: "Tiki-Taka y filtración al área",
    sequence: ["cdm", "lcm", "rcm", "lcm", "st"],
  },
  {
    id: "contra",
    label: "Contragolpe relámpago por banda",
    sequence: ["rcb", "cdm", "lw", "st"],
  },
] as const;

export default function TacticalPitch() {
  const [formation, setFormation] = useState<FormationKey>("4-3-3");
  const [activePlayId, setActivePlayId] = useState<string>("tikitaka");
  const [stepIndex, setStepIndex] = useState<number>(0);
  const [selectedId, setSelectedId] = useState<string>("lcm");

  const players = FORMATIONS[formation];
  const activePlay = PLAYS.find((p) => p.id === activePlayId) ?? PLAYS[0];

  useEffect(() => {
    setStepIndex(0);
    const timer = setInterval(() => {
      setStepIndex((prev) => (prev + 1) % activePlay.sequence.length);
    }, 1150);
    return () => clearInterval(timer);
  }, [activePlayId, formation, activePlay.sequence.length]);

  const ballPlayerId = activePlay.sequence[stepIndex];
  const ballPlayer = players.find((p) => p.id === ballPlayerId) ?? players[0];
  const selectedPlayer = players.find((p) => p.id === selectedId) ?? players[0];

  const passSegments = activePlay.sequence.slice(0, stepIndex + 1).map((id, idx, arr) => {
    if (idx === 0) return null;
    const from = players.find((p) => p.id === arr[idx - 1]);
    const to = players.find((p) => p.id === id);
    if (!from || !to) return null;
    return { from, to, key: `${from.id}-${to.id}-${idx}` };
  });

  return (
    <section id="cancha-tactica" className={styles.section} aria-labelledby="pitch-title">
      <div className={styles.inner}>
        <header className={styles.header}>
          <div>
            <p className={styles.kicker}>El Laboratorio Táctico — En la Cancha</p>
            <h2 id="pitch-title" className={styles.title}>
              Pizarra Verde en Tiempo Real
            </h2>
          </div>
        </header>

        <div className={styles.controlsBar} role="group" aria-label="Formaciones tácticas">
          {(["4-3-3", "4-2-3-1", "3-5-2"] as FormationKey[]).map((key) => (
            <button
              key={key}
              type="button"
              className={`${styles.pillBtn} ${
                formation === key ? styles.pillBtnActive : ""
              }`}
              onClick={() => setFormation(key)}
            >
              Formación {key}
            </button>
          ))}
        </div>

        <div className={styles.layout}>
          <div className={styles.pitchFrame}>
            <svg
              className={styles.pitchSvg}
              viewBox="0 0 1000 620"
              role="img"
              aria-label={`Cancha de fútbol en formación ${formation}`}
            >
              <defs>
                <radialGradient id="pitch-light" cx="50%" cy="50%" r="60%">
                  <stop offset="0%" stopColor="#16A34A" stopOpacity="0.24" />
                  <stop offset="100%" stopColor="#050811" stopOpacity="0.45" />
                </radialGradient>
              </defs>

              {/* Franjas de césped verde estadio */}
              {Array.from({ length: 10 }).map((_, i) => (
                <rect
                  key={i}
                  x={i * 100}
                  y={0}
                  width={100}
                  height={620}
                  fill={i % 2 === 0 ? "#0E4D2B" : "#136137"}
                />
              ))}
              <rect width="1000" height="620" fill="url(#pitch-light)" />

              {/* Líneas reglamentarias */}
              <g stroke="rgba(255,255,255,0.72)" strokeWidth="2.5" fill="none">
                <rect x="28" y="28" width="944" height="564" rx="4" />
                <line x1="500" y1="28" x2="500" y2="592" />
                <circle cx="500" cy="310" r="78" />
                <circle cx="500" cy="310" r="4" fill="#FFFFFF" />
                {/* Área izquierda */}
                <rect x="28" y="155" width="138" height="310" />
                <rect x="28" y="225" width="52" height="170" />
                <circle cx="122" cy="310" r="3.5" fill="#FFFFFF" />
                {/* Área derecha */}
                <rect x="834" y="155" width="138" height="310" />
                <rect x="920" y="225" width="52" height="170" />
                <circle cx="878" cy="310" r="3.5" fill="#FFFFFF" />
              </g>

              {/* Líneas de pase animadas */}
              {passSegments.map((seg) =>
                seg ? (
                  <line
                    key={seg.key}
                    x1={seg.from.x}
                    y1={seg.from.y}
                    x2={seg.to.x}
                    y2={seg.to.y}
                    stroke="#00D4FF"
                    strokeWidth="3.5"
                    strokeDasharray="8 6"
                    strokeOpacity="0.9"
                  />
                ) : null
              )}

              {/* 11 jugadores */}
              {players.map((p) => {
                const isSelected = p.id === selectedId;
                const hasBall = p.id === ballPlayerId;
                return (
                  <g
                    key={p.id}
                    className={styles.playerToken}
                    style={{ transform: `translate(${p.x}px, ${p.y}px)` }}
                    onClick={() => setSelectedId(p.id)}
                  >
                    {hasBall && (
                      <circle
                        r="27"
                        fill="none"
                        stroke="#00D4FF"
                        strokeWidth="2.5"
                        strokeOpacity="0.8"
                      />
                    )}
                    <circle
                      className={styles.playerCircle}
                      r="19"
                      fill={isSelected ? "#00D4FF" : "#0047FF"}
                      stroke={isSelected ? "#FFFFFF" : "#00D4FF"}
                      strokeWidth="2"
                    />
                    <text
                      y="5"
                      textAnchor="middle"
                      fill={isSelected ? "#050811" : "#FFFFFF"}
                      fontSize="12"
                      fontWeight="800"
                      fontFamily="var(--font-oxanium), sans-serif"
                    >
                      {p.num}
                    </text>
                    <text
                      y="33"
                      textAnchor="middle"
                      fill="#FFFFFF"
                      fontSize="11"
                      fontWeight="700"
                      fontFamily="var(--font-inter), sans-serif"
                    >
                      {p.name}
                    </text>
                  </g>
                );
              })}

              {/* Balón animado */}
              <circle
                cx={ballPlayer.x + 16}
                cy={ballPlayer.y - 16}
                r="7.5"
                fill="#FFFFFF"
                stroke="#050811"
                strokeWidth="2"
                style={{ transition: "cx 0.65s ease, cy 0.65s ease" }}
              />
            </svg>
          </div>

          <aside className={styles.panel}>
            <div>
              <h3 className={styles.panelTitle}>Jugadas Animadas</h3>
              <div className={styles.playList}>
                {PLAYS.map((play) => (
                  <button
                    key={play.id}
                    type="button"
                    className={`${styles.playBtn} ${
                      activePlayId === play.id ? styles.playBtnActive : ""
                    }`}
                    onClick={() => setActivePlayId(play.id)}
                  >
                    ▶ {play.label}
                  </button>
                ))}
              </div>
            </div>

            <div className={styles.playerCard}>
              <p className={styles.playerRole}>
                {selectedPlayer.pos} · #{selectedPlayer.num}
              </p>
              <h3 className={styles.playerName}>{selectedPlayer.name}</h3>
              <p className={styles.playerDesc}>{selectedPlayer.role}</p>
              <div className={styles.metricRow}>
                <span>Zona: {selectedPlayer.zone}</span>
                <span>Precisión: {selectedPlayer.accuracy}</span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
