import React from "react";
import styles from "./ProjectCardGroup.module.css";
import ProjectCard from '../ProjectCard/ProjectCard.jsx';
import CalculationCard from '../CalculationCard/CalculationCard.jsx';

export default function ProjectCardGroup(props) {
    const data = props.data;

    return (
        <div className={styles.container}>
            {/* 🔥 Адаптивная сетка */}
            <div className={props.type === 0 ? styles.cardsGrid : styles.cardsGrid1}>

                {/* Фиксированная карточка "Добавить" — всегда первая */}
                <div className={props.type === 0 ? styles.staticCard : styles.staticCard1}>
                    {props.type === 0 && <ProjectCard new={true} setId={props.setId} />}
                    {props.type === 1 && <CalculationCard new={true} setId={props.setId} />}
                </div>

                {/* Все карточки данных — отображаем все, без ограничений */}
                {data.map((item, index) => (
                    item.id != 0 && (
                    <div
                        key={item.id} // ✅ Убрано currentIndex из ключа — не нужно
                        className={props.type === 0 ? styles.cardWrapper : styles.cardWrapper1}
                    >
                        {props.type === 0 && (
                            <ProjectCard
                                id={item.id}
                                name={item.name}
                                status={item.status}
                                eq={item.eq}
                                region={item.region}
                                place={item.place}
                                new={false}
                                setId={props.setId}
                            />
                        )}
                        {props.type === 1 && (
                            <CalculationCard
                                id={item.id}
                                name={item.name}
                                desc={item.desc}
                                start={item.start}
                                project={item.project}
                                sq={item.sq}
                                age={item.age}
                                in={item.in}
                                out={item.out}
                                dataTable={item.tableData}
                                place={item.place}
                                new={false}
                                setId={props.setId}
                            />
                        )}
                    </div>)
                ))}

            </div>

            {/* 🚫 Навигация скрыта через CSS, но если захочешь удалить — просто закомментируй */}
            {/* <div className={styles.navigation}> ... </div> */}
        </div>
    );
}