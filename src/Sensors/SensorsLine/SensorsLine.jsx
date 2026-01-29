import React, { useState } from "react";
import styles from "./SensorsLine.module.css";

export default function SensorsLine(props) {
    const data = props.data;
    const onChange = props.onChange;
    const buttons = data.map((content) =>
    <button className={`${styles.btn} ${props.sensor === content ? styles.active : ''}`} onClick={() => onChange(content)}>{"№" + content}</button>
  );
  return (
      <div className={styles.sensors}>
        <p className={styles.header}>{props.header}</p>
        {buttons}
    </div>
  )
}
