"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Script from "next/script";
import type * as D3 from "d3";
import type { Stat } from "@/lib/profile";

declare global {
  interface Window {
    d3?: typeof D3;
  }
}

// Pinned D3 v7 from the jsDelivr CDN; loaded only on pages that show the radar.
const D3_SRC = "https://cdn.jsdelivr.net/npm/d3@7.9.0/dist/d3.min.js";

const SIZE = 340;
const RADIUS = 112;
const C = {
  ring: "rgb(183 156 255 / 18%)",
  spoke: "rgb(183 156 255 / 26%)",
  fill: "rgb(183 156 255 / 22%)",
  stroke: "#b79cff",
  surface: "#18121f",
  muted: "#9a93ad",
};

export function StatRadar({ stats }: { stats: readonly Stat[] }) {
  const ref = useRef<SVGSVGElement>(null);
  // D3 may already be on the page after a client-side navigation; then onLoad won't
  // fire again. `ready` doesn't change the rendered markup, so this can't mismatch.
  const [ready, setReady] = useState(() => typeof window !== "undefined" && !!window.d3);
  const [tip, setTip] = useState<{ x: number; y: number; stat: Stat } | null>(null);

  const draw = useCallback(() => {
    const d3 = window.d3;
    const svg = ref.current;
    if (!d3 || !svg) return;

    const n = stats.length;
    const angle = (i: number) => (i / n) * 2 * Math.PI - Math.PI / 2; // first axis points up
    const r = d3.scaleLinear().domain([0, 100]).range([0, RADIUS]);
    const point = (i: number, v: number): [number, number] => [
      Math.cos(angle(i)) * r(v),
      Math.sin(angle(i)) * r(v),
    ];
    const ring = (v: number) => stats.map((_, i) => point(i, v));
    const closed = d3.line().curve(d3.curveLinearClosed);
    const final = stats.map((s, i) => point(i, s.value));
    const scaled = (t: number) => stats.map((s, i) => point(i, s.value * t));
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const root = d3.select(svg);
    root.selectAll("*").remove();
    const g = root.append("g").attr("transform", `translate(${SIZE / 2},${SIZE / 2})`);

    // Recessive grid: hexagon rings at 25/50/75/100 and spokes.
    g.selectAll("path.ring")
      .data([25, 50, 75, 100])
      .join("path")
      .attr("d", (v) => closed(ring(v)))
      .attr("fill", (v) => (v === 100 ? "rgb(183 156 255 / 4%)" : "none"))
      .attr("stroke", C.ring)
      .attr("stroke-width", 1);
    g.selectAll("line.spoke")
      .data(stats)
      .join("line")
      .attr("x2", (_, i) => point(i, 100)[0])
      .attr("y2", (_, i) => point(i, 100)[1])
      .attr("stroke", C.spoke)
      .attr("stroke-width", 1);

    // Axis labels: stat names outside the outer ring. Values live in the stat list and tooltip.
    g.selectAll("text.label")
      .data(stats)
      .join("text")
      .attr("x", (_, i) => point(i, 112)[0])
      .attr("y", (_, i) => point(i, 112)[1])
      .attr("dx", (_, i) => Math.cos(angle(i)) * 10)
      .attr("dy", (_, i) => Math.sin(angle(i)) * 10)
      .attr("text-anchor", (_, i) => {
        const x = Math.cos(angle(i));
        return Math.abs(x) < 0.2 ? "middle" : x > 0 ? "start" : "end";
      })
      .attr("dominant-baseline", (_, i) => {
        const y = Math.sin(angle(i));
        return Math.abs(y) < 0.2 ? "middle" : y > 0 ? "hanging" : "auto";
      })
      .attr("fill", C.muted)
      .style("font-family", "var(--font-display)")
      .style("font-size", "14px")
      .text((d) => d.label);

    // The stat shape: grows out from the centre once, on load.
    const shape = g
      .append("path")
      .attr("fill", C.fill)
      .attr("stroke", C.stroke)
      .attr("stroke-width", 2)
      .attr("stroke-linejoin", "round");
    const dots = g
      .selectAll<SVGCircleElement, Stat>("circle.dot")
      .data(stats)
      .join("circle")
      .attr("r", 4.5)
      .attr("fill", C.stroke)
      .attr("stroke", C.surface)
      .attr("stroke-width", 2);

    if (reduceMotion) {
      shape.attr("d", closed(final));
      dots.attr("cx", (_, i) => final[i][0]).attr("cy", (_, i) => final[i][1]);
    } else {
      const ease = d3.easeBackOut.overshoot(1.4);
      shape
        .attr("d", closed(scaled(0)))
        .transition()
        .duration(900)
        .ease(ease)
        .attrTween("d", () => (t) => closed(scaled(t)) ?? "");
      dots
        .attr("cx", 0)
        .attr("cy", 0)
        .transition()
        .duration(900)
        .ease(ease)
        .attr("cx", (_, i) => final[i][0])
        .attr("cy", (_, i) => final[i][1]);
    }

    // Hover: hit targets larger than the dots; the tooltip shows the value.
    g.selectAll<SVGCircleElement, Stat>("circle.hit")
      .data(stats)
      .join("circle")
      .attr("cx", (_, i) => final[i][0])
      .attr("cy", (_, i) => final[i][1])
      .attr("r", 16)
      .attr("fill", "transparent")
      .on("mouseenter", (_, d) => {
        const [x, y] = final[stats.indexOf(d)];
        setTip({ x: x + SIZE / 2, y: y + SIZE / 2, stat: d });
        dots.filter((s) => s === d).attr("r", 6.5);
      })
      .on("mouseleave", () => {
        setTip(null);
        dots.attr("r", 4.5);
      });
  }, [stats]);

  useEffect(() => {
    if (ready) draw();
  }, [ready, draw]);

  return (
    <div className="relative mx-auto w-full max-w-[340px]">
      <Script src={D3_SRC} strategy="afterInteractive" onLoad={() => setReady(true)} />
      <svg
        ref={ref}
        viewBox={`0 0 ${SIZE} ${SIZE}`}
        className="h-auto w-full overflow-visible"
        role="img"
        aria-label={`Stat radar: ${stats.map((s) => `${s.label} ${s.value}`).join(", ")}`}
      />
      {tip && (
        <div
          className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-[calc(100%+12px)] rounded-md border bg-popover px-2.5 py-1.5 text-sm whitespace-nowrap shadow-lg"
          style={{ left: `${(tip.x / SIZE) * 100}%`, top: `${(tip.y / SIZE) * 100}%` }}
        >
          <span className="font-heading text-primary">{tip.stat.label}</span>{" "}
          <span className="font-bold text-foreground tabular-nums">{tip.stat.value}</span>
          <span className="block text-xs text-muted-foreground">{tip.stat.note}</span>
        </div>
      )}
    </div>
  );
}
