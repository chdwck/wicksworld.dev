"use client";

import { useEffect, useRef } from "react";

export default function SandCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const game = new GameState(canvas);

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      canvas.width = parent.clientWidth;
      canvas.height = parent.clientHeight;
      game.start();
    };

    resize();
    window.addEventListener("resize", resize);
    return () => {
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="w-full h-full block" />;
}

// each sand particle moves down if there is nothing below it,
// diagonally if blocked
const PARTICLE_COUNT = 1000;
function draw(ctx: CanvasRenderingContext2D) {
  ctx.fillStyle = "#FFF";

  // requestAnimationFrame(() => draw(ctx))
}

class GameState {
  ctx: CanvasRenderingContext2D;
  particles: Record<string, Particle> = {};

  state = {
    isCreatingSand: false,
    mousePosition: [-1, -1],
  };

  constructor(canvas: HTMLCanvasElement) {
    this.ctx = canvas.getContext("2d")!;

    this.ctx.canvas.addEventListener(
      "mousedown",
      this.handleMouseDown.bind(this),
    );
    this.ctx.canvas.addEventListener("mouseup", this.handleMouseUp.bind(this));
    this.ctx.canvas.addEventListener(
      "mousemove",
      this.handleMouseMove.bind(this),
    );
  }

  handleMouseDown(e: MouseEvent) {
    console.log("mousedown");
    this.state.isCreatingSand = true;
    this.state.mousePosition[0] = e.clientX;
    this.state.mousePosition[1] = e.clientY;
  }
  handleMouseUp() {
    this.state.isCreatingSand = false;
    this.state.mousePosition[0] = -1;
    this.state.mousePosition[1] = -1;
  }

  handleMouseMove(e: MouseEvent) {
    this.state.mousePosition[0] = e.clientX;
    this.state.mousePosition[1] = e.clientY;
  }

  start() {
    this.draw();
  }

  update() {
    if (this.state.isCreatingSand) {
      const key = `${this.state.mousePosition[0]}_${this.state.mousePosition[1]}`;
      this.particles[key] = createParticle(
        this.state.mousePosition[0],
        this.state.mousePosition[1],
      );
    }
  }

  draw() {
    this.update();
    console.log("draw");
    this.ctx.clearRect(0, 0, this.ctx.canvas.width, this.ctx.canvas.height);
    this.ctx.fillStyle = "#FFF";
    for (const key in this.particles) {
      const p = this.particles[key];
      this.ctx.fillRect(p.x, p.y, 1, 1);
    }
    requestAnimationFrame(() => this.draw());
  }
}

type Particle = {
  x: number;
  y: number;
};

function createParticle(x: number, y: number): Particle {
  return {
    x,
    y,
  };
}

function drawParticle(ctx: CanvasRenderingContext2D, p: Particle) {
  ctx.fillRect(p.x, p.y, 1, 1);
}
