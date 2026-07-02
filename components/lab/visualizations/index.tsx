import type { Project } from "@/types";
import { FlowDiagram } from "./flow-diagram";
import { Waveform } from "./waveform";
import { NetworkGraph } from "./network-graph";
import { MarketMap } from "./market-map";
import { ContainerAssembly } from "./container-assembly";

export function ProjectVisualization({ project }: { project: Project }) {
  const { animationTheme, colorPalette, pipelineSteps } = project;

  switch (animationTheme) {
    case "flow-diagram":
      return <FlowDiagram steps={pipelineSteps ?? ["Input", "Process", "Output"]} color={colorPalette.primary} />;
    case "waveform":
      return <Waveform color={colorPalette.primary} />;
    case "network-graph":
      return <NetworkGraph color={colorPalette.primary} />;
    case "market-map":
      return <MarketMap color={colorPalette.primary} secondaryColor={colorPalette.secondary} />;
    case "container-assembly":
      return <ContainerAssembly color={colorPalette.primary} />;
    default:
      return null;
  }
}
