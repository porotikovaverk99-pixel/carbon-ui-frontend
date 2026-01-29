import React, { useState } from "react";
import styles from "./RightBlock.module.css";
import InfoBlock from '../InfoBlock/InfoBlock.jsx';
import ContentBlock from '../ContentBlock/ContentBlock.jsx';
import ContentBlockLine from '../ContentBlockLine/ContentBlockLine.jsx';
import Header from '../Header/Header.jsx';
import RightTopBlock from '../RightTopBlock/RightTopBlock.jsx';
import RightBottomBlock from '../RightBottomBlock/RightBottomBlock.jsx';

export default function RightBlock({lang}) {
  return (
      <div className={styles.right_block}>
        <RightTopBlock lang={lang}/>
        <RightBottomBlock lang={lang}/>
    </div>
  )
}