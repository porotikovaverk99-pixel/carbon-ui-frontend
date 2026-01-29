import React, { useState, useEffect } from "react";
import styles from "./RightBottomBlock.module.css";
import InfoBlock from '../InfoBlock/InfoBlock.jsx';
import ContentBlock from '../ContentBlock/ContentBlock.jsx';
import ContentBlockLine from '../ContentBlockLine/ContentBlockLine.jsx';
import Header from '../Header/Header.jsx';
import AverageBlock from '../AverageBlock/AverageBlock.jsx';

export default function RightBottomBlock({lang}) {

  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // **ВНИМАНИЕ: Только для разработки!  Не используйте это в production!**
        const authToken = 'ey'; // Фиктивный токен
        // const authToken = localStorage.getItem('authTokenKey'); //  Раскомментируйте, когда получите реальный токен

        // Проверяем на наличие токена (даже фиктивного)
        if (!authToken) {
          setError('Ошибка: Токен авторизации отсутствует. Пожалуйста, авторизуйтесь.');
          setLoading(false);
          return;
        }

        const response = await fetch('/rest/v1/enviroment?id=1', {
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
        alert(err.message);
        setData(null);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  var content = <div></div>;

  if (loading) {
    content = <div>Загрузка данных...</div>;
  } else if (error) {
    content = <div>Ошибка: {error}</div>;
  } else if (!data) {
    content = <div>Данные не найдены.</div>;
  } else {

      content = <AverageBlock data={data}/>;

  }

  return (
      <div className={styles.right_bottom_block}>
          <InfoBlock>
              <Header>{lang === "ru" ? "Средние показатели" : "Average values"}</Header>
              {content}
          </InfoBlock>
      </div>
  )
}