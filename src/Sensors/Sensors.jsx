import React, { useState } from "react";
import styles from "./Sensors.module.css";
import SensorsLine from "./SensorsLine/SensorsLine.jsx";

export default function Sensors({ lang, sensor, setSensor }) {

  const translations = {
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

  return (
    <div className={styles.sensors}>
      <SensorsLine header={translations.plot1[lang]} data={["1.1", "1.2", "1.3", "1.4", "1.5", "1.6", "1.7", "1.8", "1.9"]} onChange={(content) => setSensor(content)} sensor={sensor} />
      <SensorsLine header={translations.plot2[lang]} data={["2.1", "2.2", "2.3", "2.4", "2.5", "2.6", "2.7", "2.8", "2.9"]} onChange={(content) => setSensor(content)} sensor={sensor} />
      <SensorsLine header={translations.plot3[lang]} data={["3.1", "3.2", "3.3", "3.4", "3.5", "3.6", "3.7", "3.8", "3.9"]} onChange={(content) => setSensor(content)} sensor={sensor} />
      <SensorsLine header={translations.plot4[lang]} data={["4.1", "4.2", "4.3", "4.4", "4.5", "4.6", "4.7", "4.8", "4.9"]} onChange={(content) => setSensor(content)} sensor={sensor} />
      <SensorsLine header={translations.plot5[lang]} data={["5.1", "5.2", "5.3", "5.4", "5.5", "5.6", "5.7", "5.8", "5.9"]} onChange={(content) => setSensor(content)} sensor={sensor} />
      <SensorsLine header={translations.plot6[lang]} data={["6.1", "6.2", "6.3", "6.4", "6.5", "6.6", "6.7", "6.8", "6.9"]} onChange={(content) => setSensor(content)} sensor={sensor} />
    </div>
  )
}