import { useEffect } from "react";

import markup from "@/content/legacy-portfolio.html?raw";
import { portfolioScripts } from "@/content/legacy-portfolio-scripts";

import "@/styles/legacy-portfolio.css";
import "@/styles/legacy-sector-and-metrics.css";
import "@/styles/legacy-professional-summary.css";
import "@/styles/legacy-site-navigation.css";

export default function ImportedPortfolio() {
  useEffect(() => {
    if (document.getElementById("source-portfolio-scripts")) return;
    const script = document.createElement("script");
    script.id = "source-portfolio-scripts";
    script.textContent = portfolioScripts;
    document.body.appendChild(script);
  }, []);

  useEffect(() => {
    const counters = Array.from(
      document.querySelectorAll<HTMLElement>("#portfolio .stat strong"),
    );
    if (counters.length === 0) return undefined;

    const animations: Array<() => void> = [];
    const animate = (element: HTMLElement, target: number, suffix: string, index: number) => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        element.textContent = `${target}${suffix}`;
        return;
      }

      element.textContent = `0${suffix}`;
      let frame = 0;
      const timer = window.setTimeout(() => {
        const duration = 1800;
        let startedAt: number | undefined;
        const tick = (now: number) => {
          if (startedAt === undefined) startedAt = now;
          const progress = Math.min((now - startedAt) / duration, 1);
          const eased = 1 - (1 - progress) ** 3;
          element.textContent = `${progress === 1 ? target : Math.floor(target * eased)}${suffix}`;
          if (progress < 1) frame = window.requestAnimationFrame(tick);
        };
        frame = window.requestAnimationFrame(tick);
      }, index * 110);
      animations.push(() => {
        window.clearTimeout(timer);
        window.cancelAnimationFrame(frame);
      });
    };

    if (!("IntersectionObserver" in window)) {
      counters.forEach((element, index) => {
        const match = element.textContent?.trim().match(/^(\d+)(.*)$/);
        if (match) animate(element, Number(match[1]), match[2] ?? "", index);
      });
      return () => animations.forEach((cancel) => cancel());
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting || !(entry.target instanceof HTMLElement)) return;
          const index = counters.indexOf(entry.target);
          const match = entry.target.textContent?.trim().match(/^(\d+)(.*)$/);
          observer.unobserve(entry.target);
          if (match) animate(entry.target, Number(match[1]), match[2] ?? "", index);
        });
      },
      { threshold: 0.3 },
    );
    counters.forEach((element) => observer.observe(element));

    return () => {
      observer.disconnect();
      animations.forEach((cancel) => cancel());
    };
  }, []);

  return <div dangerouslySetInnerHTML={{ __html: markup }} />;
}