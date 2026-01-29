import React, { useState } from "react";
import styles from "./AboutCard.module.css";
import image from '../images/project.png';
import newImage from '../images/newProject.png';
import ContentBlockLine from '../ContentBlockLine/ContentBlockLine.jsx';

export default function AboutCard(props) {


  return (
            <div className={styles.card}>
                <div className={styles.head}>
                    <div className={styles.blockHead}>
                        <img className={styles.log} src={props.img}></img>
                        <p className={styles.header}>{props.header}</p>
                    </div>
                    <button className={styles.btnTo}>... в раздел</button>
                </div>
                <hr className={styles.line}></hr>

                {props.data.map(item => (
                    <div className={styles.blockLine}>
                        <ContentBlockLine header={item.name} content={item.value} />
                    </div>
                ))}

                <div className={styles.headBottom}>
                    <p className={styles.header}>{""}</p>
                    <button className={styles.btnAdd}>Добавить</button>
                </div>

            </div>

  )
}