import BackgroundImage from "@/components/background-image";
import BottomDock from "@/components/bottom-dock/index";
import NowPlaying from "@/components/bottom-dock/now-playing";
import Pomodoro from "@/components/bottom-dock/pomodoro";
import Time from "@/components/bottom-dock/time";
import Greeting from "@/components/greeting";
import HomePubLogo from "@/components/home-pub-logo";

export default function Home() {
  return (
    <BackgroundImage>
      <HomePubLogo />
      <Greeting />
      <BottomDock
        left={<Pomodoro />}
        center={<Time />}
        right={<NowPlaying />}
      />
    </BackgroundImage>
  );
}
