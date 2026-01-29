import React, { useState } from "react";
import styles from "./ListTables.module.css";
import question from '../images/question.png';
import question_curr from '../images/question_curr.png';

export default function ListTables({ data, openModal, setPageId, cameraId, batteryId, setBatteryId, setCameraId, sensors_array }) {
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

        function bateryClick() {
            openModal(true);
            setPageId(3);
        }

        function handleRemoveCamera() {
            // Call the remove function passed from parent
            setCameraId(null);
        }

        function handleRemoveBattery() {
            // Call the remove function passed from parent
            setBatteryId(null);
        }

        return (
            <div className={`${styles.common_block} ${(true) ? styles.common_block_curr : ''}`}>

                <div>
                    {content.name == "Датчики" ? (
                        sensors_array.length == 0 ?
                            <div className={styles.add_group}>
                                <p className={styles.plus}>+</p>
                                <button onClick={cameraClick} className={styles.add}>Добавить датчик</button>
                            </div>
                            : (<div className={styles.lineBlock}>
                                <div className={styles.line1}></div>
                                <div className={styles.block1}>
                                <p className={styles.listHeader}>Датчики</p>
        <table className={styles.table}>
            <thead>
                <tr>
                    <th>Модель</th>
                    <th>Бренд</th>
                    <th>Калибровка</th>
                </tr>
            </thead>
            <tbody>
                {sensors_array.map((sensor, index) => (
                    <tr className={styles.row} key={index}> {/* Важно: добавьте key */}
                        <td>{sensor.model}</td>
                        <td>{sensor.brand}</td>
                        <td>{sensor.fault}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    </div></div>)
                    ) : content.name == "Камера" ? (
                        cameraId == null ?
                            <div className={styles.add_group}>
                                <p className={styles.plus}>+</p>
                                <button onClick={cameraClick} className={styles.add}>Добавить камеру</button>
                            </div>
                            : (<div className={styles.lineBlock}>
                                <div className={styles.line1}></div>
                                <div className={styles.block1}>
                                    <p className={styles.listHeader}>Камера</p>
                                    <table className={styles.table}>
                                        <thead>
                                            <tr>
                                                <th>Площадь поверхности (м²)</th>
                                                <th>Объём (м³)</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            <tr className={styles.row}>
                                                <td>{cameraId.area}</td>
                                                <td>{cameraId.volume}</td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div></div>)
                    ) : (
                        batteryId == null ?
                            <div className={styles.add_group}>
                                <p className={styles.plus}>+</p>
                                <button onClick={bateryClick} className={styles.add}>Добавить батарею</button>
                            </div>
                            : (
                                <div className={styles.lineBlock}>
                                <div className={styles.line1}></div>
                                <div className={styles.block1}>
                                    <p className={styles.listHeader}>Батарея</p>
                                    <table className={styles.table}>
                                        <thead>
                                            <tr>
                                                <th>Бренд</th>
                                                <th>Ёмкость (Ф)</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            <tr className={styles.row}>
                                                <td>{batteryId.brand}</td>
                                                <td>{batteryId.capacity}</td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div></div>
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