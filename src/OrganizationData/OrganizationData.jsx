import React, { useState, useEffect } from "react";
import styles from "./OrganizationData.module.css";
import Input from '../Input/Input.jsx';
import Cookies from 'js-cookie';
import Modal from '../Modal/Modal.jsx';
import Header from '../Header/Header.jsx';

export default function OrganizationData({ lang, id, isNew = false, newId, tabCreated, setCreatedId, setDataParent, setList, setIsNew, setSelectedId, organizationType1 }) {
    const [isChanged, setIsChanged] = useState(false);
    const [data, setData] = useState(null);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);
    const [suggestions, setSuggestions] = useState([]);
    const [showSuggestions, setShowSuggestions] = useState(false);
    const [innTimeout, setInnTimeout] = useState(null);
    const [organizationType, setOrganizationType] = useState(organizationType1);


    const [inputs, setInputs] = useState([
        { id: 'inn', label: 'ИНН ⃰ ', value: '', required: true, error: false, errorMessage: 'Не указан ИНН', text: "ИНН" },
        { id: 'name', label: 'Наименование ⃰ ', value: '', required: true, error: false, errorMessage: 'Не указано наименование' },
        { id: 'kpp', label: 'КПП ⃰ ', value: '', required: true, error: false, errorMessage: 'Не указан КПП', text: "КПП" },
        { id: 'phone', label: 'Телефон', value: '', required: false, error: false, errorMessage: 'Не указан телефон' },
        { id: 'ju_country', label: 'Страна', value: 'Россия', required: false, error: false, errorMessage: 'Не указана страна', text: "страну" },
        { id: 'ju_address', label: 'Полный адрес', value: '', required: false, error: false, errorMessage: 'Не указан адрес' },
        { id: 'ju_ind', label: 'Почтовый индекс', value: '', required: false, error: false, errorMessage: 'Не указан индекс' },
        { id: 'reg_country', label: 'Страна', value: 'Россия', required: false, error: false, errorMessage: 'Не указана страна', text: "страну" },
        { id: 'reg_address', label: 'Полный адрес', value: '', required: false, error: false, errorMessage: 'Не указан адрес' },
        { id: 'reg_ind', label: 'Почтовый индекс', value: '', required: false, error: false, errorMessage: 'Не указан индекс' },
    ]);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            try {
                const accessTokenFromCookie = Cookies.get('access_token');

                const response = await fetch('/rest/v1/company/' + id.toString() + '/info', {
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
                else {
                const data = await response.json();
                setData(data);

                console.log(data);
                setOrganizationType(data.company_type.id);

                setInputs([
                    { id: 'inn', label: 'ИНН ⃰ ', value: data.inn, required: true, error: false, errorMessage: 'Не указан ИНН', text: "ИНН" },
                    { id: 'name', label: 'Наименование ⃰ ', value: data.company_name, required: true, error: false, errorMessage: 'Не указано наименование' },
                    { id: 'kpp', label: 'КПП ⃰ ', value: data.kpp, required: true, error: false, errorMessage: 'Не указан КПП', text: "КПП" },
                    { id: 'phone', label: 'Телефон', value: data.phone, required: false, error: false, errorMessage: 'Не указан телефон' },
                    { id: 'ju_country', label: 'Страна', value: 'Россия', required: false, error: false, errorMessage: 'Не указана страна', text: "страну" },
                    { id: 'ju_address', label: 'Полный адрес', value: data.legal_adress, required: false, error: false, errorMessage: 'Не указан адрес' },
                    { id: 'ju_ind', label: 'Почтовый индекс', value: '', required: false, error: false, errorMessage: 'Не указан индекс' },
                    { id: 'reg_country', label: 'Страна', value: 'Россия', required: false, error: false, errorMessage: 'Не указана страна', text: "страну" },
                    { id: 'reg_address', label: 'Полный адрес', value: data.legal_adress, required: false, error: false, errorMessage: 'Не указан адрес' },
                    { id: 'reg_ind', label: 'Почтовый индекс', value: '', required: false, error: false, errorMessage: 'Не указан индекс' },
                ]);
                setError(null);}
            } catch (err) {
                setError(`Ошибка при получении данных: ${err.message}`);
                setData(null);
                setInputs([
                    { id: 'inn', label: 'ИНН ⃰ ', value: '', required: true, error: false, errorMessage: 'Не указан ИНН', text: "ИНН" },
                    { id: 'name', label: 'Наименование ⃰ ', value: '', required: true, error: false, errorMessage: 'Не указано наименование' },
                    { id: 'kpp', label: 'КПП ⃰ ', value: '', required: true, error: false, errorMessage: 'Не указан КПП', text: "КПП" },
                    { id: 'phone', label: 'Телефон', value: '', required: false, error: false, errorMessage: 'Не указан телефон' },
                    { id: 'ju_country', label: 'Страна', value: '', required: false, error: false, errorMessage: 'Не указана страна', text: "страну" },
                    { id: 'ju_address', label: 'Полный адрес', value: '', required: false, error: false, errorMessage: 'Не указан адрес' },
                    { id: 'ju_ind', label: 'Почтовый индекс', value: '', required: false, error: false, errorMessage: 'Не указан индекс' },
                    { id: 'reg_country', label: 'Страна', value: '', required: false, error: false, errorMessage: 'Не указана страна', text: "страну" },
                    { id: 'reg_address', label: 'Полный адрес', value: '', required: false, error: false, errorMessage: 'Не указан адрес' },
                    { id: 'reg_ind', label: 'Почтовый индекс', value: '', required: false, error: false, errorMessage: 'Не указан индекс' },
                ]);
            } finally {
                setLoading(false);
            }
        };
        if ((!isNew || newId != id) && id != null) {
            setLoading(true);
            fetchData();}
        else {
            setLoading(true);
            setInputs([
                    { id: 'inn', label: 'ИНН ⃰ ', value: '', required: true, error: false, errorMessage: 'Не указан ИНН', text: "ИНН" },
                    { id: 'name', label: 'Наименование ⃰ ', value: '', required: true, error: false, errorMessage: 'Не указано наименование' },
                    { id: 'kpp', label: 'КПП ⃰ ', value: '', required: true, error: false, errorMessage: 'Не указан КПП', text: "КПП" },
                    { id: 'phone', label: 'Телефон', value: '', required: false, error: false, errorMessage: 'Не указан телефон' },
                    { id: 'ju_country', label: 'Страна', value: '', required: false, error: false, errorMessage: 'Не указана страна', text: "страну" },
                    { id: 'ju_address', label: 'Полный адрес', value: '', required: false, error: false, errorMessage: 'Не указан адрес' },
                    { id: 'ju_ind', label: 'Почтовый индекс', value: '', required: false, error: false, errorMessage: 'Не указан индекс' },
                    { id: 'reg_country', label: 'Страна', value: '', required: false, error: false, errorMessage: 'Не указана страна', text: "страну" },
                    { id: 'reg_address', label: 'Полный адрес', value: '', required: false, error: false, errorMessage: 'Не указан адрес' },
                    { id: 'reg_ind', label: 'Почтовый индекс', value: '', required: false, error: false, errorMessage: 'Не указан индекс' },
                ]);
            setLoading(false);
        }

    }, [id, isNew]);



    const fetchSuggestions = async (inn) => {
        try {
            const accessTokenFromCookie = Cookies.get('access_token');
            const response = await fetch(`/rest/v1/company/suggestion?inn=${inn}`, {
                method: 'GET',
                headers: {
                    'Authorization': `Bearer ${accessTokenFromCookie}`,
                    'Content-Type': 'application/json'
                },
            });

            if (!response.ok) {
                throw new Error(`Ошибка HTTP: ${response.status}`);
            }

            const data = await response.json();
            setSuggestions(data.companies || []);
            console.log(suggestions);
            setShowSuggestions(true);
        } catch (err) {
            console.error('Ошибка при получении подсказок:', err);
            setSuggestions([]);
            setShowSuggestions(false);
        }
    };

    const handleInnChange = (value) => {
        handleInputChange('inn', value);

        if (innTimeout) {
            clearTimeout(innTimeout);
        }

        if (/^\d{10}$/.test(value) || /^\d{12}$/.test(value)) {
            setInnTimeout(setTimeout(() => {
                fetchSuggestions(value);
            }, 1000));
        } else {
            setSuggestions([]);
            setShowSuggestions(false);
        }
    };

    const handleBack = () => {
        setList(true);
        setIsNew(false);
    }

    const handleSuggestionSelect = (company) => {
        setInputs(prevInputs => prevInputs.map(input => {
            switch(input.id) {
                case 'name':
                    return { ...input, value: company.full_name.split(',')[0].trim() };
                case 'kpp':
                    return { ...input, value: company.kpp };
                case 'ju_address':
                case 'reg_address':
                    return { ...input, value: company.address };
                default:
                    return input;
            }
        }));
        setShowSuggestions(false);
        setIsChanged(true);
    };

    const handleInputChange = (id, value) => {
        setInputs(prevInputs => {
            return prevInputs.map(input => {
                if (input.id === id) {
                    const updatedInput = { ...input, value: value };
                    if (updatedInput.required && !updatedInput.value.trim()) {
                        updatedInput.error = true;
                    } else {
                        updatedInput.error = false;
                    }
                    return updatedInput;
                }
                return input;
            });
        });
        setIsChanged(true);
    };

    const validateInputs = () => {
        let isValid = true;
        const updatedInputs = inputs.map(input => {
            if (input.required && !input.value.trim()) {
                isValid = false;
                return { ...input, error: true };
            } else {
                return { ...input, error: false };
            }
        });

        setInputs(updatedInputs);
        return isValid;
    };

    async function handleCreate() {
        if (validateInputs()) {
            try {
                const accessTokenFromCookie = Cookies.get('access_token');
                const response = await fetch('/rest/v1/company', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${accessTokenFromCookie}`,
                    },
                    body: JSON.stringify({
                        inn: inputs.find(i => i.id === 'inn').value,
                        company_type_id: organizationType,
                        full_name: inputs.find(i => i.id === 'name').value,
                        kpp: inputs.find(i => i.id === 'kpp').value,
                        phone: inputs.find(i => i.id === 'phone').value,
                        address: inputs.find(i => i.id === 'ju_address').value,
                    })
                });

                if (response.ok) {
                    const data = await response.json();
                    console.log(data);
                    setIsNew(false);
                    setSelectedId(data.company_id);
                    setCreatedId(data.company_id);
                    setDataParent({"companies": [1]});
                    // Обработка успешного создания
                    tabCreated();
                } else {
                    throw new Error('Ошибка при создании организации');
                }
            } catch (error) {
                console.error('Ошибка:', error);
                setError('Ошибка при создании организации');
            }
        }
    };

    async function handleSave() {
        if (validateInputs()) {
            try {
                const accessTokenFromCookie = Cookies.get('access_token');
                const response = await fetch('/rest/v1/company/update', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${accessTokenFromCookie}`,
                    },
                    body: JSON.stringify({
                        company_id: id,
                        inn: inputs.find(i => i.id === 'inn').value,
                        company_name: inputs.find(i => i.id === 'name').value,
                        kpp: inputs.find(i => i.id === 'kpp').value,
                        phone: inputs.find(i => i.id === 'phone').value,
                        legal_adress: inputs.find(i => i.id === 'ju_address').value,
                    })
                });

                if (response.ok) {
                    setIsChanged(false);
                    // Дополнительная обработка успешного сохранения
                } else {
                    throw new Error('Ошибка при сохранении данных');
                }
            } catch (error) {
                console.error('Ошибка:', error);
                setError('Ошибка при сохранении данных');
            }
        }
    };

    const handleCancel = () => {
        if (data) {
            setInputs([
                { id: 'inn', label: 'ИНН ⃰ ', value: data.inn, required: true, error: false, errorMessage: 'Не указан ИНН', text: "ИНН" },
                { id: 'name', label: 'Наименование ⃰ ', value: data.company_name, required: true, error: false, errorMessage: 'Не указано наименование' },
                { id: 'kpp', label: 'КПП ⃰ ', value: data.kpp, required: true, error: false, errorMessage: 'Не указан КПП', text: "КПП" },
                { id: 'phone', label: 'Телефон', value: data.phone, required: false, error: false, errorMessage: 'Не указан телефон' },
                { id: 'ju_country', label: 'Страна', value: 'Россия', required: false, error: false, errorMessage: 'Не указана страна', text: "страну" },
                { id: 'ju_address', label: 'Полный адрес', value: data.legal_adress, required: false, error: false, errorMessage: 'Не указан адрес' },
                { id: 'ju_ind', label: 'Почтовый индекс', value: '', required: false, error: false, errorMessage: 'Не указан индекс' },
                { id: 'reg_country', label: 'Страна', value: 'Россия', required: false, error: false, errorMessage: 'Не указана страна', text: "страну" },
                { id: 'reg_address', label: 'Полный адрес', value: data.legal_adress, required: false, error: false, errorMessage: 'Не указан адрес' },
                { id: 'reg_ind', label: 'Почтовый индекс', value: '', required: false, error: false, errorMessage: 'Не указан индекс' },
            ]);
        }
        setIsChanged(false);
    };

    useEffect(() => {
        return () => {
            if (innTimeout) {
                clearTimeout(innTimeout);
            }
        };
    }, [innTimeout]);

    let content;

    if (loading && !isNew) {
        content = <div>Загрузка данных...</div>;
    } else if (error && !isNew) {
        content = <div>Ошибка: {error}</div>;
    } else if (!data && !isNew) {
        content = <div>Данные не найдены.</div>;
    } else {
        content = (
            <div className={styles.content}>
                <div className={styles.data}>
                    <p className={styles.text_info}>Сведения</p>
                    <div className={styles.inn_input_container}>
  <Input
    key="inn"
    header="ИНН ⃰ "
    value={inputs.find(i => i.id === 'inn').value}
    onChange={(e) => handleInnChange(e.target.value)}
    error={inputs.find(i => i.id === 'inn').error}
    errorMessage={inputs.find(i => i.id === 'inn').errorMessage}
    text={"ИНН"}
  />

  {showSuggestions && suggestions.length > 0 && (
    <div className={styles.suggestions_list}>
      {suggestions.map((company, index) => (
        <div
          key={index}
          className={styles.suggestion_item}
          onClick={() => handleSuggestionSelect(company)}
        >
          <div className={styles.suggestion_name}>
            {company.full_name.split(',')[0]}
          </div>
          <div className={styles.suggestion_details}>
            ИНН: {company.inn} • КПП: {company.kpp} • Адрес: {company.address}
          </div>
        </div>
      ))}
    </div>
  )}
</div>
                    <Input
                        key="name"
                        header="Наименование ⃰ "
                        value={inputs.find(i => i.id === 'name').value}
                        onChange={(e) => handleInputChange('name', e.target.value)}
                        error={inputs.find(i => i.id === 'name').error}
                        errorMessage={inputs.find(i => i.id === 'name').errorMessage}
                        text={"наименование"}
                    />
                    {organizationType == 0 && (
                    <Input
                        key="kpp"
                        header="КПП ⃰ "
                        value={inputs.find(i => i.id === 'kpp').value}
                        onChange={(e) => handleInputChange('kpp', e.target.value)}
                        error={inputs.find(i => i.id === 'kpp').error}
                        errorMessage={inputs.find(i => i.id === 'kpp').errorMessage}
                        text={"КПП"}
                    />)}
                    <Input
                        key="phone"
                        header="Телефон"
                        value={inputs.find(i => i.id === 'phone').value}
                        onChange={(e) => handleInputChange('phone', e.target.value)}
                        error={inputs.find(i => i.id === 'phone').error}
                        errorMessage={inputs.find(i => i.id === 'phone').errorMessage}
                    />
                </div>
                <div className={styles.common_address_data}>
                    <div className={styles.address_data_left}>
                        <p className={styles.text_info}>Юридический адрес</p>
                        <Input
                            key="ju_country"
                            header="Страна"
                            value={inputs.find(i => i.id === 'ju_country').value}
                            onChange={(e) => handleInputChange('ju_country', e.target.value)}
                            error={inputs.find(i => i.id === 'ju_country').error}
                            errorMessage={inputs.find(i => i.id === 'ju_country').errorMessage}
                            text={"страну"}
                        />
                        <Input
                            key="ju_address"
                            header="Полный адрес"
                            value={inputs.find(i => i.id === 'ju_address').value}
                            onChange={(e) => handleInputChange('ju_address', e.target.value)}
                            error={inputs.find(i => i.id === 'ju_address').error}
                            errorMessage={inputs.find(i => i.id === 'ju_address').errorMessage}
                        />
                        <Input
                            key="ju_ind"
                            header="Почтовый индекс"
                            value={inputs.find(i => i.id === 'ju_ind').value}
                            onChange={(e) => handleInputChange('ju_ind', e.target.value)}
                            error={inputs.find(i => i.id === 'ju_ind').error}
                            errorMessage={inputs.find(i => i.id === 'ju_ind').errorMessage}
                        />
                    </div>
                    <div className={styles.address_data_right}>
                        <p className={styles.text_info}>Фактический адрес</p>
                        <Input
                            key="reg_country"
                            header="Страна"
                            value={inputs.find(i => i.id === 'reg_country').value}
                            onChange={(e) => handleInputChange('reg_country', e.target.value)}
                            error={inputs.find(i => i.id === 'reg_country').error}
                            errorMessage={inputs.find(i => i.id === 'reg_country').errorMessage}
                            text={"страну"}
                        />
                        <Input
                            key="reg_address"
                            header="Полный адрес"
                            value={inputs.find(i => i.id === 'reg_address').value}
                            onChange={(e) => handleInputChange('reg_address', e.target.value)}
                            error={inputs.find(i => i.id === 'reg_address').error}
                            errorMessage={inputs.find(i => i.id === 'reg_address').errorMessage}
                        />
                        <Input
                            key="reg_ind"
                            header="Почтовый индекс"
                            value={inputs.find(i => i.id === 'reg_ind').value}
                            onChange={(e) => handleInputChange('reg_ind', e.target.value)}
                            error={inputs.find(i => i.id === 'reg_ind').error}
                            errorMessage={inputs.find(i => i.id === 'reg_ind').errorMessage}
                        />
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className={styles.main_block}>
            {!isNew && (organizationType == 0 ? <Header>Данные организации</Header> : <Header>Данные ИП</Header>)}
            {isNew && (organizationType == 0 ? <Header>Создание организации</Header> : <Header>Создание ИП</Header>)}
            {content}

            <div className={styles.buttons}>
                {isChanged && !isNew && (
                    <>
                        <button className={styles.btn_save} onClick={handleSave}>Сохранить</button>
                        <button className={styles.btn_cancel} onClick={handleCancel}>Отмена</button>
                    </>
                )}
                {isNew && <div><button className={styles.btn_back} onClick={handleBack}>Назад</button><button className={styles.btn_change} onClick={handleCreate}>Создать</button></div>}
                {!isNew && (<button className={styles.btn_back} onClick={handleBack}>Назад</button>)}
            </div>
            {error && <div className={styles.error}>{error}</div>}
        </div>
    );
}