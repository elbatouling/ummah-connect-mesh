import { AbsoluteFill, Series } from "remotion";
import { COLORS } from "./theme";
import { SceneIntro } from "./scenes/SceneIntro";
import { SceneProblem } from "./scenes/SceneProblem";
import { SceneLost } from "./scenes/SceneLost";
import { SceneBroadcast } from "./scenes/SceneBroadcast";
import { SceneResponse } from "./scenes/SceneResponse";
import { SceneReunion } from "./scenes/SceneReunion";
import { SceneOutro } from "./scenes/SceneOutro";
import { PersistentBg } from "./components/PersistentBg";

export const MainVideo = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bgDeep, fontFamily: "Outfit, sans-serif" }}>
      <PersistentBg />
      <Series>
        <Series.Sequence durationInFrames={150}><SceneIntro /></Series.Sequence>
        <Series.Sequence durationInFrames={210}><SceneProblem /></Series.Sequence>
        <Series.Sequence durationInFrames={240}><SceneLost /></Series.Sequence>
        <Series.Sequence durationInFrames={300}><SceneBroadcast /></Series.Sequence>
        <Series.Sequence durationInFrames={240}><SceneResponse /></Series.Sequence>
        <Series.Sequence durationInFrames={210}><SceneReunion /></Series.Sequence>
        <Series.Sequence durationInFrames={150}><SceneOutro /></Series.Sequence>
      </Series>
    </AbsoluteFill>
  );
};
