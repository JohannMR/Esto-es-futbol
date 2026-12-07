import Hero from "@/components/sections/Hero";
import { AudioContextProvider } from "@/components/providers/AudioContextProvider";
import Manifesto from "@/components/sections/Manifesto";
import Tactics from "@/components/sections/Tactics";
import PlayersShowcase from "@/components/sections/PlayersShowcase";
import GoalkeepersShowcase from "@/components/sections/GoalkeepersShowcase";
import Legacy from "@/components/sections/Legacy";
import TalentoCafetero from "@/components/sections/TalentoCafetero";
import PenaltyGame from "@/components/sections/PenaltyGame";
import Season2026 from "@/components/sections/Season2026";
import Download from "@/components/sections/Download";
import Ticker from "@/components/ui/Ticker";

export default function Home() {
  return (
    <AudioContextProvider>
      <a className="skip-link" href="#experiencia">
        Saltar a la experiencia
      </a>
      <main>
        <Hero />
        <Ticker />
        <TalentoCafetero />
        <Manifesto />
        <Tactics />
        <PlayersShowcase />
        <GoalkeepersShowcase />
        <Legacy />
        <PenaltyGame />
        <Season2026 />
        <Download />
      </main>
    </AudioContextProvider>
  );
}
