import { SimulationNodeDatum, SimulationLinkDatum } from 'd3';

export interface Node extends SimulationNodeDatum {
  id: string;
  group: number; // 0: Center, 1: Main Branch, 2: Sub-branch
  label: string;
  val: number; // Size/Importance
  x?: number;
  y?: number;
  fx?: number | null;
  fy?: number | null;
}

export interface Link extends SimulationLinkDatum<Node> {
  source: string | Node;
  target: string | Node;
}

export interface GraphData {
  nodes: Node[];
  links: Link[];
}