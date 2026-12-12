
import { useEffect, useRef } from "react";
import "./NeuralTexture.css";

function NeuralTexture() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    let width = 0;
    let height = 0;
    let animationFrame;
    let nodes = [];

    const cursor = {
      x: -1000,
      y: -1000,
      active: false
    };

    function createNodes() {
      const count = Math.min(
        150,
        Math.max(40, Math.floor((width * height) / 18000))
      );

      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 0.7 + 0.7
      }));
    }

    function resizeCanvas() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      const parent = canvas.parentElement;
      if (!parent) return;

      width = window.innerWidth;
      height = window.innerHeight;

      canvas.width = width * dpr;
      canvas.height = height * dpr;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      createNodes();
    }

    function handleMouseMove(event) {
      const rect = canvas.getBoundingClientRect();

      cursor.x = event.clientX - rect.left;
      cursor.y = event.clientY - rect.top;
      cursor.active = true;
    }

    function handleMouseLeave() {
      cursor.active = false;
    }

    function draw() {
      ctx.clearRect(0, 0, width, height);

      const connectionDistance = 145;
      const interactionDistance = 190;

      // Neural connections
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];

          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const distance = Math.hypot(dx, dy);

          if (distance < connectionDistance) {
            let opacity =
              (1 - distance / connectionDistance) * 0.18;

            if (cursor.active) {
              const midX = (a.x + b.x) / 2;
              const midY = (a.y + b.y) / 2;

              const cursorDistance = Math.hypot(
                midX - cursor.x,
                midY - cursor.y
              );

              if (cursorDistance < interactionDistance) {
                const glow =
                  1 - cursorDistance / interactionDistance;

                opacity += glow * 0.45;
              }
            }

            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(187, 168, 239, ${opacity})`;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }
      }

      // Neural nodes
      nodes.forEach((node) => {
        let glow = 0;

        if (cursor.active) {
          const distance = Math.hypot(
            node.x - cursor.x,
            node.y - cursor.y
          );

          if (distance < interactionDistance) {
            glow = 1 - distance / interactionDistance;
          }
        }

        if (glow > 0) {
          ctx.beginPath();
          ctx.arc(
            node.x,
            node.y,
            8 + glow * 7,
            0,
            Math.PI * 2
          );

          ctx.fillStyle =
            `rgba(187, 168, 239, ${glow * 0.22})`;
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(
          node.x,
          node.y,
          node.radius + glow * 1.5,
          0,
          Math.PI * 2
        );

        ctx.fillStyle =
          `rgba(213, 197, 255, ${0.30 + glow * 0.70})`;
        ctx.fill();
      });

      // Cursor glow
      if (cursor.active) {
        const gradient = ctx.createRadialGradient(
          cursor.x,
          cursor.y,
          0,
          cursor.x,
          cursor.y,
          interactionDistance
        );

        gradient.addColorStop(
          0,
          "rgba(187, 168, 239, 0.045)"
        );

        gradient.addColorStop(
          1,
          "rgba(187, 168, 239, 0)"
        );

        ctx.fillStyle = gradient;
        ctx.fillRect(
          cursor.x - interactionDistance,
          cursor.y - interactionDistance,
          interactionDistance * 2,
          interactionDistance * 2
        );
      }

      animationFrame = requestAnimationFrame(draw);
    }

    resizeCanvas();
    draw();

    // const resizeObserver = new ResizeObserver(resizeCanvas);

    // if (canvas.parentElement) {
    //   resizeObserver.observe(canvas.parentElement);
    // }

    window.addEventListener("resize", resizeCanvas);

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("blur", handleMouseLeave);

    return () => {
      cancelAnimationFrame(animationFrame);
      // resizeObserver.disconnect();
      window.removeEventListener("resize", resizeCanvas);

      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("blur", handleMouseLeave);
    };
  }, []);

  // return <canvas ref={canvasRef} className="neural-texture" />;
  return (
  <canvas
    ref={canvasRef}
    className="neural-texture"
    style={{
      position: "fixed",
      top: 0,
      left: 0,
      width: "100vw",
      height: "100vh",
      display: "block",
      pointerEvents: "none",
      zIndex: 0,
      opacity: 0.8
    }}
  />
);
}

export default NeuralTexture;
