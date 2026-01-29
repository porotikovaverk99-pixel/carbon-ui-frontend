import React, { useState, useEffect } from "react";
import styles from "./CenterBottomBlockSensors.module.css";
import InfoBlock from '../InfoBlock/InfoBlock.jsx';
import Header from '../Header/Header.jsx';
import { Diagram } from '../scrlib.js';
import not_found from '../images/not_found.svg';
import ModuleCreationRight from '../ModuleCreationRight/ModuleCreationRight.jsx';

// Определяем объект с переводами
const translations = {
  en: {
    chooseParameter: "Choose parameter",
    co2: "CO2",
    ch4: "CH4",
    soilTemp: "Soil Temp",
    soilHumidity: "Soil Humidity",
    noData: "Sensor readings will be displayed here",
    plot: "Plot",
  },
  ru: {
    chooseParameter: "Выберите параметр",
    co2: "CO2",
    ch4: "CH4",
    soilTemp: "Температура почвы",
    soilHumidity: "Влажность почвы",
    noData: "Здесь будут показания датчиков",
    plot: "Участок",
  },
};

export default function CenterBottomBlockSensors({ lang, sensor, selectedModules, setSelectedModules }) { // Принимаем параметр lang, по умолчанию ru

  const [selectedValue, setSelectedValue] = useState("");
  const [labels, setLabels] = useState([]); // Добавляем useState для labels

  useEffect(() => {
    // Функция для обновления labels в зависимости от языка
    const updateLabels = () => {
      const t = translations[lang] || translations.ru; // Получаем переводы для языка или используем русский по умолчанию
      setLabels(Array.from({ length: 6 }, (_, i) => `${t.plot} ${i + 1}`)); // Создаем массив labels
    };

    updateLabels(); // Обновляем labels при монтировании компонента и при смене языка

  }, [lang]); // Зависимость от lang - useEffect сработает при смене языка

  const handleChange = (event) => {
    // ... (оставьте этот код как есть, он не зависит от языка)
    let data = [[[0, 10000], [20, 15000], [30, 10000], [35, 12000]], [[0, 7000], [5, 10000], [10, 8000], [15, 13000], [20, 17000], [25, 15000], [35, 10000]],
     [[0, 10000], [5, 5000], [10, 7000], [20, 12000], [25, 10000], [30, 11000], [35, 13000]],
     [[0, 20000], [5, 17000], [10, 18000], [15, 22000], [20, 20000], [25, 19000], [30, 20000], [35, 15000]],
     [[0, 15000], [5, 16000], [10, 15000], [15, 20000], [20, 24000], [25, 23000], [30, 22000], [35, 19000]],
     [[0, 5000], [5, 4000], [10, 7000], [15, 6000], [20, 3000], [25, 4000], [30, 8000], [35, 5000]]];
     if (selectedValue == "CO2") {
         data = [[[0, 5000], [20, 20000], [30, 22000], [35, 25000]], [[0, 10000], [5, 7000], [10, 8000], [15, 13000], [20, 10000], [25, 8000], [35, 5000]],
     [[0, 20000], [5, 19000], [10, 18000], [20, 19000], [25, 20000], [30, 17000], [35, 13000]],
     [[0, 20000], [5, 17000], [10, 18000], [15, 22000], [20, 20000], [25, 19000], [30, 20000], [35, 15000]],
     [[0, 5000], [5, 7000], [10, 10000], [15, 8000], [20, 24000], [25, 19000], [30, 17000], [35, 18000]],
     [[0, 8000], [5, 10000], [10, 17000], [15, 16000], [20, 13000], [25, 14000], [30, 10000], [35, 8000]]];
           }

       if (selectedValue == "CH4") {
         data = [[[0, 9000], [20, 4000], [30, 5000], [35, 10000]], [[0, 8000], [5, 5000], [10, 13000], [15, 13000], [20, 10000], [25, 8000], [35, 5000]],
     [[0, 20000], [5, 10000], [10, 8000], [20, 6000], [25, 20000], [30, 7000], [35, 3000]],
     [[0, 20000], [5, 17000], [10, 15000], [15, 12000], [20, 10000], [25, 19000], [30, 20000], [35, 15000]],
     [[0, 5000], [5, 7000], [10, 10000], [15, 8000], [20, 4000], [25, 9000], [30, 9000], [35, 8000]],
     [[0, 8000], [5, 10000], [10, 17000], [15, 22000], [20, 20000], [25, 14000], [30, 10000], [35, 15000]]];
           }

       if (selectedValue == "Soil Temp") {
         data = [[[0, 19000], [20, 14000], [30, 9000], [35, 10000]], [[0, 12000], [5, 3000], [10, 5000], [15, 13000], [20, 8000], [25, 9000], [35, 5000]],
     [[0, 5000], [5, 7000], [10, 8000], [20, 3000], [25, 10000], [30, 8000], [35, 3000]],
     [[0, 10000], [5, 7000], [10, 9000], [15, 12000], [20, 14000], [25, 15000], [30, 22000], [35, 18000]],
     [[0, 7000], [5, 7000], [10, 9000], [15, 5000], [20, 8000], [25, 1000], [30, 12000], [35, 5000]],
     [[0, 8000], [5, 5000], [10, 7000], [15, 10000], [20, 12000], [25, 14000], [30, 10000], [35, 15000]]];
           }

       if (selectedValue == "Soil Humidity") {
         data = [[[0, 9000], [20, 8000], [30, 9000], [35, 10000]], [[0, 12000], [5, 3000], [10, 5000], [15, 13000], [20, 8000], [25, 9000], [35, 5000]],
     [[0, 15000], [5, 17000], [10, 18000], [20, 13000], [25, 10000], [30, 9000], [35, 7000]],
     [[0, 10000], [5, 7000], [10, 9000], [15, 5000], [20, 4000], [25, 5000], [30, 9000], [35, 10000]],
     [[0, 22000], [5, 23000], [10, 20000], [15, 19000], [20, 21000], [25, 20000], [30, 17000], [35, 15000]],
     [[0, 18000], [5, 15000], [10, 17000], [15, 10000], [20, 12000], [25, 14000], [30, 10000], [35, 15000]]];
           }
       let diagram_line = new Diagram("lineChart", 'line', labels, data, [0, 5, 10, 15, 20, 25, 30, 35], 'time');
       diagram_line.draw();

    setSelectedValue(event.target.value);
};


  const t = translations[lang] || translations.ru; // Получаем переводы для текущего языка

  function backToList() {

    }

    const [page, setPage] = useState("list");
    const [tab, setTab] = useState("");

  return (
      <div className={styles.center_bottom_block_sensors}>
        <div className={styles.chart_container}>

                <ModuleCreationRight backToList={backToList} setTab={setTab} item={sensor} lang={lang} setPage={setPage} item={sensor} selectedModules={selectedModules} setSelectedModules={setSelectedModules}/>

        </div>
    </div>
  )
}