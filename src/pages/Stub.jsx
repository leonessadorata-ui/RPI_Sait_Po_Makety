import './Stub.css';

export default function Stub({ title, text }) {
  return (
    <div className="stub-container">
      <div className="stub-card">
        <span className="stub-subtitle">РАЗДЕЛ В РАЗРАБОТКЕ</span>
        <h2 className="stub-title">{title}</h2>
        <p className="stub-text">{text}</p>
        <button className="btn-primary">Скоро здесь будет контент</button>
      </div>
    </div>
  );
}