import React, { useState, useEffect } from 'react';
import InfoBlock from '../InfoBlock/InfoBlock.jsx';
import Input from '../Input/Input.jsx';
import styles from "./AuthPage.module.css";
import Header from '../Header/Header.jsx';
import Cookies from 'js-cookie';
import Modal from '../Modal/Modal.jsx';

const translations = {
  en: {
    auth: 'Authorization',
    register: 'Registration',
    login: 'Login',
    password: 'Password',
    loginRequired: 'Login is required',
    passwordRequired: 'Password is required',
    incorrectCredentials: 'Incorrect login or password',
    userExists: 'User with this login already exists',
    error: 'Error',
    signIn: 'Sign In',
    signUp: 'Sign Up',
    registration: 'Registration',
    alreadyHaveAccount: 'Already have an account',
    or: 'OR',
    loginWithTelegram: 'Login with Telegram'
  },
  ru: {
    auth: 'Авторизация',
    register: 'Регистрация',
    login: 'Логин',
    password: 'Пароль',
    loginRequired: 'Не введен логин',
    passwordRequired: 'Не введен пароль',
    incorrectCredentials: 'Неверный логин или пароль',
    userExists: 'Пользователь с таким логином уже существует',
    error: 'Ошибка',
    signIn: 'Войти',
    signUp: 'Зарегистрироваться',
    registration: 'Регистрация',
    alreadyHaveAccount: 'Есть аккаунт',
    or: 'ИЛИ',
    loginWithTelegram: 'Войти через Telegram'
  },
};

