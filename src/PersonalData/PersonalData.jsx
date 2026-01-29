import React, { useState, useEffect } from "react";
import styles from "./PersonalData.module.css";
import InfoBlock from '../InfoBlock/InfoBlock.jsx';
import ContentBlock from '../ContentBlock/ContentBlock.jsx';
import Header from '../Header/Header.jsx';
import Input from '../Input/Input.jsx';
import Modal from '../Modal/Modal.jsx';
import ActionsMenu from '../ActionsMenu/ActionsMenu.jsx';
import Cookies from 'js-cookie';

export default function PersonalData({ lang }) {

    const [isChanged, setIsChanged] = useState(false);
    const [data, setData] = useState(null);
    const [error, setError] = useState(null);
    const [errorModal, setErrorModal] = useState(null);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isModalOpen1, setIsModalOpen1] = useState(false);
    const [isModalOpen2, setIsModalOpen2] = useState(false);
    const [inputs, setInputs] = useState([
                    { id: 'login', label: 'Логин', value: '', required: true, error: false, errorMessage: 'Не указан логин', text: "логин" },
                    { id: 'surname', label: 'Фамилия', value: '', required: true, error: false, errorMessage: 'Не указана фамилия', text: "фимилию" },
                    { id: 'name', label: 'Имя', value: '', required: true, error: false, errorMessage: 'Не указано имя', text: "имя" },
                    { id: 'patronymic', label: 'Отчество', value: '', required: false, error: false, errorMessage: 'Не указано отчество', text: "отчество" },
                    { id: 'phone', label: 'Телефон', value: '', required: false, error: false, errorMessage: 'Не указан телефон', text: "телефон" },
                    { id: 'email', label: 'Электронная почта', value: '', required: false, error: false, errorMessage: 'Не указана электронная', text: "электронную почту" },
                    { id: 'telagram', label: 'Telegram', value: '', required: false, error: false, errorMessage: 'Не указан telegram' },
                ]);

    const [inputsModal, setInputsModal] = useState([
                    { id: 'password', label: 'Пароль', value: '', required: true, error: false, errorMessage: 'Не указан пароль' },
                    { id: 'new_password', label: 'Новый пароль', value: '', required: true, error: false, errorMessage: 'Не указан новый пароль' },
                    { id: 'new_password2', label: 'Новый пароль (подтверждение)', value: '', required: true, error: false, errorMessage: 'Не новый пароль (подтверждение)' }
                ]);

    const [inputsModal1, setInputsModal1] = useState([
                    { id: 'code', label: 'Код подтверждения', value: '', required: true, error: false, errorMessage: 'Не указан код подтвержления' }
                ]);

    const [inputsModal2, setInputsModal2] = useState([
                    { id: 'token', label: 'Токен', value: '', required: true, error: false, errorMessage: 'Не указан токен' },
                    { id: 'new_password2', label: 'Новый пароль', value: '', required: true, error: false, errorMessage: 'Не указан новый пароль' },
                    { id: 'new_password22', label: 'Новый пароль (подтверждение)', value: '', required: true, error: false, errorMessage: 'Не новый пароль (подтверждение)' }
                ]);

    const handleInputChange = (id, value) => {
        setInputs(prevInputs => {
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
        setIsChanged(true);
    };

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

    const handleInputModal1Change = (id, value) => {
        setInputsModal1(prevInputs => {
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

    const validateInputs = () => {
        let isValid = true;
        const updatedInputs = inputs.map(input => {
            if (input.required && !input.value.trim()) {
                isValid = false;
                return { ...input, error: true, errorMessage: input.errorMessage };
            } else {
                return { ...input, error: false, errorMessage: input.errorMessage };
            }
        });

        setInputs(updatedInputs);
        return isValid;
    };

    const validateInputsModal = () => {
        let isValid = true;
        const updatedInputs = inputsModal.map(input => {
            if (input.id == "new_password" && inputsModal.find(input => input.id === 'new_password').value != "" && inputsModal.find(input => input.id === 'new_password2').value != "" && inputsModal.find(input => input.id === 'new_password').value != inputsModal.find(input => input.id === 'new_password2').value) {
                return { ...input, error: true, errorMessage: "Пароли не совпадают" };
                }
            if (input.id == "new_password2" && inputsModal.find(input => input.id === 'new_password').value != "" && inputsModal.find(input => input.id === 'new_password2').value != "" && inputsModal.find(input => input.id === 'new_password').value != inputsModal.find(input => input.id === 'new_password2').value) {
                return { ...input, error: true, errorMessage: "Пароли не совпадают" };
                }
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

    useEffect(() => {
        const fetchData = async () => {
            try {
                const accessTokenFromCookie = Cookies.get('access_token');

                const response = await fetch('/rest/v1/profile/info', {
                    method: 'GET',
                    headers: {
                        'Authorization': `Bearer ${accessTokenFromCookie}`,
                        'Content-Type': 'application/json'
                    },
                });

                if (!response.ok) {
                    console.log(response.status);
                    let errorMessage = `Ошибка HTTP: ${response.status} - ${response.statusText}`;
                    try {
                        const errorData = await response.json();
                        if (errorData.message) {
                            errorMessage += `. Сообщение: ${errorData.message}`;
                        }
                        if (errorData.code) {
                            errorMessage += `. Код ошибки: ${errorData.code}`;
                        }
                    } catch (jsonError) {
                        console.error("Не удалось распарсить JSON ошибки:", jsonError);
                    }
                    throw new Error(errorMessage);
                }

                const data = await response.json();
                setData(data);

                console.log(data);
                setInputs([
                    { id: 'login', label: 'Логин', value: data.username, required: true, error: false, errorMessage: 'Не указан логин' },
                    { id: 'surname', label: 'Фамилия', value: data.surname, required: true, error: false, errorMessage: 'Не указана фамилия' },
                    { id: 'name', label: 'Имя', value: data.name, required: true, error: false, errorMessage: 'Не указано имя' },
                    { id: 'patronymic', label: 'Отчество', value: data.patronymic, required: false, error: false, errorMessage: 'Не указано отчество' },
                    { id: 'phone', label: 'Телефон', value: '', required: false, error: false, errorMessage: 'Не указан телефон' },
                    { id: 'email', label: 'Электронная почта', value: data.email, required: false, error: false, errorMessage: 'Не указана электронная' },
                    { id: 'telagram', label: 'Telegram', value: data.tg_username, required: false, error: false, errorMessage: 'Не указан telegram' },
                ]);
                setError(null);
            } catch (err) {
                setError(`Ошибка при получении данных: ${err.message}`);
                setData(null);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    async function handleSave() {
        if (validateInputs()) {
            const accessTokenFromCookie = Cookies.get('access_token');
            try {
            const response = await fetch('/rest/v1/change/personal', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${accessTokenFromCookie}`,
                },
                body: JSON.stringify({"name": inputs.find(input => input.id === 'name').value, "surname": inputs.find(input => input.id === 'surname').value, "patronymic": inputs.find(input => input.id === 'patronymic').value})
            });

            if (response.ok) {
                setIsChanged(false);
            }
        } catch (error) {
            console.error('Ошибка:', error);
        }

        }
  };

    const handleCancel = (event) => {
        setInputs([
                    { id: 'login', label: 'Логин', value: data.username, required: true, error: false, errorMessage: 'Не указан логин' },
                    { id: 'surname', label: 'Фамилия', value: data.surname, required: true, error: false, errorMessage: 'Не указана фамилия' },
                    { id: 'name', label: 'Имя', value: data.name, required: true, error: false, errorMessage: 'Не указано имя' },
                    { id: 'patronymic', label: 'Отчество', value: data.patronymic, required: false, error: false, errorMessage: 'Не указано отчество' },
                    { id: 'phone', label: 'Телефон', value: '', required: false, error: false, errorMessage: 'Не указан телефон' },
                    { id: 'email', label: 'Электронная почта', value: data.email, required: false, error: false, errorMessage: 'Не указана электронная' },
                    { id: 'telagram', label: 'Telegram', value: data.tg_username, required: false, error: false, errorMessage: 'Не указан telegram' },
                ]);
            setIsChanged(false);
  };

    const handleChangePasswordModal = (event) => {
        openModal();
  };

    async function handleChangePasswordEmailModal() {
        const accessTokenFromCookie = Cookies.get('access_token');
        try {

            const response = await fetch('/rest/v1/reset/password', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${accessTokenFromCookie}`,
                },
                body: JSON.stringify({"credentials": inputs.find(input => input.id === 'email').value})
            });

            if (response.ok) {
                openModal2();
            }
            else {
                setErrorModal(true);
                }
        } catch (error) {
            console.error('Ошибка:', error);
            setErrorModal(true);
            alert(errorModal);
        }

  };

    async function handleChangeEmailModal() {
        const accessTokenFromCookie = Cookies.get('access_token');
        try {
            console.log(inputs.find(input => input.id === 'email').value);
            const response = await fetch('/rest/v1/email/code', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${accessTokenFromCookie}`,
                },
                body: JSON.stringify({"email": inputs.find(input => input.id === 'email').value})
            });

            if (response.ok) {
                openModal1();
            }
            else {

                setErrorModal(true);
                }
        } catch (error) {
            console.error('Ошибка:', error);
            setErrorModal(true);
            alert(errorModal);
        }

  };

    async function handleChangeEmail() {
        const accessTokenFromCookie = Cookies.get('access_token');
        try {
            const response = await fetch('/rest/v1/email/link', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${accessTokenFromCookie}`,
                },
                body: JSON.stringify({"email": inputs.find(input => input.id === 'email').value, "string": inputsModal1.find(input => input.id === 'code').value})

            });

            if (response.ok) {
                closeModal1();
            }
            else {
                setErrorModal(true);
                }
        } catch (error) {
            console.error('Ошибка:', error);
            setErrorModal(true);
            alert(errorModal);}


  };

    async function handleChangePassword() {
        if (validateInputsModal()) {
            const accessTokenFromCookie = Cookies.get('access_token');
            try {
            const response = await fetch('/rest/v1/change/password', {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${accessTokenFromCookie}`,
                },
                body: JSON.stringify({"password": inputsModal.find(input => input.id === 'password').value, "new_password": inputsModal.find(input => input.id === 'new_password').value})
            });

            if (response.ok) {
                closeModal();
            }
            else {
                setErrorModal(true);
                }
        } catch (error) {
            console.error('Ошибка:', error);
            setErrorModal(true);
            alert(errorModal);
        }

        }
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
            }
            else {
                setErrorModal(true);
                }
        } catch (error) {
            console.error('Ошибка:', error);
            setErrorModal(true);
            alert(errorModal);
        }

        }
  };

    const openModal = () => {
        setIsModalOpen(true);
        setInputsModal([
                    { id: 'password', label: 'Пароль', value: '', required: true, error: false, errorMessage: 'Не указан пароль' },
                    { id: 'new_password', label: 'Новый пароль', value: '', required: true, error: false, errorMessage: 'Не указан новый пароль' },
                    { id: 'new_password2', label: 'Новый пароль (подтверждение)', value: '', required: true, error: false, errorMessage: 'Не новый пароль (подтверждение)' }
                ]);
            setErrorModal(false);
    };

    const closeModal = () => {
        setIsModalOpen(false);
    };

    const openModal1 = () => {
        setIsModalOpen1(true);
    };

    const closeModal1 = () => {
        setIsModalOpen1(false);
    };

    const openModal2 = () => {
        setIsModalOpen2(true);
    };

    const closeModal2 = () => {
        setIsModalOpen2(false);
    };

    let content;

    if (loading) {
        content = <div>Загрузка данных...</div>;
    } else if (error) {
        content = <div>Требуется авторизация</div>;
    } else if (!data) { // Возвращаемся к оригинальной проверке
        content = <div>Данные не найдены.</div>;
    } else {



        content = (
            <div className={styles.content}>
                {inputs.map(input => (
                            <Input
                                key={input.id}
                                header={input.label}
                                value={input.value}
                                onChange={(event) => handleInputChange(input.id, event.target.value)}
                                error={input.error}
                                errorMessage={input.errorMessage}
                                text={input.text}
                            />
                        ))}
            </div>
        );
    }

    return (
        <div className={styles.main_block}>
                {content}
                {!error && (
                <div className={styles.btns}><ActionsMenu
    handleChangePasswordModal={handleChangePasswordModal}
    handleChangeEmailModal={handleChangeEmailModal}
    handleChangePasswordEmailModal={handleChangePasswordEmailModal}
  />
                {isChanged && <div><button className={styles.btn_save} onClick={handleSave}>Сохранить</button><button className={styles.btn_cancel} onClick={handleCancel}>Отменить</button></div>}
                </div>)}
                <Modal
                    isOpen={isModalOpen}
                    onClose={closeModal}
                    title="Смена пароля"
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
                            />
                        ))}
                    </div>
                    <p className={`${styles.error} ${errorModal ? styles.error_visible : ""}`}>
                        Неверный пароль
                    </p>
                    <button className={styles.btn_change} onClick={handleChangePassword}>Сменить</button>
                </Modal>
                <Modal
                    isOpen={isModalOpen1}
                    onClose={closeModal1}
                    title="Смена почты"
                >
                <div className={styles.contentModal}>
                        {inputsModal1.map(input => (
                            <Input
                                key={input.id}
                                header={input.label}
                                value={input.value}
                                onChange={(event) => handleInputModal1Change(input.id, event.target.value)}
                                error={input.error}
                                errorMessage={input.errorMessage}
                            />
                        ))}
                    </div>
                    <button className={styles.btn_change} onClick={handleChangeEmail}>Сменить</button>
                </Modal>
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
        </div>

    );
}