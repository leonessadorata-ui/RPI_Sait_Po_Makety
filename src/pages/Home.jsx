import './Home.css';

export default function Home() {
  return (
    <div className="home-page">
      <section className="hero">
        <div className="hero-text">
          <span className="subtitle">ЦИФРОВАЯ СРЕДА</span>
          <h1>Создаём пространство<br/>для ваших идей</h1>
          <p className="description">
            Мы соединяем функциональность, выразительный<br/>
            визуальный язык и внимание к деталям.
          </p>
          <button className="btn-primary">Открыть каталог</button>
        </div>

        <div className="hero-visual">
          <div className="visual-card">
            <div className="circles-box">
              <div className="circle green"></div>
              <div className="circle black"></div>
            </div>
            <div className="visual-label">
              ФОРМА • ЦВЕТ • СМЫСЛ
            </div>
          </div>
        </div>
      </section>

      {/* СЕКЦИЯ С КАРТОЧКАМИ */}
      <section className="features-row">
        <div className="feature-card">
          <div className="feature-header">
            <span className="feature-num">01</span>
            <span className="feature-title">Идея</span>
          </div>
          <p className="feature-desc">Генерируем концепции и находим уникальный визуальный код для вашего проекта.</p>
        </div>

        <div className="feature-card">
          <div className="feature-header">
            <span className="feature-num">02</span>
            <span className="feature-title">Подход</span>
          </div>
          <p className="feature-desc">Используем современные инструменты и внимание к деталям на каждом этапе.</p>
        </div>

        <div className="feature-card">
          <div className="feature-header">
            <span className="feature-num">03</span>
            <span className="feature-title">Результат</span>
          </div>
          <p className="feature-desc">Мы нацелены на продукт, который приносит не только пользу, но и визуальное удовольствие.</p>
        </div>
      </section>

    </div>
  );
}