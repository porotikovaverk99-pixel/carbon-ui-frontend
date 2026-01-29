import React from "react";
import styles from "./AboutProject.module.css";
import AboutCard from '../AboutCard/AboutCard.jsx';
import Table from '../Table/Table.jsx';
import img1 from '../images/sv.svg';
import img2 from '../images/map.svg';
import img3 from '../images/mark.svg';
import img4 from '../images/diploma.svg';
import img5 from '../images/calc.svg';
import img6 from '../images/legal.svg';
import img7 from '../images/doc.svg';

export default function AboutProject(props) {

  const headers = ['Документ', 'Файл', 'Дата изменения'];

  // Данные для обычного режима
  const normalData = [
    { col1: 'Право собственности', col2: 'pravo_1', col3: '07.08.2025' },
    { col1: 'Регистрация проекта', col2: 'photo_2025-03-19_10-55-14', col3: '07.08.2025' },
    { col1: 'Валидация', col2: '1746603683923', col3: '07.08.2025' },
  ];

  // Данные для пустого режима (когда props.id = 0)
  const emptyData = [];

  // Определяем, какие данные использовать
  const tableData = props.id === 0 ? emptyData : normalData;

  // Функция для получения данных карточек в зависимости от режима
  const getCardData = (defaultData) => {
    if (props.id === 0) {
      // Возвращаем все поля со значением "-"
      return defaultData.map(item => ({
        ...item,
        value: "-"
      }));
    }
    return defaultData;
  };

  return (
    <div className={styles.cards}>
      {/* === ВСЕ КАРТОЧКИ В ОДНОМ КОНТЕЙНЕРЕ === */}
      <div className={styles.cardsGrid}>
        <AboutCard header={"Общие сведения"} img={img1} data={getCardData([
          {name: "ОКВЭД", value: "1.10"},
          {name: "Категория", value: "увеличение поглощения"},
          {name: "Тип мероприятий", value: "лесоразведение"},
          {name: "Технологии", value: "обработка, травосмеси"},
          {name: "Срок реализации", value: "2026 - 2031"},
          {name: "Углеродные единицы", value: "687"}
        ])}/>

        <AboutCard header={"Место реализации"} img={img2} data={getCardData([
          {name: "Регион", value: "Москва"},
          {name: "Район", value: "Московская область"},
          {name: "Кадастровый №", value: "38:0050.0000"},
          {name: "Координаты", value: "45:00909099; 45:98090088"},
          {name: "Цифровая модель", value: "модель"}
        ])}/>

        <AboutCard header={"Валидация"} img={img3} data={getCardData([
          {name: "Статус", value: "Активный"},
          {name: "Дата", value: "01.05.2026"},
          {name: "Организация", value: "KEPT"},
          {name: "Аккредитация", value: "45 № 39902"}
        ])}/>

        <AboutCard header={"Верификация"} img={img4} data={getCardData([
          {name: "Статус", value: "ожидание"},
          {name: "Дата", value: "ожидание"},
          {name: "Организация", value: "KEPT"},
          {name: "Аккредитация", value: "45 № 39902"}
        ])}/>

        <AboutCard header={"Расчеты и модели"} img={img5} data={getCardData([
          {name: "Приказ 371", value: "Приказ"},
          {name: "ROTHS", value: "ROTHS"},
          {name: "DNDC", value: "DNDC"}
        ])}/>

        <AboutCard header={"Измерения"} img={img6} data={getCardData([
          {name: "Наземная биомасса", value: "взвешивание, ДЗЗ"},
          {name: "Подземная биомасса", value: "-"},
          {name: "Органическое вещество почв", value: "-"},
          {name: "Автотрофное дыхание", value: "+"},
          {name: "Состав почвы", value: "+"}
        ])}/>

      </div>

      {/* === ТАБЛИЦА — ОТДЕЛЬНЫЙ БЛОК В НИЖНЕЙ ЧАСТИ === */}
      {/* Показываем таблицу только если props.id !== 0 */}
      {props.id !== 0 && (
        <div className={styles.card}>
          <div className={styles.head}>
            <div className={styles.blockHead}>
              <img className={styles.log} src={img7} alt="Документы"></img>
              <p className={styles.header}>Документы</p>
            </div>
          </div>
          <hr className={styles.line} />
          <Table headers={headers} data={tableData} />

          <div className={styles.headBottom}>
            <p className={styles.header}></p>
            <button className={styles.btnAdd}>Добавить</button>
          </div>
        </div>
      )}
    </div>
  );
}