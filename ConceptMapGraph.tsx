import React, { useEffect, useRef, useState } from 'react';
import * as d3 from 'd3';
import { GraphData, Node, Link } from '../types';

interface ConceptMapProps {
  data: GraphData;
  width: number;
  height: number;
}

const ConceptMapGraph: React.FC<ConceptMapProps> = ({ data, width, height }) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);

  useEffect(() => {
    if (!svgRef.current || !data.nodes.length) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove(); // Clear previous render

    // Zoom behavior
    const g = svg.append("g");
    const zoom = d3.zoom<SVGSVGElement, unknown>()
      .scaleExtent([0.1, 4])
      .on("zoom", (event) => {
        g.attr("transform", event.transform);
      });
    svg.call(zoom);

    // Forces
    const simulation = d3.forceSimulation<Node>(data.nodes)
      .force("link", d3.forceLink<Node, Link>(data.links).id((d) => d.id).distance(100))
      .force("charge", d3.forceManyBody().strength(-500))
      .force("center", d3.forceCenter(width / 2, height / 2))
      .force("collide", d3.forceCollide().radius((d) => (d as Node).val * 3 + 10).iterations(2));

    // Lines
    const link = g.append("g")
      .attr("stroke", "#94a3b8") // Slate-400
      .attr("stroke-opacity", 0.6)
      .selectAll("line")
      .data(data.links)
      .join("line")
      .attr("stroke-width", 1.5);

    // Nodes Group
    const node = g.append("g")
      .selectAll("g")
      .data(data.nodes)
      .join("g")
      .call(d3.drag<SVGGElement, Node>()
        .on("start", dragstarted)
        .on("drag", dragged)
        .on("end", dragended));

    // Node Circles
    node.append("circle")
      .attr("r", (d) => d.val * 1.5)
      .attr("fill", (d) => {
        if (d.group === 0) return "#dc2626"; // Red for central idea (Prompt requirement)
        if (d.group === 1) return "#1d4ed8"; // Blue for main branches
        return "#f8fafc"; // White/Light for leaves
      })
      .attr("stroke", (d) => {
        if (d.group === 2) return "#1d4ed8";
        return "#fff";
      })
      .attr("stroke-width", (d) => d.group === 0 ? 4 : 2)
      .style("cursor", "pointer")
      .on("mouseover", (event, d) => setHoveredNode(d.label))
      .on("mouseout", () => setHoveredNode(null));

    // Labels
    node.append("text")
      .text((d) => d.label)
      .attr("x", (d) => d.val * 1.8)
      .attr("y", 5)
      .style("font-family", "Inter, sans-serif")
      .style("font-size", (d) => {
        if (d.group === 0) return "16px";
        if (d.group === 1) return "14px";
        return "10px";
      })
      .style("font-weight", (d) => d.group === 0 ? "bold" : "normal")
      .style("fill", "#1e293b")
      .style("pointer-events", "none")
      .style("text-shadow", "2px 2px 4px white, -2px -2px 4px white, 2px -2px 4px white, -2px 2px 4px white");

    // Simulation Tick
    simulation.on("tick", () => {
      link
        .attr("x1", (d) => (d.source as Node).x!)
        .attr("y1", (d) => (d.source as Node).y!)
        .attr("x2", (d) => (d.target as Node).x!)
        .attr("y2", (d) => (d.target as Node).y!);

      node
        .attr("transform", (d) => `translate(${d.x},${d.y})`);
    });

    function dragstarted(event: d3.D3DragEvent<SVGGElement, Node, unknown>, d: Node) {
      if (!event.active) simulation.alphaTarget(0.3).restart();
      d.fx = d.x;
      d.fy = d.y;
    }

    function dragged(event: d3.D3DragEvent<SVGGElement, Node, unknown>, d: Node) {
      d.fx = event.x;
      d.fy = event.y;
    }

    function dragended(event: d3.D3DragEvent<SVGGElement, Node, unknown>, d: Node) {
      if (!event.active) simulation.alphaTarget(0);
      d.fx = null;
      d.fy = null;
    }

    return () => {
      simulation.stop();
    };
  }, [data, width, height]);

  return (
    <div className="relative w-full h-full overflow-hidden bg-slate-50 border border-slate-200 rounded-xl shadow-inner">
      <svg ref={svgRef} width={width} height={height} className="w-full h-full" />
      
      {/* Optional Interactive Tooltip Overlay */}
      {hoveredNode && (
        <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm p-3 rounded-lg shadow-lg border border-slate-200 text-slate-800 text-sm animate-fade-in pointer-events-none">
          <strong>Concepto:</strong> {hoveredNode}
        </div>
      )}
    </div>
  );
};

export default ConceptMapGraph;