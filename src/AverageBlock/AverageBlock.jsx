import React, { useState } from "react";
import styles from "./AverageBlock.module.css";
import AverageValue from "./AverageValue/AverageValue.jsx";

export default function AverageBlock({data}) {
  return (
      <div className={styles.average_block}>
        <AverageValue header={"CO2"} content={data['co2'].toFixed(2)}/>
        <AverageValue header={"CH4"} content={data['ch4'].toFixed(2)}/>
        <AverageValue header={"Soil Temp"} content={data['temperature'].toFixed(2)}/>
        <AverageValue header={"Soil Humidity"} content={data['humidity'].toFixed(2)}/>
    </div>
  )
}
