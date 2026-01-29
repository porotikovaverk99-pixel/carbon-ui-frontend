import React, { useState } from "react";
import styles from "./ProjectCard.module.css";
import image from '../images/project.svg';
import newImage from '../images/newProject.svg';

export default function ProjectCard(props) {

  function cardClick() {
      props.setId(props.id)
      }

  function cardClick1() {
      props.setId(0);
      }

  return (
        props.new == false ?
            <div className={styles.card} onClick={cardClick} >
                <p className={styles.header}>{props.name}</p>
                <p className={styles.status}>{props.status == 0 ? "Активный" : "Неактивный"}</p>
                <p className={styles.text}>{props.eq + " экв./ед"}</p>
                <p className={styles.text}>{props.region}</p>
                <p className={styles.text}>{props.place}</p>
                <img className={styles.image} src={image} alt="image" />
                <div className={styles.measureGroup}>
                    <div className={styles.measure}>
                        <div className={styles.measureTop}>
                            <p className={styles.measureHeader}>CO2</p>
                        </div>
                        <div className={styles.measureBottom}>
                            <p className={styles.measureText}>100</p>
                        </div>
                    </div>
                    <div className={styles.measure}>
                        <div className={styles.measureTop}>
                            <p className={styles.measureHeader}>CH4</p>
                        </div>
                        <div className={styles.measureBottom}>
                            <p className={styles.measureText}>100</p>
                        </div>
                    </div>
                    <div className={styles.measure}>
                        <div className={styles.measureTop}>
                            <p className={styles.measureHeader}>NO2</p>
                        </div>
                        <div className={styles.measureBottom}>
                            <p className={styles.measureText}>100</p>
                        </div>
                    </div>
                </div>
            </div>
            :
            <div className={styles.cardNew} onClick={cardClick1}>
                <img className={styles.newImage} src={newImage} alt="image" />

                <div className={styles.add_group}>
                    <p className={styles.plus}>+</p>
                    <button className={styles.add}>Добавить проект</button>
                </div>
            </div>

  )
}