export default function AuthPage({ setTab, handleLoginSuccess, lang = 'ru' }) {
  const [type, setType] = useState('Авторизация');
  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState(false);
  const [passwordError, setPasswordError] = useState(false);
  const [loginErrorMessage, setLoginErrorMessage] = useState('Не указано');
  const [passwordErrorMessage, setPasswordErrorMessage] = useState('Не указано');
  const [apiError, setApiError] = useState('Не указано');
  const [telegramError, setTelegramError] = useState(null);
  const [isModalOpen2, setIsModalOpen2] = useState(false);
  const [errorModal, setErrorModal] = useState(null);
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const t = translations[lang] || translations.ru;

  useEffect(() => {
    const initTelegramWidget = () => {
      const script = document.createElement('script');
      script.src = "https://telegram.org/js/telegram-widget.js?22";
      script.async = true;
      script.setAttribute('data-telegram-login', 'carbon_backend_bot');
      script.setAttribute('data-size', 'large');
      script.setAttribute('data-radius', '20');
      script.setAttribute('data-onauth', 'onTelegramAuth(user)');
      script.setAttribute('data-request-access', 'write');

      window.onTelegramAuth = async (userData) => {
        try {
          const params = new URLSearchParams();
          Object.entries(userData).forEach(([key, value]) => {
            if (value !== undefined && value !== null) {
              params.append(key, value);
            }
          });

          const response = await fetch(`/rest/v1/auth/telegram/handler?${params.toString()}`, {
            method: 'GET',
            headers: {
              'Accept': 'application/json'
            }
          });

          if (!response.ok) {
            throw new Error('Ошибка авторизации через Telegram');
          }

          const data = await response.json();
          saveTokens(data);
          handleLoginSuccess(data.access);
          setTab("main");
        } catch (error) {
          setTelegramError(error.message);
          console.error('Ошибка авторизации Telegram:', error);
        }
      };

      const container = document.getElementById('telegram-login-container');
      if (container) {
        container.innerHTML = '';
        container.appendChild(script);
      }
    };

    initTelegramWidget();

    return () => {
      window.onTelegramAuth = null;
    };
  }, [handleLoginSuccess, setTab]);

  const validateForm = () => {
    let isValid = true;

    if (!login) {
      setLoginError(true);
      setLoginErrorMessage(t.loginRequired);
      isValid = false;
    } else {
      setLoginError(false);
      setLoginErrorMessage('Не указано');
    }

    if (!password) {
      setPasswordError(true);
      setPasswordErrorMessage(t.passwordRequired);
      isValid = false;
    } else {
      setPasswordError(false);
      setPasswordErrorMessage('Не указано');
    }

    return isValid;
  };

  // Функция для выполнения входа после регистрации
  const handleLoginAfterRegister = async () => {
    try {
      const response = await fetch('/rest/v1/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          username: login,
          password: password,
        }),
      });

      if (!response.ok) {
        throw new Error('Ошибка автоматического входа после регистрации');
      }

      const data = await response.json();
      saveTokens(data);
      handleLoginSuccess(data.access);
      setTab("main");
    } catch (error) {
      console.error('Ошибка автоматического входа:', error);
      // Если автоматический вход не удался, показываем сообщение об успешной регистрации
      setApiError('Регистрация успешна! Пожалуйста, войдите вручную.');
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setApiError('Не указано');

    if (validateForm()) {
      try {
        // Если это регистрация
        if (type !== 'Авторизация') {
          // Сначала выполняем регистрацию
          const registerResponse = await fetch('/rest/v1/auth/register', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              username: login,
              password: password,
            }),
          });

          if (!registerResponse.ok) {
            if (registerResponse.status === 409) {
              setApiError(t.userExists);
            } else {
              setApiError(`${t.error}: ${registerResponse.status} - ${registerResponse.statusText}`);
            }
            return;
          }

          // После успешной регистрации автоматически выполняем вход
          await handleLoginAfterRegister();

        } else {
          // Если это обычный вход
          const response = await fetch('/rest/v1/auth/login', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              username: login,
              password: password,
            }),
          });

          if (!response.ok) {
            if (response.status === 404 || response.status === 400) {
              setApiError(t.incorrectCredentials);
            } else {
              setApiError(`${t.error}: ${response.status} - ${response.statusText}`);
            }
            return;
          }

          const data = await response.json();
          saveTokens(data);
          handleLoginSuccess(data.access);
          setTab("main");
        }

      } catch (error) {
        setApiError(`${t.error}: ${error.message}`);
        console.error('Ошибка при запросе:', error);
      }
    }
  };

  const saveTokens = (tokens) => {
    // Устанавливаем refresh token на 30 дней
    Cookies.set('refresh_token', tokens.refresh, {
      expires: 30,
      secure: true,
      sameSite: 'None'
    });

    // Устанавливаем access token на 15 минут
    const accessTokenExpiry = new Date(new Date().getTime() + 15 * 60 * 1000);
    Cookies.set('access_token', tokens.access, {
      expires: accessTokenExpiry,
      secure: true,
      sameSite: 'None'
    });
  };

  const handleLoginChange = (event) => {
    setLogin(event.target.value);
    setLoginError(false);
    setLoginErrorMessage('Не указано');
    setApiError('Не указано');
  };

  async function handleChangePass() {
    openModal();
  }

  async function handleSendToken() {
    const accessTokenFromCookie = Cookies.get('access_token');
    if (validateInputsModal()) {
      try {
        const response = await fetch('/rest/v1/reset/password', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${accessTokenFromCookie}`,
          },
          body: JSON.stringify({"credentials": inputsModal.find(input => input.id === 'email').value})
        });

        if (response.ok) {
          closeModal();
          openModal2();
        } else {
          setErrorModal(true);
        }
      } catch (error) {
        console.error('Ошибка:', error);
        setErrorModal(true);
        alert(errorModal);
      }
    }
  }

  const handleRegister = (event) => {
    setType(type == 'Авторизация' ? 'Регистрация' : 'Авторизация');
    setApiError('Не указано');
  };

  const handlePasswordChange = (event) => {
    setPassword(event.target.value);
    setPasswordError(false);
    setPasswordErrorMessage('Не указано');
    setApiError('Не указано');
  };

  const currentType = type === 'Авторизация' ? t.auth : t.register;
  const buttonText = type === 'Авторизация' ? t.signIn : t.signUp;
  const registerButtonText = type === 'Авторизация' ? t.registration : t.alreadyHaveAccount;

  const [inputsModal, setInputsModal] = useState([
    { id: 'email', label: 'Почта', value: '', required: true, error: false, errorMessage: 'Не указана почта', text: "почту" }
  ]);

  const [inputsModal2, setInputsModal2] = useState([
    { id: 'token', label: 'Токен', value: '', required: true, error: false, errorMessage: 'Не указан токен' },
    { id: 'new_password2', label: 'Новый пароль', value: '', required: true, error: false, errorMessage: 'Не указан новый пароль' },
    { id: 'new_password22', label: 'Новый пароль (подтверждение)', value: '', required: true, error: false, errorMessage: 'Не новый пароль (подтверждение)' }
  ]);

  const handleInputModalChange = (id, value) => {
    setInputsModal(prevInputs => {
      return prevInputs.map(input => {
        if (input.id === id) {
          const updatedInput = { ...input, value: value };
          if (updatedInput.required && !updatedInput.value.trim()) {
            updatedInput.error = true;
            updatedInput.errorMessage = input.errorMessage;
          } else {
            updatedInput.error = false;
            updatedInput.errorMessage = input.errorMessage;
          }
          return updatedInput;
        }
        return input;
      });
    });
  };

  const handleInputModal2Change = (id, value) => {
    setInputsModal2(prevInputs => {
      return prevInputs.map(input => {
        if (input.id === id) {
          const updatedInput = { ...input, value: value };
          if (updatedInput.required && !updatedInput.value.trim()) {
            updatedInput.error = true;
            updatedInput.errorMessage = input.errorMessage;
          } else {
            updatedInput.error = false;
            updatedInput.errorMessage = input.errorMessage;
          }
          return updatedInput;
        }
        return input;
      });
    });
  };

  const validateInputsModal = () => {
    let isValid = true;
    const updatedInputs = inputsModal.map(input => {
      if (input.required && !input.value.trim()) {
        isValid = false;
        return { ...input, error: true, errorMessage: input.errorMessage };
      } else {
        return { ...input, error: false, errorMessage: input.errorMessage };
      }
    });

    setInputsModal(updatedInputs);
    return isValid;
  };

  const validateInputsModal2 = () => {
    let isValid = true;
    const updatedInputs = inputsModal2.map(input => {
      if (input.id == "new_password2" && inputsModal2.find(input => input.id === 'new_password2').value != "" && inputsModal2.find(input => input.id === 'new_password22').value != "" && inputsModal2.find(input => input.id === 'new_password2').value != inputsModal2.find(input => input.id === 'new_password22').value) {
        isValid = false;
        return { ...input, error: true, errorMessage: "Пароли не совпадают" };
      }
      if (input.id == "new_password22" && inputsModal2.find(input => input.id === 'new_password2').value != "" && inputsModal2.find(input => input.id === 'new_password22').value != "" && inputsModal2.find(input => input.id === 'new_password2').value != inputsModal2.find(input => input.id === 'new_password22').value) {
        isValid = false;
        return { ...input, error: true, errorMessage: "Пароли не совпадают" };
      }
      if (input.required && !input.value.trim()) {
        isValid = false;
        return { ...input, error: true, errorMessage: input.errorMessage };
      } else {
        return { ...input, error: false, errorMessage: input.errorMessage };
      }
    });

    setInputsModal2(updatedInputs);
    return isValid;
  };

  const openModal = () => {
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  const openModal2 = () => {
    setIsModalOpen2(true);
  };

  const closeModal2 = () => {
    setIsModalOpen2(false);
  };

  async function handleChangePasswordEmail() {
    if (validateInputsModal2()) {
      const accessTokenFromCookie = Cookies.get('access_token');
      try {
        const response = await fetch('/rest/v1/reset/password/confirm', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${accessTokenFromCookie}`,
          },
          body: JSON.stringify({"password": inputsModal2.find(input => input.id === 'new_password2').value, "token": inputsModal2.find(input => input.id === 'token').value})
        });

        if (response.ok) {
          closeModal2();
        } else {
          setErrorModal(true);
        }
      } catch (error) {
        console.error('Ошибка:', error);
        setErrorModal(true);
        alert(errorModal);
      }
    }
  };

  return (
    <div className={styles.auth_page}>
      <div className={styles.center_block}>
        <InfoBlock className={styles.center_block}>
          <div className={styles.header}>
            <Header>{currentType}</Header>
          </div>
          <Input
            header={t.login}
            value={login}
            onChange={handleLoginChange}
            error={loginError}
            errorMessage={loginErrorMessage}
            lang={lang}
          />
          <Input
            header={t.password}
            type="password"
            value={password}
            onChange={handlePasswordChange}
            error={passwordError}
            errorMessage={passwordErrorMessage}
            lang={lang}
          />
          {apiError && <div className={`${styles.apiError} ${apiError != 'Не указано' ? styles.error_visible : ''}`}>{apiError}</div>}
          {telegramError && <div className={styles.apiError}>{telegramError}</div>}
          <button className={styles.enter} onClick={handleSubmit}>{buttonText}</button>

          <div className={styles.telegram} id="telegram-login-container"></div>

          <button className={styles.register} onClick={handleRegister}>{registerButtonText}</button>
          <button className={styles.register} onClick={handleChangePass}>Зыбыли пароль?</button>
        </InfoBlock>

        <Modal
          isOpen={isModalOpen2}
          onClose={closeModal2}
          title="Смена пароля"
        >
          <div className={styles.contentModal}>
            {inputsModal2.map(input => (
              <Input
                key={input.id}
                header={input.label}
                value={input.value}
                onChange={(event) => handleInputModal2Change(input.id, event.target.value)}
                error={input.error}
                errorMessage={input.errorMessage}
              />
            ))}
          </div>
          <p className={`${styles.error} ${errorModal ? styles.error_visible : ""}`}>
            Неверный токен
          </p>
          <button className={styles.btn_change} onClick={handleChangePasswordEmail}>Сменить</button>
        </Modal>
        <Modal
          isOpen={isModalOpen}
          onClose={closeModal}
          title="Восстановление пароля по почте"
        >
          <div className={styles.contentModal}>
            {inputsModal.map(input => (
              <Input
                key={input.id}
                header={input.label}
                value={input.value}
                onChange={(event) => handleInputModalChange(input.id, event.target.value)}
                error={input.error}
                errorMessage={input.errorMessage}
                text={input.text}
              />
            ))}
          </div>
          <button className={styles.btn_change} onClick={handleSendToken}>Отправить токен</button>
        </Modal>
      </div>
    </div>
  );
}