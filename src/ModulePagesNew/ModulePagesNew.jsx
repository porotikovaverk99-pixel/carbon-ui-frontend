import React, { useState } from "react";
import styles from "./ModulePagesNew.module.css";
import question from '../images/question.png';
import question_curr from '../images/question_curr.png';

export default function ModulePagesNew({
    data,
    openModal,
    setPageId,
    sensorsId,
    cameraId,
    batteryId,
    setBatteryId,
    setCameraId,
    setSensorsId
}) {
    const [curr, setCurr] = useState("");
    const [open, setOpen] = useState(false);

    const blocks = data ? data.map((content) => {
        const values = content.values;

        const block_values = values ? values.map((value, index) => (
            <div className={styles.values} key={index}>
                <p className={styles.header}>{value.name}</p>
                <p className={styles.content}>{value.value}</p>
            </div>
        )) : null;

        function sensorClick() {
            openModal(true);
            setPageId(1);
        }

        function cameraClick() {
            openModal(true);
            setPageId(2);
        }

        function batteryClick() {
            openModal(true);
            setPageId(3);
        }

        function handleRemoveCamera() {
            setCameraId(null);
        }

        function handleRemoveSensor(indexToRemove) {
            setSensorsId(prevSensors => prevSensors.filter((_, index) => index !== indexToRemove));
        }

        function handleRemoveBattery() {
            setBatteryId(null);
        }

        return (
            <div className={`${styles.common_block} ${styles.common_block_curr}`} key={content.id}>
                <div className={styles.block} onClick={() => {
                    setOpen(false);
                    if (curr === content.name) {
                        setOpen(!open);
                    }
                    setCurr(content.name);
                }}>
                    <p className={styles.block_name}>{content.name}</p>
                </div>
                <div className={styles.common_values}>
                    {content.name === "Датчики" ? (
                        sensorsId.length === 0 ?
                            <div className={styles.add_group}>
                                <p className={styles.plus}>+</p>
                                <button onClick={sensorClick} className={styles.add}>Добавить датчик</button>
                            </div>
                            : (<div className={styles.batteryTable}>
                                <table className={styles.table}>
                                    <thead>
                                        <tr>
                                            <th></th>
                                            <th>Модель</th>
                                            <th>Бренд</th>
                                            <th>Калибровка</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {sensorsId.map((sensor, index) => (
                                            <tr className={styles.row} key={index}>
                                                <td>
                                                    <button
                                                        className={styles.closeButton}
                                                        onClick={() => handleRemoveSensor(index)}
                                                    >
                                                        ×
                                                    </button>
                                                </td>
                                                <td>{sensor.model}</td>
                                                <td>{sensor.brand}</td>
                                                <td>{sensor.fault}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                                <div className={styles.add_group}>
                                    <p className={styles.plus}>+</p>
                                    <button onClick={sensorClick} className={styles.add}>Добавить датчик</button>
                                </div>
                            </div>)
                    ) : content.name === "Камера" ? (
                        cameraId == null ?
                            <div className={styles.add_group}>
                                <p className={styles.plus}>+</p>
                                <button onClick={cameraClick} className={styles.add}>Добавить камеру</button>
                            </div>
                            : (<div className={styles.batteryTable}>
                                <table className={styles.table}>
                                    <thead>
                                        <tr>
                                            <th></th>
                                            <th>Площадь поверхности (м²)</th>
                                            <th>Объём (м³)</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr className={styles.row}>
                                            <td>
                                                <button
                                                    className={styles.closeButton}
                                                    onClick={handleRemoveCamera}
                                                >
                                                    ×
                                                </button>
                                            </td>
                                            <td>{cameraId.area}</td>
                                            <td>{cameraId.volume}</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>)
                    ) : (
                        batteryId == null ?
                            <div className={styles.add_group}>
                                <p className={styles.plus}>+</p>
                                <button onClick={batteryClick} className={styles.add}>Добавить батарею</button>
                            </div>
                            : (
                                <div className={styles.batteryTable}>
                                    <table className={styles.table}>
                                        <thead>
                                            <tr>
                                                <th></th>
                                                <th>Бренд</th>
                                                <th>Ёмкость (Ф)</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            <tr className={styles.row}>
                                                <td>
                                                    <button
                                                        className={styles.closeButton}
                                                        onClick={handleRemoveBattery}
                                                    >
                                                        ×
                                                    </button>
                                                </td>
                                                <td>{batteryId.brand}</td>
                                                <td>{batteryId.capacity}</td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                            )
                    )}
                </div>
            </div>
        );
    }) : null;

    return (
        <div className={styles.block_group}>
            {blocks}
        </div>
    );
}