import React, { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { MapPin, Ticket, TrendingUp } from 'lucide-react';

export const AnimatedHero = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    let animationFrameId: number;
    let busX = -200;
    let cloudX1 = 0;
    let cloudX2 = 300;

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Background gradient (dusk sky)
      const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
      gradient.addColorStop(0, '#0F2027');
      gradient.addColorStop(0.5, '#203A43');
      gradient.addColorStop(1, '#2C5364');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Stars
      ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
      for (let i = 0; i < 50; i++) {
        const x = (i * 123) % canvas.width;
        const y = (i * 456) % (canvas.height * 0.6);
        ctx.beginPath();
        ctx.arc(x, y, 1, 0, Math.PI * 2);
        ctx.fill();
      }

      // City lights in distance
      ctx.fillStyle = 'rgba(255, 214, 102, 0.3)';
      for (let i = 0; i < 20; i++) {
        const x = (i * 80) % canvas.width;
        const y = canvas.height * 0.7 + Math.random() * 20;
        ctx.fillRect(x, y, 3, 8);
      }

      // Clouds with parallax
      ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
      
      // Cloud 1
      ctx.beginPath();
      ctx.ellipse(cloudX1, canvas.height * 0.2, 80, 30, 0, 0, Math.PI * 2);
      ctx.fill();
      
      // Cloud 2
      ctx.beginPath();
      ctx.ellipse(cloudX2, canvas.height * 0.35, 100, 40, 0, 0, Math.PI * 2);
      ctx.fill();

      cloudX1 += 0.2;
      cloudX2 += 0.15;
      if (cloudX1 > canvas.width + 100) cloudX1 = -100;
      if (cloudX2 > canvas.width + 120) cloudX2 = -120;

      // Road
      const roadY = canvas.height * 0.75;
      ctx.fillStyle = 'rgba(60, 60, 60, 0.6)';
      ctx.fillRect(0, roadY, canvas.width, canvas.height - roadY);

      // Road markings
      ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
      for (let i = 0; i < canvas.width; i += 60) {
        ctx.fillRect(i, roadY + 20, 30, 4);
      }

      // Bus
      const busY = roadY - 35;
      const busWidth = 150;
      const busHeight = 60;

      // Bus shadow
      ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
      ctx.fillRect(busX + 5, busY + busHeight, busWidth - 10, 5);

      // Bus body
      const busGradient = ctx.createLinearGradient(busX, busY, busX, busY + busHeight);
      busGradient.addColorStop(0, '#3B82F6');
      busGradient.addColorStop(1, '#1E40AF');
      ctx.fillStyle = busGradient;
      ctx.fillRect(busX, busY, busWidth, busHeight);

      // Bus windows
      ctx.fillStyle = 'rgba(135, 206, 250, 0.6)';
      for (let i = 0; i < 5; i++) {
        ctx.fillRect(busX + 15 + i * 25, busY + 10, 20, 25);
      }

      // Bus wheels
      ctx.fillStyle = '#1F2937';
      ctx.beginPath();
      ctx.arc(busX + 30, busY + busHeight, 12, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(busX + busWidth - 30, busY + busHeight, 12, 0, Math.PI * 2);
      ctx.fill();

      // Wheel rims
      ctx.fillStyle = '#4B5563';
      ctx.beginPath();
      ctx.arc(busX + 30, busY + busHeight, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(busX + busWidth - 30, busY + busHeight, 6, 0, Math.PI * 2);
      ctx.fill();

      // Headlights glow
      const glowGradient = ctx.createRadialGradient(busX + busWidth - 5, busY + 40, 0, busX + busWidth - 5, busY + 40, 30);
      glowGradient.addColorStop(0, 'rgba(255, 244, 179, 0.8)');
      glowGradient.addColorStop(1, 'rgba(255, 244, 179, 0)');
      ctx.fillStyle = glowGradient;
      ctx.fillRect(busX + busWidth - 35, busY + 25, 40, 30);

      // Motion blur effect
      ctx.fillStyle = 'rgba(59, 130, 246, 0.1)';
      ctx.fillRect(busX - 20, busY + 10, 20, busHeight - 20);

      busX += 1.5;
      if (busX > canvas.width + 50) {
        busX = -200;
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div className="relative w-full h-[500px] overflow-hidden">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
      
      {/* Floating icons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: [0.4, 0.7, 0.4], y: [0, -15, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-20 left-[10%] text-orange-400"
      >
        <MapPin className="w-8 h-8" />
      </motion.div>
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: [0.4, 0.7, 0.4], y: [0, -20, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute top-32 right-[15%] text-orange-400"
      >
        <Ticket className="w-8 h-8" />
      </motion.div>
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: [0.4, 0.7, 0.4], y: [0, -18, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        className="absolute bottom-32 left-[20%] text-orange-400"
      >
        <TrendingUp className="w-8 h-8" />
      </motion.div>
    </div>
  );
};
