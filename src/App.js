// src/App.js
import React, { useState, useEffect, useCallback } from "react";
import { BrowserRouter, Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import './App.css';
import PersonalAccountPage from './PersonalAccountPage/PersonalAccountPage.jsx';
import AuthPage from './AuthPage/AuthPage.jsx';
import TopPanel from './TopPanel/TopPanel.jsx';
import BottomPanel from './BottomPanel/BottomPanel.jsx';
import Cookies from 'js-cookie';

function AppContent() {
  const [lang, setLang] = useState("ru");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [accessToken, setAccessToken] = useState(null);
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = useCallback(() => {
    Cookies.remove('access_token');
    Cookies.remove('refresh_token');
    setAccessToken(null);
    setIsLoggedIn(false);
    navigate('/');
  }, [navigate]);

  const refreshAccessToken = useCallback(async () => {
    try {
      const refreshToken = Cookies.get('refresh_token');
      if (!refreshToken) {
        handleLogout();
        return null;
      }

      const response = await fetch('/rest/v1/token/refresh', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ refresh_token: refreshToken }),
      });

      if (!response.ok) throw new Error('Failed to refresh token');

      const data = await response.json();
      Cookies.set('access_token', data.access_token, { expires: 7, secure: true, sameSite: 'None' });
      Cookies.set('refresh_token', data.refresh_token, { expires: 15, secure: true, sameSite: 'None' });
      setAccessToken(data.access_token);
      setIsLoggedIn(true);
      return data.access_token;
    } catch (error) {
      console.error('Token refresh failed:', error);
      handleLogout();
      return null;
    }
  }, [handleLogout]);

  // Определяем текущую вкладку на основе URL
  const getCurrentTab = () => {
    const path = location.pathname;
    if (path.startsWith('/auth')) return 'auth';
    return 'main';
  };

  const [tab, setTab] = useState(getCurrentTab());

  // Синхронизация tab с URL
  useEffect(() => {
    setTab(getCurrentTab());
  }, [location.pathname]);

  // Обработчик изменения вкладки
  const handleTabChange = (newTab) => {
    setTab(newTab);
    switch (newTab) {
      case 'auth':
        navigate('/auth');
        break;
      default:
        navigate('/');
        break;
    }
  };

  const topPanelDataRu = [
    { id: "main", text: "Личный кабинет" }
  ];

  const topPanelDataEn = [
    { id: "main", text: "Personal Account" }
  ];

  const topPanelData = lang === "en" ? topPanelDataEn : topPanelDataRu;

  return (
    <>
      <TopPanel
        data={topPanelData}
        onChange={handleTabChange}
        tab={tab}
        isLoggedIn={isLoggedIn}
        handleLogout={handleLogout}
        lang={lang}
        setLang={setLang}
      />

      <Routes>
        {/* Основной маршрут - Личный кабинет с вложенными путями */}
        <Route path="/*" element={
          <PersonalAccountPage
            setTab={handleTabChange}
            handleLoginSuccess={(token) => {
              setAccessToken(token);
              setIsLoggedIn(true);
            }}
            lang={lang}
          />
        } />

        {/* Маршрут авторизации */}
        <Route path="/auth" element={
          <AuthPage
            setTab={handleTabChange}
            handleLoginSuccess={(token) => {
              setAccessToken(token);
              setIsLoggedIn(true);
            }}
            lang={lang}
          />
        } />

        <Route path="/*" element={
    <PersonalAccountPage
      setTab={handleTabChange}
      handleLoginSuccess={(token) => {
        setAccessToken(token);
        setIsLoggedIn(true);
      }}
      lang={lang}
    />
  } />

  {/* Маршрут авторизации */}
  <Route path="/auth" element={
    <AuthPage
      setTab={handleTabChange}
      handleLoginSuccess={(token) => {
        setAccessToken(token);
        setIsLoggedIn(true);
      }}
      lang={lang}
    />
  } />

  <Route path="/*" element={
    <PersonalAccountPage
      setTab={handleTabChange}
      handleLoginSuccess={(token) => {
        setAccessToken(token);
        setIsLoggedIn(true);
      }}
      lang={lang}
    />
  } />

      </Routes>

      <BottomPanel />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}