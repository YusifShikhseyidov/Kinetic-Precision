'use client';

import { useEffect, useRef } from 'react';

export default function WireframeHero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    // Building definition (simple skyscraper shape)
    const buildingNodes: [number, number, number][] = [
      // Base
      [-100, -200, -100], [100, -200, -100], [100, -200, 100], [-100, -200, 100],
      // Mid section
      [-80, 0, -80], [80, 0, -80], [80, 0, 80], [-80, 0, 80],
      // Top section
      [-60, 200, -60], [60, 200, -60], [60, 200, 60], [-60, 200, 60],
      // Spire
      [0, 300, 0]
    ];

    const edges: [number, number][] = [
      // Base
      [0, 1], [1, 2], [2, 3], [3, 0],
      // Mid
      [4, 5], [5, 6], [6, 7], [7, 4],
      // Top
      [8, 9], [9, 10], [10, 11], [11, 8],
      // Vertical connections Base -> Mid
      [0, 4], [1, 5], [2, 6], [3, 7],
      // Vertical connections Mid -> Top
      [4, 8], [5, 9], [6, 10], [7, 11],
      // Spire connections
      [8, 12], [9, 12], [10, 12], [11, 12]
    ];

    let angleX = 0;
    let angleY = 0;
    let mouseX = 0;
    let mouseY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX - width / 2) / width;
      const y = (e.clientY - height / 2) / height;
      mouseX = x;
      mouseY = y;
    };

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('resize', handleResize);

    const project = (x: number, y: number, z: number) => {
      const scale = 800 / (800 + z);
      return {
        x: x * scale + width / 2,
        y: -y * scale + height / 2 + 100 // +100 to center vertically better
      };
    };

    const rotate = (x: number, y: number, z: number, ax: number, ay: number) => {
      // Rotate Y
      let x1 = x * Math.cos(ay) - z * Math.sin(ay);
      let z1 = z * Math.cos(ay) + x * Math.sin(ay);
      
      // Rotate X
      let y2 = y * Math.cos(ax) - z1 * Math.sin(ax);
      let z2 = z1 * Math.cos(ax) + y * Math.sin(ax);

      return [x1, y2, z2];
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      
      // Smooth rotation towards mouse position
      angleY += (mouseX * 2 - angleY) * 0.05;
      angleX += (-mouseY * 0.5 - angleX) * 0.05;
      
      // Auto rotation
      const autoRotate = Date.now() * 0.0002;

      ctx.strokeStyle = '#00F2FF';
      ctx.lineWidth = 1;
      ctx.lineCap = 'round';

      const projectedNodes = buildingNodes.map(node => {
        const rotated = rotate(node[0], node[1], node[2], angleX, angleY + autoRotate);
        return project(rotated[0], rotated[1], rotated[2]);
      });

      // Draw edges
      edges.forEach(edge => {
        const p1 = projectedNodes[edge[0]];
        const p2 = projectedNodes[edge[1]];
        
        // Distance based opacity for depth effect
        ctx.globalAlpha = 0.6;
        
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.stroke();
      });

      // Draw nodes
      projectedNodes.forEach(p => {
        ctx.fillStyle = '#0A0F1E';
        ctx.strokeStyle = '#00F2FF';
        ctx.globalAlpha = 1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      });

      requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      className="absolute inset-0 w-full h-full pointer-events-none opacity-40"
    />
  );
}
