import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

const sakuraPetals = Array.from({ length: 18 });

export default function Hero() {
  const bgRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      const layer = bgRef.current;
      if (!layer) return;
      const speed = 0.02;
      const x = (window.innerWidth / 2 - e.clientX) * speed;
      const y = (window.innerHeight / 2 - e.clientY) * speed;
      layer.style.transform = `translate3d(${x}px, ${y}px, 0) scale(1.05)`;
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section id="hero" className="hero-section position-relative overflow-hidden">
      <div ref={bgRef} className="hero-bg-layer" />

      <div className="sakura-layer">
        {sakuraPetals.map((_, i) => (
          <span key={i} className={`sakura sakura-${i + 1}`} />
        ))}
      </div>

      <div className="container h-100 position-relative">
        <div className="row h-100 align-items-center">
          <div className="col-12 text-center text-light">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.4, ease: 'easeOut' }}
            >
              <p className="hero-subtitle mb-2">2025 麻生学園祭</p>
              <h1 className="hero-title display-3 fw-bold mb-3">ネパール Mo:Mo ストール</h1>
              <p className="hero-lead mb-4">
                もっちり皮とジューシーな餡。ネパールのソウルフードを、
                <br className="d-none d-md-block" />
                日本のおもてなしと一緒にお届けします。
              </p>
              <a href="#momo" className="btn btn-primary btn-lg hero-cta">
                Mo:Mo をもっと知る
              </a>
            </motion.div>
          </div>
        </div>
      </div>

      <div className="hero-scroll-indicator text-center text-light">
        <span className="small">スクロールして体験</span>
        <div className="mouse mt-2">
          <div className="wheel" />
        </div>
      </div>
    </section>
  );
}


