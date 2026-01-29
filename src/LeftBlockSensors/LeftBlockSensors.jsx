import React, { useState } from "react";
import styles from "./LeftBlockSensors.module.css";
import InfoBlock from '../InfoBlock/InfoBlock.jsx';
import ContentBlock from '../ContentBlock/ContentBlock.jsx';
import Header from '../Header/Header.jsx';
import info_sensors from '../images/info_sensors.png';
import AverageBlock from '../AverageBlock/AverageBlock.jsx';
import NewModule from '../NewModule/NewModule.jsx';
import ModuleCreationLeft from '../ModuleCreationLeft/ModuleCreationLeft.jsx';
import RightTopBlock from '../RightTopBlock/RightTopBlock.jsx';

export default function LeftBlockSensors({ lang, sensor, point, setSensor, setTab1 }) {

  const translations = {
    "sensorDetails": {
      ru: "Здесь будут детали выбранного датчика",
      en: "Sensor details will be here"
    },
    "sensorNumber": {
      ru: "Датчик № ",
      en: "Sensor No. "
    },
    "geoCoordinates": {
      ru: "Географические координаты",
      en: "Geographic coordinates"
    },
    "area": {
      ru: "Площадь, (га)",
      en: "Area, (ha)"
    },
    "status": {
      ru: "Статус",
      en: "Status"
    },
    "relief": {
      ru: "Рельеф",
      en: "Relief"
    },
    "protectedAreaUgra": {
      ru: "ООПТ: биосферный резерват, нац. парк “Угра”",
      en: "PA: biosphere reserve, Ugra National Park" // Пример перевода
    },
    "metersAboveSeaLevel": {
      ru: "Высота 110-130 м над уровнем моря, перепад 20 м",
      en: "Altitude 110-130 m above sea level, difference 20 m"
    },
    "meterUnit": {
      ru: " м",
      en: " m"
    }
  };

  function backToList() {

    }

    const [page, setPage] = useState("list");
    const [tab, setTab] = useState("");

  return (
      <div className={styles.common}>
    <div className={styles.left_block_sensors}>
        {sensor == "" &&
          (<div className={styles.image_container}>
            <img className={styles.image} src={info_sensors} alt="info_sensors" />
            <p className={styles.image_text}>Здесь будут детали выбранного модуля</p>
            <div className={styles.add_group}>
                    <p className={styles.plus}>+</p>
                    <button className={styles.add} onClick={() => setTab1(8)}>Добавить модуль</button>
                </div>
          </div>)}
        {sensor != "" &&
          (<div>


            {<ModuleCreationLeft backToList={backToList} setTab={setTab} item={sensor} lang={lang} setPage={setPage} setSensor={setSensor} setTab1={setTab1}/>
            }


          </div>)}
    </div>
        <RightTopBlock lang="ru"/>
        </div>
  )
}
