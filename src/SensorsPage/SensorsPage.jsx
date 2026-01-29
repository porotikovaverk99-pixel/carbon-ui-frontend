import React, { useState } from "react";
import LeftBlockSensors from '../LeftBlockSensors/LeftBlockSensors.jsx';
import CenterBlockSensors from '../CenterBlockSensors/CenterBlockSensors.jsx';
import RightBlockSensors from '../RightBlockSensors/RightBlockSensors.jsx';
import { BrowserRouter, Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import styles from "./SensorsPage.module.css";
import RightTopBlock from '../RightTopBlock/RightTopBlock.jsx';
import NewModule from '../NewModule/NewModule.jsx';

export default function SensorsPage({lang, tab, setTab}) {
    const [sensor, setSensor] = useState("");
    const [point, setPoint] = useState("");
    const [selectedModules, setSelectedModules] = useState([]);

  return (

            <div className={styles.sensors_page}>
            <CenterBlockSensors sensor={sensor} setSensor={setSensor} setSelectedModules={setSelectedModules} setPoint={setPoint} lang={lang} selectedModules={selectedModules} setSelectedModules={setSelectedModules}/>
            <LeftBlockSensors sensor={sensor} point={point} lang={lang} setSensor={setSensor} setTab1={setTab}/></div>


  );
}

