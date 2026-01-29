import React, { useState, useEffect, useRef } from "react";
import styles from "./NewModule.module.css";
import Header from '../Header/Header.jsx';
import SuccessText from '../SuccessText/SuccessText.jsx';
import ContentBlock from '../ContentBlock/ContentBlock.jsx';
import ModulePages from '../ModulePagesNew/ModulePagesNew.jsx';
import Button from '../Button/Button.jsx';
import Input from '../Input/Input.jsx';
import { Diagram } from '../scrlib.js';
import List from '../List/List.jsx';
import SensorList from '../SensorList/SensorList.jsx';
import CameraList from '../CameraList/CameraList.jsx';
import BatteryList from '../BatteryList/BatteryList.jsx';
import InfoBlock from '../InfoBlock/InfoBlock.jsx';
import Cookies from 'js-cookie';
import not_found from '../images/not_found.svg';
import Modal from '../Modal/Modal.jsx';
import { api } from '../api';

export default function NewModule(props) {
    const [isLoading, setIsLoading] = useState(true);
    const [spotOptions, setSpotOptions] = useState([]);
    const [spotsOptions, setSpotsOptions] = useState([]);
    const [spotData, setSpotData] = useState([]);
    const [isSuccess, setIsSuccess] = useState(false);
    const [labels, setLabels] = useState(['breath']);
    const [labels2, setLabels2] = useState(['delta']);
    const item = 1;
    const [chartData, setChartData] = useState([]);
    const [chartData2, setChartData2] = useState([]);
    const diagramInstance = useRef(null);
    const diagramInstance2 = useRef(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [pageId, setPageId] = useState(1);
    const [selectedItem, setSelectedItem] = useState(null);

    const [sensorsId, setSensorsId] = useState([]);
    const [cameraId, setCameraId] = useState(null);
    const [batteryId, setBatteryId] = useState(null);

    const columns = [
        { key: 'model', title: 'Модель' },
        { key: 'brand', title: 'Бренд' },
        { key: 'fault', title: 'Каллибровка' },
    ];

    const camera_columns = [
        { key: 'area', title: 'Площадь поверхности (м²)' },
        { key: 'volume', title: 'Объём (м³)' },
    ];

    const battery_columns = [
        { key: 'brand', title: 'Бренд' },
        { key: 'capacity', title: "Ёмкость (Ф)" },
    ];

    const handleRowClickSensors = (item) => {
        setSelectedItem(item); // Сохраняем данные выбранной строки в состоянии
        var newSensors = sensorsId;
        newSensors.push(item);
        setSensorsId(newSensors);
        closeModal();
    };

    const handleRowClickCamera = (item) => {
        setCameraId(item); // Сохраняем данные выбранной строки в состоянии
        closeModal();
    };

    const handleRowClickBattery = (item) => {
        setSelectedItem(item); // Сохраняем данные выбранной строки в состоянии
        setBatteryId(item); // Сохраняем данные выбранной строки в состоянии
        closeModal();
    };

    const accessTokenFromCookie = Cookies.get('access_token');

    var item_id = 0;
    const spot_number = item?.spot_number || "";
    const spot_id = item?.spot_id || "";
    const spot_name = item?.spot_number || "";
    const status = item?.status || "";
    const battery_id = item?.battery_id || "";
    const camera_id = item?.camera_id || "";
    const sensors = item?.sensor ? item.sensor.split(',').map(s => s.trim()) : [];
    var sensor1 = '';
    if (item != null) {sensor1 = sensors[0]; item_id = item.id}
    const [spotId, setSpotId] = useState(spot_id);
    const [spotName, setSpotName] = useState(spot_name);
    var spotName_ = "";

    const [inputs, setInputs] = useState([
        {
            id: 'slot_name',
            label: 'Участок',
            value: spot_number,
            required: true,
            error: false,
            errorMessage: 'Не выбрано имя слота',
            type: 'select',
            options: []
        },
        {
            id: 'spot_id',
            label: 'ID точки измерения',
            value: spot_id,
            required: true,
            error: false,
            errorMessage: 'Не выбран ID точки',
            type: 'select',
            options: []
        }

    ]);

    const handleInputChange = (id, value) => {

        if (id === "slot_name") {
            console.log(spotData);
            for (let i = 0; i < spotData.length; i++) {
                if (spotData[i].plot_name === value) {
                    let spotsOptionsArray = [];
                    for (let j = 0; j < spotData[i].spots.length; j++) {
                        spotsOptionsArray.push({
                            id: spotData[i].spots[j].spot_id,
                            name: `${spotData[i].spots[j].spot_id} ${spotData[i].spots[j].spot_number}`
                        });
                    }
                    setSpotsOptions(spotsOptionsArray);
                    setInputs(prev => prev.map(input =>
                        input.id === 'spot_id'
                            ? {...input, options: spotsOptionsArray}
                            : input
                    ));
                }
            }
        }
        setInputs(prevInputs =>
            prevInputs.map(input =>
                input.id === id
                    ? {
                        ...input,
                        value,
                        error: input.required && !value.trim(),
                        errorMessage: input.required && !value.trim()
                            ? input.errorMessage
                            : ''
                      }
                    : input
            )
        );
    };

    const validateInputs = () => {
        let isValid = true;
        const updatedInputs = inputs.map(input => {
            if (input.required && !input.value.trim()) {
                isValid = false;
                return { ...input, error: true };
            }
            return { ...input, error: false };
        });
        setInputs(updatedInputs);
        return isValid;
    };

    const handleCreateClick = () => {

            var sensors_id = [];
            for (var i = 0; i < sensorsId.length; i++) {
                sensors_id.push(sensorsId[i].id)
            }

            const formData = {
                battery_id: batteryId.id,
                camera_id: cameraId.id,
                sensor_id: sensors_id,
            };

            console.log(formData)

            handleSubmit(formData);

    };

    const handleSubmit = async (formData) => {
        try {
            const response = await fetch('/rest/v1/module', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${accessTokenFromCookie}`
                },
                body: JSON.stringify(formData)
            });

            if (response.ok) {
                setIsSuccess(true);
            }
        } catch (error) {
            console.error('Ошибка:', error);
        }
    };

    const handleAddSensor = () => {
        const sensorCount = inputs.filter(input => input.id.includes("sensor_id")).length;
        const newSensorId = `sensor_id_${sensorCount + 1}`;

        setInputs(prevInputs => [
            ...prevInputs,
            {
                id: newSensorId,
                label: 'ID датчика',
                value: '',
                required: true,
                error: false,
                errorMessage: 'Не указан ID датчика'
            }
        ]);
    };

    const handleRemoveSensor = (sensorId) => {
        setInputs(prevInputs => prevInputs.filter(input => input.id !== sensorId));
    };

    function handleSpotClick() {
        openModal();
    };

    const openModal = () => {
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  useEffect(() => {
        let isMounted = true;
        const controller = new AbortController();

        const fetchSpotsData = async () => {
            try {

                // Загрузка данных о точках
                const spotsResponse = await fetch('/rest/v1/modules/spots', {
                    signal: controller.signal,
                    headers: {
                        'Authorization': `Bearer ${accessTokenFromCookie}`
                    }
                });
                const spotsData = await spotsResponse.json();
                setSpotData(spotsData.plots)


                console.log(spotsData)




                    // Обновление опций для select
                    if (spotsData?.plots) {
                        const options = spotsData.plots.map(plot => ({
                            id: plot.plot_name,
                            name: plot.plot_name
                        }));
                        setSpotOptions(options);
                        setInputs(prev => prev.map(input =>
                            input.id === 'slot_name'
                                ? {...input, options: options}
                                : input
                        ));
                    }

                    setIsLoading(false);

            } catch (error) {
                if (error.name !== 'AbortError' && isMounted) {
                    console.error('Ошибка загрузки данных:', error);
                    setIsLoading(false);
                }
            }
        };

        fetchSpotsData();

        return () => {
            isMounted = false;
            controller.abort();
            if (diagramInstance.current) {
                diagramInstance.current.destroy();
            }
        };
    }, [item, accessTokenFromCookie]);

   async function handleMakeSpot() {
    try {
        const responsePOST = await fetch('/rest/v1/modules/spots', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${accessTokenFromCookie}`
            },
            body: JSON.stringify({"module_id": item_id, "spot_id": parseInt(inputs.find(input => input.id === 'spot_id').value)})
        });

        if (responsePOST.ok) {
            setIsSuccess(true);
            setSpotId(parseInt(inputs.find(input => input.id === 'spot_id').value))
        }
    } catch (error) {
        console.error('Ошибка:', error);
    }

}

    const translatedData = [
    { name: "Датчики", values: [{ name: 'CO2', value: 100 }, { name: 'CH4', value: 100 },
    { name: 'Soil Temp', value: 100 }, { name: 'Soil Humidity', value: 100 }] },
    { name: "Камера", values: [{ name: 'CO2', value: 100 }, { name: 'CH4', value: 100 },
    { name: 'Soil Temp', value: 100 }, { name: 'Soil Humidity', value: 100 }] },
    { name: "Батарея", values: [{ name: 'CO2', value: 100 }, { name: 'CH4', value: 100 },
    { name: 'Soil Temp', value: 100 }, { name: 'Soil Humidity', value: 100 }] }
  ];





    const sensorInputs = inputs.filter(input => input.id.includes("sensor_id"));
    const lastSensorIndex = inputs.findIndex(input => input.id === `sensor_id_${sensorInputs.length}`);

    return (
        <div className={styles.common_block}>
            <div className={styles.left_block1}>
                <div className={styles.left_block}>
                    {isLoading ? (
                        <div className={styles.loading}>Загрузка данных...</div>
                    ) : (
                        <div>
                            <Header>Создание нового модуля</Header>
                            <div className={styles.inputs}>
                            {inputs.map((input, index) => (
                                <div key={input.id} className={styles.inputRow}>
                                    <div className={styles.inputField}>
                                    <Input
                                        type={input.type || "number"}
                                        lang={props.lang}
                                        header={input.label}
                                        value={input.value}
                                        onChange={(e) => handleInputChange(input.id, e.target.value)}
                                        error={input.error}
                                        errorMessage={input.errorMessage}
                                        className={styles.inputField}
                                        options={input.options}
                                    /></div>

                                    {input.id.includes("sensor_id") && (
                                        <div className={styles.sensorButtons}>
                                            {index === lastSensorIndex && (
                                                <button
                                                    className={styles.addButton}
                                                    onClick={handleAddSensor}
                                                    title="Добавить датчик"
                                                >
                                                    +
                                                </button>
                                            )}
                                            {sensorInputs.length > 1 && (
                                                <button
                                                    className={styles.removeButton}
                                                    onClick={() => handleRemoveSensor(input.id)}
                                                    title="Удалить датчик"
                                                >
                                                    ×
                                                </button>
                                            )}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>

                            <hr className={styles.hr}></hr>
                            <ModulePages setBatteryId={setBatteryId} setSensorsId = {setSensorsId} setCameraId = {setCameraId} sensorsId={sensorsId} batteryId={batteryId} cameraId={cameraId} setPageId={setPageId} openModal={setIsModalOpen} className={styles.pages} data={translatedData}
          curr={"Участок 1"} // Переводим и начальное значение
          values={[]}>
                                </ModulePages>

                                {isSuccess && (
                    <SuccessText>Модуль успешно создан</SuccessText>
                )}
                                <div className={styles.buttons}>

                    {!isSuccess &&  (
        <Button
                                    content={"Создать"}
                                    type={"blue"}

                                    onClick={handleCreateClick}
                                />)}</div>

                        </div>
                    )}
                </div>
            </div>

            <Modal className={styles.modal}
            long={true}
        isOpen={isModalOpen}
        onClose={closeModal}
        title={pageId == 1 ? "Выбор датчика" : pageId == 2 ? "Выбор камеры" : "Выбор батареи"}
      >
      {pageId == 1 ? (
        <SensorList
                    fetchData={api.sensors.getAll}
                    onRowClick={handleRowClickSensors}
                    columns={columns}
                    emptyMessage="Датчики не найдены"
                />) : pageId == 2 ? (<CameraList
                    fetchData={api.cameras.getAll}
                    onRowClick={handleRowClickCamera}
                    columns={camera_columns}
                    emptyMessage="Камеры не найдены"
                />) : (<BatteryList
                    fetchData={api.batteries.getAll}
                    onRowClick={handleRowClickBattery}
                    columns={battery_columns}
                    emptyMessage="Батареи не найдены"
                />)}
      </Modal>






        </div>
    );
}
