import React, { useState, useEffect } from 'react';
import styles from "./Equipment.module.css";
import InfoBlock from '../InfoBlock/InfoBlock.jsx';
import Input from '../Input/Input.jsx';
import Header from '../Header/Header.jsx';
import Button from '../Button/Button.jsx';
import List from '../List/List.jsx';
import Cookies from 'js-cookie';
import ModuleCreation from '../ModuleCreation/ModuleCreation.jsx';
import NewModule from '../NewModule/NewModule.jsx';
import { api } from '../api';

const Equipment = ({ lang = 'ru', setTab }) => {

    const [page, setPage] = useState("list");

    const [batteryId, setBatteryId] = useState('');
    const [batteryIdError, setBatteryIdError] = useState(false);
    const [batteryIdErrorMessage, setBatteryIdErrorMessage] = useState('Не указано');
    const [selectedItem, setSelectedItem] = useState(null);

    const columns = [
        { key: 'id', title: 'ID модуля' },
        { key: 'spot_number', title: 'Имя точки измерения' },
        { key: 'spot_id', title: 'ID точки измерения' },
        { key: 'status', title: 'Статус' },
    ];

    function backToList() {
        setPage("list");
        localStorage.setItem('currentPage', "list");
    }

    const createModule = () => {
        setPage("creation");
        setSelectedItem(null);
    };

    const handleBatteryIdChange = (event) => {
        setBatteryId(event.target.value);
        setBatteryIdError(false);
        setBatteryIdErrorMessage('Не указано');
    };

    const [cameraId, setCameraId] = useState('');
    const [cameraIdError, setCameraIdError] = useState(false);
    const [cameraIdErrorMessage, setCameraIdErrorMessage] = useState('Не указано');

    const handleCameraIdChange = (event) => {
        setCameraId(event.target.value);
        setCameraIdError(false);
        setCameraIdErrorMessage('Не указано');
    };

    const handleRowClick = (item) => {
        localStorage.setItem('currentItem', item);
        console.log(localStorage.getItem('currentItem'))
        setPage("module");
        localStorage.setItem('currentPage', "module");
        setSelectedItem(item); // Сохраняем данные выбранной строки в состоянии
    };

    const handleCreate = async (event) => {
        event.preventDefault(); // Предотвращаем перезагрузку страницы при отправке формы

        // Валидация (пример, можно доработать)
        let isValid = true;

        if (!batteryId) {
            setBatteryIdError(true);
            setBatteryIdErrorMessage('Обязательное поле');
            isValid = false;
        }
        if (!cameraId) {
            setCameraIdError(true);
            setCameraIdErrorMessage('Обязательное поле');
            isValid = false;
        }

        if (!isValid) {
            return; // Прекращаем выполнение, если есть ошибки
        }

        try {
            // Преобразуем значения в числа
            const batteryIdNum = parseInt(batteryId, 10) || 0;
            const cameraIdNum = parseInt(cameraId, 10) || 0;

            const domain = 'carbon.kvantmaster.ru'; // Домен для куки

            // Выполняем запрос
            const response = await fetch('/rest/v1/module', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    battery_id: batteryIdNum,
                    camera_id: cameraIdNum,
                    sensor_id: [1]
                })
            });

            // Обрабатываем успешный ответ
            console.log('Module created:', response);
            // Здесь можно сбросить значения полей, показать сообщение об успехе и т.д.
            setBatteryId('');
            setCameraId('');
        } catch (error) {
            // Обрабатываем ошибку
            console.error('Error creating module:', error);
            // Здесь можно показать сообщение об ошибке пользователю
        }
    };

    return (
        <div className={styles.equipment}>
            {page === "list" &&
                <div>
                    <div className={styles.buttons_block}>
                        {//<Button onClick={createModule} content={"Создать"} type={"blue"} />
                        }

                    </div>
            <List
                    fetchData={api.modules.getAll}
                    onRowClick={handleRowClick}
                    columns={columns}
                    emptyMessage="Модули не найдены"
                />
                </div>
            }

            {page === "module" &&
            <ModuleCreation backToList={backToList} setTab={setTab} item={selectedItem} lang={lang} setPage={setPage}/>
        }

            {page === "creation" &&
            <NewModule backToList={backToList} setTab={setTab}  lang={lang} setPage={setPage}/>
        }

        </div>

    );
};

export default Equipment;