import React, { useEffect, useRef } from 'react';

export default function AuroraBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let animationId: number;

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reducedMotion = reducedMotionQuery.matches;

    const handleReducedMotionChange = (e: MediaQueryListEvent) => {
      reducedMotion = e.matches;
      resize();
      cancelAnimationFrame(animationId);
      if (!reducedMotion) {
        animationId = requestAnimationFrame(animate);
      } else {
        drawBackground(0);
        drawStars(0);
      }
    };
    reducedMotionQuery.addEventListener('change', handleReducedMotionChange);

    interface Star {
      x: number;
      y: number;
      r: number;
      alpha: number;
      speedX: number;
      speedY: number;
      twinkle: number;
      depth: number;
    }

    const STAR_COUNT = 40;
    const stars: Star[] = [];
    const getStarCount = () => {
      const isMobile = window.innerWidth < 768;
      if (reducedMotion) return isMobile ? 15 : 25;
      return isMobile ? 25 : STAR_COUNT;
    };

    function createStar(): Star {
      const depth = Math.random() * 1 + 0.2;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.8 + 0.4,
        alpha: Math.random() * 0.8 + 0.15,
        speedX: (Math.random() - 0.5) * 0.12 * depth,
        speedY: (Math.random() - 0.5) * 0.08 * depth,
        twinkle: Math.random() * Math.PI * 2,
        depth,
      };
    }

    function resize() {
      if (!canvas) return;
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = width + 'px';
      canvas.style.height = height + 'px';

      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);

      stars.length = 0;
      const count = getStarCount();
      for (let i = 0; i < count; i++) {
        stars.push(createStar());
      }
    }

    function drawBackground(t: number) {
      // Just clear the canvas since CSS aurora-space-bg handles the rich gradients and aurora blobs
      // This massively improves performance on low-power devices.
      ctx!.clearRect(0, 0, width, height);
    }


    function drawStars(t: number) {
      const isMobile = window.innerWidth < 768;
      
      for (const s of stars) {
        if (!reducedMotion) {
          s.x += s.speedX;
          s.y += s.speedY;

          if (s.x < -10) s.x = width + 10;
          if (s.x > width + 10) s.x = -10;
          if (s.y < -10) s.y = height + 10;
          if (s.y > height + 10) s.y = -10;
        }

        const twinkle = 0.55 + Math.sin(t * 0.002 + s.twinkle) * 0.35;
        const alpha = s.alpha * twinkle;

        ctx!.beginPath();
        ctx!.fillStyle = `rgba(88, 190, 255, ${alpha})`;
        
        // Massive performance killer on mobile, disable shadowBlur
        if (!isMobile) {
          ctx!.shadowColor = 'rgba(80, 190, 255, 0.9)';
          ctx!.shadowBlur = 10 * s.depth;
        }
        
        ctx!.arc(s.x, s.y, s.r * s.depth, 0, Math.PI * 2);
        ctx!.fill();

        if (s.depth > 0.9 && !isMobile) {
          ctx!.beginPath();
          ctx!.strokeStyle = `rgba(120, 215, 255, ${alpha * 0.35})`;
          ctx!.lineWidth = 0.5;
          ctx!.moveTo(s.x - 5, s.y);
          ctx!.lineTo(s.x + 5, s.y);
          ctx!.moveTo(s.x, s.y - 5);
          ctx!.lineTo(s.x, s.y + 5);
          ctx!.stroke();
        }
      }
      ctx!.shadowBlur = 0;
    }

    function animate(t: number) {
      if (reducedMotion) {
        drawBackground(t);
        drawStars(t);
        return;
      }
      drawBackground(t);
      drawStars(t);
      animationId = requestAnimationFrame(animate);
    }

    resize();
    animate(0);

    window.addEventListener('resize', resize);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
      reducedMotionQuery.removeEventListener('change', handleReducedMotionChange);
    };
  }, []);

  return (
    <div className="aurora-space-bg" aria-hidden="true">
      <canvas ref={canvasRef} id="auroraSpaceCanvas" />
    </div>
  );
}
