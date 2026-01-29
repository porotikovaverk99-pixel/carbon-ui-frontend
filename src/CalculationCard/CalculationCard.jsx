import React, { useState } from "react";
import styles from "./CalculationCard.module.css";
import image from '../images/project.png';
import newImage from '../images/calculation.svg';
import ContentBlockLine from '../ContentBlockLine/ContentBlockLine.jsx';
import Table from '../Table/Table.jsx';
import CalcValue from '../CalcValue/CalcValue.jsx';

export default function CalculationCard(props) {

  function cardClick() {
      props.setId(props.id)
      }

  function cardNewClick() {
      props.setId(-1)
      }

  const headers = ['Пул', 'Поступления', 'Потери'];


  return (
        props.new == false ?
            <div className={styles.card} onClick={cardClick} >
                <div className={styles.head}>
                    <p className={styles.header}>{props.name}</p>
                </div>
                <hr className={styles.line}></hr>

                <div className={styles.info}>
                <ContentBlockLine header={"Название"} content={props.desc} />
                <ContentBlockLine header={"Дата создания"} content={props.start.toLocaleDateString('ru-RU')} />
                <ContentBlockLine header={"Климатический проект"} content={props.project} />
                <ContentBlockLine header={"Координаты"} content={props.place} />
                <ContentBlockLine header={"Площадь участка, га"} content={props.sq} />
                <ContentBlockLine header={"Срок, лет"} content={props.age} />
                <ContentBlockLine header={"Поступления, т С"} content={props.in} />
                <ContentBlockLine header={"Потери, т С"} content={props.out} />
                </div>

                <div className={styles.valuesBlock}>
                <div className={styles.values}>
                    <CalcValue header={"Биомасса, С"} plus={4000} minus={2000} />
                    <CalcValue header={"Мортмасса, С"} plus={4000} minus={4000} />
                </div>
                <div className={styles.values}>
                    <CalcValue header={"Подстилка, С"} plus={5000} minus={1000} />
                    <CalcValue header={"Почва, С"} plus={7000} minus={8000} />
                </div>
                </div>

            </div>
            :
            <div className={styles.new_card} onClick={cardNewClick}>
                <img className={styles.newImage} src={newImage} alt="image" />
                <div className={styles.add_group}>
                    <p className={styles.plus}>+</p>
                    <button className={styles.add}>Добавить расчет</button>
                </div>
            </div>

  )
}