"use client";

import { createContext, useContext, useState } from "react";
import { stadiumAudio } from "@/utils/stadiumAudio";

interface AudioContextValue {
  soundOn: boolean;
  toggleSound: () => void;
  playHover: () => void;
  playFlip: () => void;
  playWhistle: () => void;
  playKick: () => void;
  playNetGoal: () => void;
  playPostHit: () => void;
  playCheer: () => void;
  playKickoffPulse: () => void;
}

const AudioCtx = createContext<AudioContextValue | null>(null);

function getNativeCtx(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const w = window as unknown as {
    __stAudioCtx?: AudioContext;
    webkitAudioContext?: typeof AudioContext;
  };
  if (!w.__stAudioCtx) {
    const Ctor = window.AudioContext || w.webkitAudioContext;
    if (!Ctor) return null;
    w.__stAudioCtx = new Ctor();
  }
  if (w.__stAudioCtx.state === "suspended") {
    void w.__stAudioCtx.resume();
  }
  return w.__stAudioCtx;
}

export function AudioContextProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [soundOn, setSoundOn] = useState(false);

  const toggleSound = () => {
    const next = stadiumAudio.setEnabled(!soundOn);
    setSoundOn(next);
    if (next) stadiumAudio.playHoverTick();
  };

  const playHover = () => {
    if (!soundOn) return;
    const ctx = getNativeCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(420, now);
    osc.frequency.exponentialRampToValueAtTime(680, now + 0.06);
    gain.gain.setValueAtTime(0.028, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.065);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.07);
  };

  const playKickoffPulse = () => {
    if (!soundOn) return;
    stadiumAudio.playKickoffPulse();
  };

  const playFlip = () => {
    if (!soundOn) return;
    const ctx = getNativeCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(320, now);
    osc.frequency.exponentialRampToValueAtTime(980, now + 0.09);
    gain.gain.setValueAtTime(0.06, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.11);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.12);
  };

  const playWhistle = () => {
    if (!soundOn) return;
    const ctx = getNativeCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(2650, now);
    osc.frequency.setValueAtTime(2820, now + 0.06);
    osc.frequency.setValueAtTime(2650, now + 0.12);
    gain.gain.setValueAtTime(0.06, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.24);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.25);
  };

  const playKick = () => {
    if (!soundOn) return;
    const ctx = getNativeCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(160, now);
    osc.frequency.exponentialRampToValueAtTime(38, now + 0.12);
    gain.gain.setValueAtTime(0.18, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.15);
  };

  const playNetGoal = () => {
    if (!soundOn) return;
    const ctx = getNativeCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(220, now);
    osc.frequency.exponentialRampToValueAtTime(85, now + 0.18);
    gain.gain.setValueAtTime(0.09, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.2);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.21);
  };

  const playPostHit = () => {
    if (!soundOn) return;
    const ctx = getNativeCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "square";
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(190, now + 0.22);
    gain.gain.setValueAtTime(0.09, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.24);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.25);
  };

  const playCheer = () => {
    if (!soundOn) return;
    const ctx = getNativeCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const bufferSize = ctx.sampleRate * 0.9;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * 0.35;
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(650, now);
    filter.Q.value = 0.8;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.12, now + 0.15);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.88);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noise.start(now);
    noise.stop(now + 0.9);
  };

  return (
    <AudioCtx.Provider
      value={{
        soundOn,
        toggleSound,
        playHover,
        playFlip,
        playWhistle,
        playKick,
        playNetGoal,
        playPostHit,
        playCheer,
        playKickoffPulse,
      }}
    >
      {children}
    </AudioCtx.Provider>
  );
}

export function useStadiumAudio(): AudioContextValue {
  const ctx = useContext(AudioCtx);
  if (!ctx) {
    return {
      soundOn: false,
      toggleSound: () => {},
      playHover: () => {},
      playFlip: () => {},
      playWhistle: () => {},
      playKick: () => {},
      playNetGoal: () => {},
      playPostHit: () => {},
      playCheer: () => {},
      playKickoffPulse: () => {},
    };
  }
  return ctx;
}
