import { Composition } from "remotion";
import { ImproveAsYouGo } from "./compositions/ImproveAsYouGo";
import { LiveCallIntelligence } from "./compositions/LiveCallIntelligence";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="ImproveAsYouGo"
        component={ImproveAsYouGo}
        durationInFrames={360}
        fps={30}
        width={1200}
        height={700}
      />
      <Composition
        id="LiveCallIntelligence"
        component={LiveCallIntelligence}
        durationInFrames={360}
        fps={30}
        width={1200}
        height={700}
      />
    </>
  );
};
