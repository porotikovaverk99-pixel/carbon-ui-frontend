import React, { useState, useEffect, useRef } from "react";
import styles from "./ModuleCreation.module.css";
import Header from '../Header/Header.jsx';
import SuccessText from '../SuccessText/SuccessText.jsx';
import ContentBlock from '../ContentBlock/ContentBlock.jsx';
import ModulePages from '../ModulePages/ModulePages.jsx';
import Button from '../Button/Button.jsx';
import Input from '../Input/Input.jsx';
import { Diagram } from '../scrlib.js';
import InfoBlock from '../InfoBlock/InfoBlock.jsx';
import Cookies from 'js-cookie';
import not_found from '../images/not_found.svg';
import Modal from '../Modal/Modal.jsx';

export default function ModuleCreation(props) {

    const [isLoading, setIsLoading] = useState(true);
    const [spotOptions, setSpotOptions] = useState([]);
    const [spotsOptions, setSpotsOptions] = useState([]);
    const [spotData, setSpotData] = useState([]);
    const [isSuccess, setIsSuccess] = useState(false);
    const [labels, setLabels] = useState(['breath']);
    const [labels2, setLabels2] = useState(['delta']);
    const [chartData, setChartData] = useState([]);
    const [chartData2, setChartData2] = useState([]);
    const diagramInstance = useRef(null);
    const diagramInstance2 = useRef(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isModalOpen1, setIsModalOpen1] = useState(false);
    const [hide, setHide] = useState(false);
    const [timeRange, setTimeRange] = useState('1hour'); // Состояние для выбранного временного диапазона


    // Опции для выбора временного диапазона
    const timeRangeOptions = [
        { value: '1hour', label: '1 час' },
        { value: '6hours', label: '6 часов' },
        { value: '1day', label: '1 день' },
        { value: '7days', label: '7 дней' },
        { value: '14days', label: '14 дней' },
    ];

    const accessTokenFromCookie = Cookies.get('access_token');

    const item = props.item;

    var item_id = 0;
    var sensors_array = item.sensors_array;
    console.log(sensors_array);
    const spot_number = item?.spot_number || "-";
    const spot_id = item?.spot_id || "-";
    const spot_name = item?.spot_number || "-";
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

    const filterDataByTimeRange = (data, range) => {
    if (!data || data.length === 0) return [];

    const now = new Date();
    let cutoffDate;

    switch (range) {
        case '1hour':
            cutoffDate = new Date(now.getTime() - 60 * 60 * 1000);
            break;
        case '6hours':
            cutoffDate = new Date(now.getTime() - 6 * 60 * 60 * 1000);
            break;
        case '1day':
            cutoffDate = new Date(now.getTime() - 24 * 60 * 60 * 1000);
            break;
        case '7days':
            cutoffDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
            break;
        case '14days':
            cutoffDate = new Date(now.getTime() - 14 * 24 * 60 * 60 * 1000);
            break;
        default:
            return data;
    }

    return data.filter(item => {
        try {
            const itemDate = new Date(item.measure_start_time);
            return itemDate >= cutoffDate;
        } catch (e) {
            console.error('Error parsing date:', item.measure_start_time);
            return false;
        }
    });
};

    const handleInputChange = (id, value) => {
        if (id === "slot_name") {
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
        if (validateInputs()) {
            const sensorIds = inputs
                .filter(input => input.id.includes("sensor_id"))
                .map(input => parseInt(input.value));

            const formData = {
                battery_id: parseInt(inputs.find(input => input.id === 'battery_id').value),
                camera_id: parseInt(inputs.find(input => input.id === 'camera_id').value),
                sensor_id: sensorIds,
                spot_id: parseInt(inputs.find(input => input.id === 'slot_name').value)
            };

            handleSubmit(formData);
        }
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

    function handleHideClick() {
        setHide(!hide);
    };

    const openModal = () => {
        setIsModalOpen(true);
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

    function deleteData()  {
        openModal1();
    };

    const handleDeleteData = async (event) => {
        try {
            const response = await fetch('/rest/v1/module/' + item_id.toString() + '/data', {
                method: 'DELETE',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${accessTokenFromCookie}`
                }
            });

            if (response.ok) {
                closeModal1();
            }
        } catch (error) {
            console.error('Ошибка:', error);
        }

    };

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

    const fetchChartData = async (currentTimeRange) => {  // Принимаем currentTimeRange как параметр
    try {
        setIsLoading(true);

        const chartResponse = await fetch(`/rest/v1/module/${item.id}/data`, {
            headers: {
                'Authorization': `Bearer ${accessTokenFromCookie}`
            }
        });

        if (!chartResponse.ok) {
            throw new Error('Network response was not ok');
        }

        const chartData = await chartResponse.json();
        console.log('Raw data:', chartData);

        if (!chartData.data || chartData.data.length === 0) {
            console.log('No data available');
            setChartData([]);
            setChartData2([]);
            return;
        }

        // Используем currentTimeRange вместо timeRange
        const filteredData = filterDataByTimeRange(chartData.data, currentTimeRange);
        console.log(`Filtered data (${currentTimeRange}):`, filteredData);

        if (filteredData.length === 0) {
            console.log('No data after filtering');
            setChartData([]);
            setChartData2([]);
            return;
        }

        const sortedData = [...filteredData].sort((a, b) =>
            new Date(a.measure_start_time) - new Date(b.measure_start_time)
        );

        var dataset = [];
        var dataset2 = [];
        var dataset3 = [];
        var timeLabels = [];

        for (var i = 0; i < sortedData.length; i++) {
            dataset.push([sortedData[i].measure_start_time, sortedData[i].breath]);
            dataset2.push([sortedData[i].measure_start_time, sortedData[i].co2_end_value - sortedData[i].co2_start_value]);
            dataset3.push([sortedData[i].measure_start_time, sortedData[i].co2_start_value]);
            timeLabels.push(sortedData[i].measure_start_time);
        }

        setChartData(dataset);
        setChartData2(dataset2);

        var x_style = 'time';
        var count = 12;

        console.log('Current time range:', currentTimeRange); // Используем console.log вместо alert

        if (currentTimeRange === '7days') {
            x_style = 'date';
            count = 7;
        } else if (currentTimeRange === '14days') {
            x_style = 'date';
            count = 7;
        }

        // Обновляем графики
        if (diagramInstance.current) {
            diagramInstance.current.update([dataset], timeLabels, x_style, count);
        } else {
            diagramInstance.current = new Diagram(
                "lineChart",
                'line',
                ['breath'],
                [dataset],
                timeLabels, x_style, 'ml', count
            );
            diagramInstance.current.draw();
        }

        if (diagramInstance2.current) {
            diagramInstance2.current.update([dataset2, dataset3], timeLabels, x_style, count);
        } else {
            diagramInstance2.current = new Diagram(
                "lineChart2",
                'line',
                ['delta', 'co2_start_value'],
                [dataset2, dataset3],
                timeLabels, x_style, 'ppm', count
            );
            diagramInstance2.current.draw();
        }
    } catch (error) {
        console.error('Ошибка загрузки данных графика:', error);
    } finally {
        setIsLoading(false);
    }
};

    useEffect(() => {
        const handleResize = () => {
            if (diagramInstance.current) {
                diagramInstance.current.chart?.resize();
                diagramInstance.current.chart?.update();
            }
            if (diagramInstance2.current) {
                diagramInstance2.current.chart?.resize();
                diagramInstance2.current.chart?.update();
            }
        };

        window.addEventListener('resize', handleResize);
        return () => {
            window.removeEventListener('resize', handleResize);
        };
    }, []);

    useEffect(() => {
    let isMounted = true;
    const controller = new AbortController();

    const fetchInitialData = async () => {
        try {
            await fetchChartData(timeRange);

            const spotsResponse = await fetch('/rest/v1/modules/spots', {
                signal: controller.signal,
                headers: {
                    'Authorization': `Bearer ${accessTokenFromCookie}`
                }
            });

            if (!spotsResponse.ok) return;

            const spotsData = await spotsResponse.json();

            if (isMounted) {
                setIsLoading(false);
                setSpotData(spotsData.plots || []);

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
            }
        } catch (error) {
            if (error.name !== 'AbortError' && isMounted) {
                console.error('Ошибка загрузки данных:', error);
                setIsLoading(false);
            }
        }
    };

    fetchInitialData();
    const intervalId = setInterval(fetchChartData, 15000);

    return () => {
        isMounted = false;
        controller.abort();
        clearInterval(intervalId);
        if (diagramInstance.current) {
            diagramInstance.current.destroy();
        }
        if (diagramInstance2.current) {
            diagramInstance2.current.destroy();
        }
    };
}, [item?.id, accessTokenFromCookie, timeRange]);


    const sensorInputs = inputs.filter(input => input.id.includes("sensor_id"));
    const lastSensorIndex = inputs.findIndex(input => input.id === `sensor_id_${sensorInputs.length}`);

    return (
        <div className={styles.common_block}>
            <div className={`${hide ? styles.left_block2 : styles.left_block1}`}>
                <InfoBlock>
                    {false ? (
                        <div className={styles.loading}>Загрузка данных...</div>
                    ) : (
                        <div>
                            <div className={styles.header_block}>
                                {!hide && (<Header>Модуль</Header>)}
                                <button className={styles.btn_hide} onClick={handleHideClick}>{hide ? "Раскрыть" : "Скрыть"}</button>
                            </div>
                            {!hide && (<div>
                            <ContentBlock header="ID модуля" content={item_id} />
                            <ContentBlock header="ID точки измерения" content={spotId} />
                            <ContentBlock header="Имя точки измерения" content={spot_name} />
                            <ContentBlock header="Статус" content={status} />

                            <hr className={styles.hr}></hr>
                            <ModulePages
                                cameraId={{
                                    "id": camera_id,
                                    "area": item.camera_area,
                                    "volume": item.camera_volume
                                }}
                                batteryId={{
                                    "id": battery_id,
                                    "brand": item.battery_brand,
                                    "capacity": item.battery_capacity
                                }}
                                sensors_array={sensors_array}
                                data={translatedData}
                                curr={"Участок 1"}
                                values={[]}
                            />
                            <div className={styles.buttons}>
                                <button className={styles.back_btn} onClick={props.backToList}>Назад</button>
                                <Button
                                    content={"Привязать точку"}
                                    type={"blue"}
                                    onClick={handleSpotClick}
                                />
                                <button className={styles.delete_btn} onClick={deleteData}>Удалить</button>
                            </div>
                            </div>)}
                        </div>
                    )}
                </InfoBlock>
            </div>

            <Modal
                isOpen={isModalOpen}
                onClose={closeModal}
                title="Выбор точки измерения"
            >
                {inputs.map((input, index) => (
                    <div key={input.id} className={styles.inputRow}>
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
                        />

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
                {isSuccess ? (
                    <SuccessText>Точка успешно привязана</SuccessText>
                ) : item == null && (
                    <Button
                        content={"Создать"}
                        type={"blue"}
                        onClick={handleCreateClick}
                        disabled={isLoading}
                    />
                )}
                <div className={styles.buttons}>
                    <button className={styles.modal_btn} onClick={handleMakeSpot}>Привязать</button>
                </div>
            </Modal>

            <Modal
                isOpen={isModalOpen1}
                onClose={closeModal1}
                title=""
            >
                <p className={styles.modal_text}>Вы уверены, что хотите удалить данные модуля?</p>
                <div className={styles.buttons}>
                    <button className={styles.no_btn} onClick={closeModal1}>Нет</button>
                    <button className={styles.yes_btn} onClick={handleDeleteData}>Да</button>
                </div>
            </Modal>

            <div className={styles.right_block1}>
    <InfoBlock>
        <div className={styles.time_range_selector}>
            <select
                value={timeRange}
                onChange={(e) => {
                    setTimeRange(e.target.value);
                }}
                className={styles.time_range_select}
                disabled={isLoading}
            >
                {timeRangeOptions.map(option => (
                    <option key={option.value} value={option.value}>
                        {option.label}
                    </option>
                ))}
            </select>
            {isLoading && <span className={styles.loading_text}>Загрузка...</span>}
        </div>

        <div className={styles.charts}>
        <div className={styles.right_top_block}>
            <div className={!isLoading && chartData.length === 0 ? styles.img : styles.hidden}>
                <img className={styles.image} src={not_found} alt="not_found"/>
                <p className={styles.image_text}>Нет данных за выбранный период</p>
            </div>
            <div className={isLoading || chartData.length === 0 ? styles.hidden : styles.line_chart}>
                <canvas className={styles.canvas} id="lineChart"></canvas>
            </div>
        </div>
        <div className={styles.right_bottom_block}>
            <div className={!isLoading && chartData2.length === 0 ? styles.img : styles.hidden}>
                <img className={styles.image} src={not_found} alt="not_found"/>
                <p className={styles.image_text}>Нет данных за выбранный период</p>
            </div>
            <div className={isLoading || chartData2.length === 0 ? styles.hidden : styles.line_chart}>
                <canvas className={styles.canvas} id="lineChart2"></canvas>
            </div>
        </div>
        </div>
    </InfoBlock>
</div>
        </div>
    );
}