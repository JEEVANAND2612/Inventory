
"use client";

import { useEffect } from "react";

export default function ComponentInspector() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "development") return;

    let enabled = false;
    let highlighted: HTMLElement | null = null;

    const overlay = document.createElement("div");

    Object.assign(overlay.style, {
      position: "fixed",
      pointerEvents: "none",
      zIndex: "999999",
      border: "2px solid #3b82f6",
      background: "rgba(59,130,246,0.12)",
      display: "none",
    });

    const tooltip = document.createElement("div");

    Object.assign(tooltip.style, {
      position: "fixed",
      zIndex: "1000000",
      background: "#111827",
      color: "#fff",
      padding: "6px 10px",
      fontSize: "12px",
      borderRadius: "5px",
      pointerEvents: "none",
      display: "none",
      maxWidth: "400px",
    });

    document.body.append(overlay, tooltip);

    const getSource = (element: HTMLElement) => {
      const source = element.getAttribute("data-component-source");

      return source || "Source location unavailable";
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.ctrlKey && event.shiftKey) {
        enabled = true;
      }
    };

    const handleKeyUp = (event: KeyboardEvent) => {
      if (!event.ctrlKey || !event.shiftKey) {
        enabled = false;
        overlay.style.display = "none";
        tooltip.style.display = "none";
        highlighted = null;
      }
    };

    const handleMouseMove = (event: MouseEvent) => {
      if (!enabled) return;

      const element = document.elementFromPoint(
        event.clientX,
        event.clientY
      ) as HTMLElement | null;

      if (!element || element === overlay || element === tooltip) {
        return;
      }

      highlighted = element;

      const rect = element.getBoundingClientRect();

      overlay.style.display = "block";
      overlay.style.left = `${rect.left}px`;
      overlay.style.top = `${rect.top}px`;
      overlay.style.width = `${rect.width}px`;
      overlay.style.height = `${rect.height}px`;

      tooltip.style.display = "block";
      tooltip.style.left = `${event.clientX + 12}px`;
      tooltip.style.top = `${event.clientY + 12}px`;

      tooltip.textContent = getSource(element);
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);
    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
      window.removeEventListener("mousemove", handleMouseMove);
      overlay.remove();
      tooltip.remove();
    };
  }, []);

  return null;
}
