import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Stub from './pages/Stub';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          {/* Главная страница */}
          <Route index element={<Home />} />


          <Route
            path="features"
            element={
              <Stub
                title="Возможности"
                text="Здесь мы расскажем о функциональности платформы, инструментах для командной работы и интеграциях с вашими любимыми сервисами. Мы готовим подробные гайды и интерактивные демо."
              />
            }
          />
          <Route
            path="integrations"
            element={
              <Stub
                title="Интеграции"
                text="В этом разделе появится каталог интеграций. Вы сможете подключить CRM, таск-трекеры, аналитические сервисы и мессенджеры для бесшовной работы."
              />
            }
          />
          <Route
            path="pricing"
            element={
              <Stub
                title="Тарифы"
                text="Мы формируем гибкую систему тарифов для команд любого размера. Здесь будут представлены планы «Старт», «Бизнес» и «Корпорация», а также калькулятор стоимости."
              />
            }
          />
          <Route
            path="docs"
            element={
              <Stub
                title="Документы"
                text="База знаний, техническая документация, публичная оферта и политика конфиденциальности. Все документы будут доступны для скачивания в формате PDF."
              />
            }
          />
          <Route
            path="login"
            element={
              <Stub
                title="Вход в систему"
                text="Скоро здесь появится форма авторизации для доступа к вашему рабочему пространству, восстановления пароля и регистрации новых пользователей."
              />
            }
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;