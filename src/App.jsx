import React, { useEffect } from 'react';
import AOS from 'aos';
import Hero from './components/Hero.jsx';

export default function App() {
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      offset: 80
    });
  }, []);

  return (
    <div className="app-root">
      <Hero />

      <main>
        <section id="momo" className="section placeholder-section bg-light">
          <div className="container py-5 text-center">
            <h2 className="mb-3">Mo:Mo 情報セクション</h2>
            <p className="text-muted">
              ここに「歴史・材料・作り方」のタブ切り替えセクションが入ります。（後で実装）
            </p>
          </div>
        </section>

        <section id="gallery" className="section placeholder-section">
          <div className="container py-5 text-center">
            <h2 className="mb-3">Mo:Mo ギャラリー</h2>
            <p className="text-muted">ここに写真カルーセルが入ります。（後で実装）</p>
          </div>
        </section>

        <section id="message" className="section placeholder-section bg-light">
          <div className="container py-5 text-center">
            <h2 className="mb-3">メッセージ</h2>
            <p className="text-muted">
              「ようこそ！ネパールの味と日本のおもてなしでお待ちしています！」等の暖かいメッセージを表示します。
            </p>
          </div>
        </section>

        <section id="game" className="section placeholder-section">
          <div className="container py-5 text-center">
            <h2 className="mb-3">スピン・ザ・ホイールゲーム</h2>
            <p className="text-muted">ここにルーレットゲームが入ります。（後で実装）</p>
          </div>
        </section>

        <footer id="info" className="section footer-section bg-dark text-light">
          <div className="container py-4 text-center">
            <h5 className="mb-2">アクセス・詳細情報</h5>
            <p className="mb-1 small">
              会場：麻生専門学校グループ 学園祭会場（Mo:Mo ストール）
            </p>
            <p className="mb-0 small">※QRコードはこちらに表示予定です。</p>
          </div>
        </footer>
      </main>
    </div>
  );
}


