import React, { useState, useCallback } from "react";
import styles from "./CenterTopBlockSensors.module.css";
import InfoBlock from '../InfoBlock/InfoBlock.jsx';
import Header from '../Header/Header.jsx';
import Sensors from '../Sensors/Sensors.jsx';
import Test from '../Test/Test.jsx';
import TabsHorizontal from '../TabsHorizontal/TabsHorizontal.jsx';
import Button from '../Button/Button.jsx';
import List from '../List/List.jsx';
import Cookies from 'js-cookie';
import ModuleCreation from '../ModuleCreation/ModuleCreation.jsx';
import NewModule from '../NewModule/NewModule.jsx';
import { api } from '../api';

export default function CenterTopBlockSensors({ lang, sensor, setSensor, setPoint, selectedModules, setSelectedModules }) {

  const [tab, setTab] = useState(1);
  const onChange = useCallback((id) => {
    setTab(id);
    localStorage.setItem('currentSensorTab', id);
  }, []);

  const [tabData, setTabData] = useState([{"id": 1, "text": "Распределение датчиков"}, {"id": 2, "text": "Список датчиков"}]);

  const translations = {
    "sensorDistribution": {
      ru: "Распределение датчиков",
      en: "Sensor Distribution"
    }
  };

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
        getModuleData(item.id);
    };

    async function getModuleData(id) {

        try {
                const response = await fetch('/rest/v1/module/' + id.toString() + '/info', {
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json'
                    }
                });

                if (!response.ok) {
                    return;
                }

                const data = await response.json();
                console.log(data);
                setSensor(data);
            } catch (error) {
                console.error('Ошибка:', error);
            }

   }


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
    <div className={styles.center_top_block_sensors}>
          <TabsHorizontal
            data={tabData}
            onChange={onChange}
            tab={tab}
          />
        {tab == 1 && <div className={styles.test}><Test sensor={sensor} setSensor={setSensor}/></div>}
        {tab == 2 &&
            <div className={styles.equipment}>
            {page === "list" &&
                <div>
            <List
                    fetchData={api.modules.getAll}
                    onRowClick={handleRowClick}
                    sensor={sensor}
                    columns={columns}
                    emptyMessage="Модули не найдены"
                    selectedModules={selectedModules}
                    setSelectedModules={setSelectedModules}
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
        }
    </div>
  )
}