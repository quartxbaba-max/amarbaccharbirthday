import { useEffect, useCallback } from 'react';
import { gsap } from 'gsap';

export const useInteractiveEffects = () => {
  // Trigger haptic feedback on mobile
  const triggerHaptic = useCallback((pattern = 'short') => {
    if (navigator.vibrate) {
      if (pattern === 'short') {
        navigator.vibrate(10);
      } else if (pattern === 'double') {
        navigator.vibrate([10, 20, 10]);
      } else if (pattern === 'long') {
        navigator.vibrate(30);
      }
    }
  }, []);

  // Create particle effects at cursor position
  const createParticleEffect = useCallback((e) => {
    const rect = e.target.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const particle = document.createElement('div');
    particle.className = 'click-particle';
    particle.style.left = x + 'px';
    particle.style.top = y + 'px';
    particle.innerHTML = '✨';

    e.target.appendChild(particle);

    gsap.to(particle, {
      y: -50,
      opacity: 0,
      duration: 0.8,
      ease: 'power2.out',
      onComplete: () => particle.remove(),
    });
  }, []);

  // Create heart particles
  const createHeartParticle = useCallback((e) => {
    const rect = e.target.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const particle = document.createElement('div');
    particle.className = 'heart-particle';
    particle.style.left = x + 'px';
    particle.style.top = y + 'px';
    particle.innerHTML = '💗';

    e.target.appendChild(particle);

    gsap.fromTo(
      particle,
      { scale: 0, opacity: 1 },
      {
        scale: 1,
        opacity: 0,
        y: -80,
        duration: 1.2,
        ease: 'power2.out',
        onComplete: () => particle.remove(),
      }
    );

    triggerHaptic('short');
  }, [triggerHaptic]);

  // Create cursor tracer effect
  useEffect(() => {
    const tracer = document.createElement('div');
    tracer.className = 'cursor-tracer';
    tracer.style.position = 'fixed';
    tracer.style.pointerEvents = 'none';
    tracer.style.fontSize = '24px';
    tracer.innerHTML = '✨';
    tracer.style.opacity = '0.6';
    document.body.appendChild(tracer);

    let mouseX = 0;
    let mouseY = 0;
    let tracerX = 0;
    let tracerY = 0;

    const handleMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const animate = () => {
      tracerX += (mouseX - tracerX) * 0.2;
      tracerY += (mouseY - tracerY) * 0.2;

      tracer.style.left = tracerX + 'px';
      tracer.style.top = tracerY + 'px';
      tracer.style.transform = 'translate(-50%, -50%)';

      requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', handleMouseMove);
    animate();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      tracer.remove();
    };
  }, []);

  return {
    triggerHaptic,
    createParticleEffect,
    createHeartParticle,
  };
};
