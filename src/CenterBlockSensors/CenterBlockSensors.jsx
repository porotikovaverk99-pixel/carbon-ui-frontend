import React, { useState } from "react";
import styles from "./CenterBlockSensors.module.css";
import CenterTopBlockSensors from '../CenterTopBlockSensors/CenterTopBlockSensors.jsx';
import CenterBottomBlockSensors from '../CenterBottomBlockSensors/CenterBottomBlockSensors.jsx';

export default function CenterBlockSensors(props) {
  return (
      <div className={styles.center_block_sensors}>
        <CenterTopBlockSensors lang={props.lang} sensor={props.sensor} setSensor={props.setSensor} setPoint={props.setPoint} selectedModules={props.selectedModules} setSelectedModules={props.setSelectedModules}/>
        <CenterBottomBlockSensors sensor={props.sensor} lang={props.lang} selectedModules={props.selectedModules} setSelectedModules={props.setSelectedModules}/>
    </div>
  )
}