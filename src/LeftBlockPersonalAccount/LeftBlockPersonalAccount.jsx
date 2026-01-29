import React, { useState } from "react";
import styles from "./LeftBlockPersonalAccount.module.css";
import InfoBlock from '../InfoBlock/InfoBlock.jsx';
import ContentBlock from '../ContentBlock/ContentBlock.jsx';
import Header from '../Header/Header.jsx';
import TabsVertical from '../TabsVertical/TabsVertical.jsx';

export default function LeftBlockPersonalAccount(props) {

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

  return (
    <div className={styles.left_block}>
      <InfoBlock>
        <TabsVertical data={props.data} onChange={props.onChange} tab={props.tab}/>
      </InfoBlock>
    </div>
  )
}
