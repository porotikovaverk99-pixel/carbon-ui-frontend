import React, { useState, useEffect } from "react";
import styles from "./RightTopBlock.module.css";
import InfoBlock from '../InfoBlock/InfoBlock.jsx';
import ContentBlock from '../ContentBlock/ContentBlock.jsx';
import ContentBlockLine from '../ContentBlockLine/ContentBlockLine.jsx';
import Header from '../Header/Header.jsx';
import weather from '../images/weather.jpg';

export default function RightTopBlock({ lang }) {

  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    // Устанавливаем интервал для обновления времени каждую минуту
    const intervalId = setInterval(() => {
      setCurrentTime(new Date()); // Обновляем состояние каждую минуту
    }, 60000); // 60000 миллисекунд = 1 минута

    // Функция, которая будет вызвана при размонтировании компонента
    return () => {
      clearInterval(intervalId); // Очищаем интервал, чтобы избежать утечек памяти
    };
  }, []); // Пустой массив зависимостей означает, что useEffect выполнится только при монтировании и размонтировании

  const locale = lang === 'ru' ? 'ru-RU' : 'en-US'; // Определяем локаль в зависимости от языка

  const formatter = new Intl.DateTimeFormat(locale, { // Используем переменную locale
    weekday: 'short',
    day: 'numeric',
    month: 'long',
    hour: 'numeric',
    minute: 'numeric',
  });

  let formattedDate = formatter.format(currentTime);

  const translations = {
    "KalugaRegion": {
      ru: "Калужская область",
      en: "Kaluga Region"
    },
    "feelsLike": {
      ru: "По ощущению",
      en: "Feels Like"
    },
    "wind": {
      ru: "Ветер",
      en: "Wind"
    },
    "humidity": {
      ru: "Влажность",
      en: "Humidity"
    },
    "cloudiness": {
      ru: "Облачность",
      en: "Cloudiness"
    },
    "precipitation": {
      ru: "Осадки",
      en: "Precipitation"
    },
    "pressure": {
      ru: "Давление",
      en: "Pressure"
    },
    "west": {
      ru: "западный",
      en: "west"
    },
    "north": {
      ru: "северный",
      en: "north"
    },
    "east": {
      ru: "восточный",
      en: "east"
    },
    "south": {
      ru: "южный",
      en: "south"
    },
    "loadingData":{
      ru: "Загрузка данных...",
      en: "Loading data..."
    },
    "DataNotFound": {
      ru: "Данные не найдены.",
      en: "Data not found."
    },
    "error": {
      ru: "Ошибка",
      en: "Error"
    },
    "kmh": {
      ru: " км/ч",
      en: " km/h"
    },
    "mm": {
      ru: " мм",
      en: " mm"
    },
    "mb": {
      ru: " мб",
      en: " mb"
    }
  };

  formattedDate = formattedDate.replace(/^(\S)/, (match) => match.toUpperCase()) // Заглавная буква дня недели
    .replace(/(\s[а-я]+)\s/, '$1, ')
    .replace(' в', ' ');

  useEffect(() => {
    const fetchData = async () => {
      try {
        // **ВНИМАНИЕ: Только для разработки!  Не используйте это в production!**
        const authToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c.'; // Фиктивный токен
        // const authToken = localStorage.getItem('authTokenKey'); //  Раскомментируйте, когда получите реальный токен

        // Проверяем на наличие токена (даже фиктивного)
        if (!authToken) {
          setError('Ошибка: Токен авторизации отсутствует. Пожалуйста, авторизуйтесь.');
          setLoading(false);
          return;
        }

        const response = await fetch('/rest/v1/weather/1', {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${authToken}`,
            'Content-Type': 'application/json'
          },
        });

        if (!response.ok) {
          throw new Error(`Ошибка HTTP: ${response.status}`);
        }

        const data = await response.json();
        setData(data);
        setError(null);
      } catch (err) {
        setError(`Ошибка при получении данных: ${err.message}`);
        setData(null);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  let content;

  if (loading) {
    content = <div>{translations.loadingData[lang]}</div>;
  }

  if (error) {
    content = <div>{translations.error[lang]}: {error}</div>;
  }

  if (!data) {
    if (!loading) {
      content = <div>{translations.DataNotFound[lang]}</div>;
    }
  }
  else {
    let wind_dir = "";
    if (data.wind_dir == "W") {
      wind_dir = translations.west[lang];
    }
    else if (data.wind_dir == "NE") {
      wind_dir = translations.north[lang];
    }
    else if (data.wind_dir == "E") {
      wind_dir = translations.east[lang];
    }
    else if (data.wind_dir == "S") {
      wind_dir = translations.south[lang];
    }
    content =
      <div>
        <div className={styles.block_temperature}>
          <p className={styles.value_temperature}>{data.temp_c + "°"}</p>
          { /*<img src={data.current.condition.icon} alt="weather"/> */}
          { /*<p className={styles.desc_temperature}>{data.current.condition.text}</p> */}
        </div>
        <ContentBlockLine header={translations.feelsLike[lang]} content={data.dewpoint_c + "°"} />
        <ContentBlockLine header={translations.wind[lang]} content={data.wind_kph.toFixed(2) + translations.kmh[lang] + ", " + wind_dir} />
        <ContentBlockLine header={translations.humidity[lang]} content={data.humidity + "%"} />
        <ContentBlockLine header={translations.cloudiness[lang]} content={data.cloud + "%"} />
        <ContentBlockLine header={translations.precipitation[lang]} content={data.precip_mm + translations.mm[lang]} />
        <ContentBlockLine header={translations.pressure[lang]} content={data.pressure_mb + translations.mb[lang]} />
      </div>
  }


  return (
    <div className={styles.right_top_block}>
      <InfoBlock>
        <Header>{translations.KalugaRegion[lang]}</Header>
        <p className={styles.block_date}>{formattedDate}</p>
        {content}
      </InfoBlock>
    </div>
  )
}