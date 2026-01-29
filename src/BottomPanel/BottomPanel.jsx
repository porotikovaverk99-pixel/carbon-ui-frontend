import React, { useState } from "react";
import styles from "./BottomPanel.module.css";
import logo from '../images/logo.png';
import Tabs from '../Tabs/Tabs.jsx';
import download from '../images/download.png';

export default function BottomPanel(props) {
  return (
      <div className={styles.top_panel}>
          <div className={styles.leftBlock}>
              <p className={styles.topics}>Разделы</p>
              <div className={styles.topicsBlock}>
                  <div className={styles.leftTopicsBlock}>
                      <p className={styles.topic}>О проекте</p>
                      <p className={styles.topic}>Услуги</p>
                      <p className={styles.topic}>Новости</p>
                      <p className={styles.topic}>База знаний</p>
                      <p className={styles.topic}>Обратная связь</p>
                  </div>
                  <div className={styles.rightTopicsBlock}>
                      <p className={styles.topic}>Валидация</p>
                      <p className={styles.topic}>Технологии поглощения</p>
                      <p className={styles.topic}>Новости</p>
                      <p className={styles.topic}>Лаборатории</p>
                      <p className={styles.topic}>Регистрация КП на Госуслугах</p>
                  </div>
              </div>
          </div>
          <div className={styles.rightBlock}>
              <div className={styles.infoBlock}>
                <p className={styles.text}>+7 495 926-45-19</p>
                <p className={styles.text}>carbon.kvantmaster.ru</p>
              </div>
              <img className={styles.logo} src={download}></img>
          </div>
    </div>
  )
}