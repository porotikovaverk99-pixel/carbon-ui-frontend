import React, { useState } from "react";
import styles from "./CenterBlock.module.css";
import InfoBlock from '../InfoBlock/InfoBlock.jsx';
import ContentBlock from '../ContentBlock/ContentBlock.jsx';
import Header from '../Header/Header.jsx';

export default function CentertBlock() {
  return (
      <div className={styles.center_block}>
    <iframe className={styles.gis} src="https://carbonpolygon.nextgis.com/resource/1/display?panel=none"></iframe>
    </div>
  )
}