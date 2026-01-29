import React, { useState } from "react";
import styles from "./RightBlockSensors.module.css";
import InfoBlock from '../InfoBlock/InfoBlock.jsx';
import Header from '../Header/Header.jsx';
import AverageValues from '../AverageValues/AverageValues.jsx';

export default function RightBlockSensors({ lang }) {

  const translations = {
    "averageValues": {
      ru: "Средние показатели",
      en: "Average Values"
    },
    "january": {
      ru: "января",
      en: "January"
    },
    "plot1": {
      ru: "Участок 1",
      en: "Plot 1"
    },
    "plot2": {
      ru: "Участок 2",
      en: "Plot 2"
    },
    "plot3": {
      ru: "Участок 3",
      en: "Plot 3"
    },
    "plot4": {
      ru: "Участок 4",
      en: "Plot 4"
    },
    "plot5": {
      ru: "Участок 5",
      en: "Plot 5"
    },
    "plot6": {
      ru: "Участок 6",
      en: "Plot 6"
    }
  };

  // Форматирование даты с учетом языка
  const formatDate = () => {
    const today = new Date();
    const dayOfWeek = today.toLocaleDateString(lang, { weekday: 'short' });
    const dayOfMonth = today.getDate();
    const month = translations.january[lang]; // Assuming it's always January in the example

    return `${dayOfWeek}, ${dayOfMonth} ${month}`;
  };

  const translatedData = [
    { name: translations.plot1[lang], values: [{ name: 'CO2', value: 100 }, { name: 'CH4', value: 100 },
    { name: 'Soil Temp', value: 100 }, { name: 'Soil Humidity', value: 100 }] },
    { name: translations.plot2[lang], values: [{ name: 'CO2', value: 100 }, { name: 'CH4', value: 100 },
    { name: 'Soil Temp', value: 100 }, { name: 'Soil Humidity', value: 100 }] },
    { name: translations.plot3[lang], values: [{ name: 'CO2', value: 100 }, { name: 'CH4', value: 100 },
    { name: 'Soil Temp', value: 100 }, { name: 'Soil Humidity', value: 100 }] },
    { name: translations.plot4[lang], values: [{ name: 'CO2', value: 100 }, { name: 'CH4', value: 100 },
    { name: 'Soil Temp', value: 100 }, { name: 'Soil Humidity', value: 100 }] },
    { name: translations.plot5[lang], values: [{ name: 'CO2', value: 100 }, { name: 'CH4', value: 100 },
    { name: 'Soil Temp', value: 100 }, { name: 'Soil Humidity', value: 100 }] },
    { name: translations.plot6[lang], values: [{ name: 'CO2', value: 100 }, { name: 'CH4', value: 100 },
    { name: 'Soil Temp', value: 100 }, { name: 'Soil Humidity', value: 100 }] }
  ];

  return (
    <div className={styles.right_block_sensors}>
      <InfoBlock>
        <Header>{translations.averageValues[lang]}</Header>
        <p className={styles.block_date}>{formatDate()}</p>
        <AverageValues
          data={translatedData}
          curr={translations.plot1[lang]} // Переводим и начальное значение
          values={[]}
        />
      </InfoBlock>
    </div>
  )
}