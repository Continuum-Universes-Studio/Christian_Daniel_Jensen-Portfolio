import { useEffect } from "react";

export default function Starfield() {
  useEffect(() => {
    const canvas = document.getElementById("starfield") as HTMLCanvasElement | null;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let stars: { x: number; y: number; r: number; a: number; twinkle: number; speed: number; drift: number }[] = [];
    let width = 0;
    let height = 0;
    let frame = 0;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.floor((width * height) / 9000);
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.4 + 0.2,
        a: Math.random() * 0.7 + 0.2,
        twinkle: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.015 + 0.004,
        drift: Math.random() * 0.08 + 0.02,
      }));
    };

    const draw = (time = 0) => {
      context.clearRect(0, 0, width, height);
      for (const star of stars) {
        const pulse = reduceMotion ? star.a : star.a * (0.65 + Math.sin(time * star.speed + star.twinkle) * 0.35);
        context.beginPath();
        context.fillStyle = `rgba(226, 236, 255, ${pulse})`;
        context.arc(star.x, star.y, star.r, 0, Math.PI * 2);
        context.fill();
        if (!reduceMotion) {
          star.y += star.drift * 0.15;
          if (star.y > height + 2) {
            star.y = -2;
            star.x = Math.random() * width;
          }
        }
      }
      if (!reduceMotion) frame = requestAnimationFrame(draw);
    };

    resize();
    draw();
    const onResize = () => {
      cancelAnimationFrame(frame);
      resize();
      draw();
    };
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return <canvas id="starfield" aria-hidden="true" />;
}
