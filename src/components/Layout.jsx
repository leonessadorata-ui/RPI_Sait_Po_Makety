import { Link, Outlet, useLocation } from 'react-router-dom';
import './Layout.css';

export default function Layout() {
  const location = useLocation();

  return (
    <div className="app-wrapper">
      <header className="navbar-container container">
        <nav className="navbar">
          <Link to="/" className="logo">STACK</Link>
          <ul className="nav-links">
            <li><Link to="/" className={location.pathname === '/' ? 'active' : ''}>Главная</Link></li>
            <li><Link to="/features" className={location.pathname === '/features' ? 'active' : ''}>Возможности</Link></li>
            <li><Link to="/integrations" className={location.pathname === '/integrations' ? 'active' : ''}>Интеграции</Link></li>
            <li><Link to="/pricing" className={location.pathname === '/pricing' ? 'active' : ''}>Тарифы</Link></li>
            <li><Link to="/docs" className={location.pathname === '/docs' ? 'active' : ''}>Документы</Link></li>
            <li><Link to="/login">Войти</Link></li>
          </ul>
          <button className="btn-contact">Связаться</button>
        </nav>
      </header>
      <main className="container">
        <Outlet />
      </main>
    </div>
  );
}