import React, { useState, useEffect } from "react";
import styles from "./MainLeftBlock.module.css";
import InfoBlock from '../InfoBlock/InfoBlock.jsx';
import ContentBlock from '../ContentBlock/ContentBlock.jsx';
import Header from '../Header/Header.jsx';

export default function MainLeftBlock({ lang }) {

    const [data, setData] = useState(null);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const authToken = 'ey';

                if (!authToken) {
                    setError('Ошибка: Токен авторизации отсутствует. Пожалуйста, авторизуйтесь.');
                    setLoading(false);
                    return;
                }

                const response = await fetch('/rest/v1/polygons?id=1', {
                    method: 'GET',
                    headers: {
                        'Authorization': `Bearer ${authToken}`,
                        'Content-Type': 'application/json'
                    },
                });

                if (!response.ok) {
                    console.log(response.status);
                    let errorMessage = `Ошибка HTTP: ${response.status} - ${response.statusText}`;
                    try {
                        const errorData = await response.json();
                        if (errorData.message) {
                            errorMessage += `. Сообщение: ${errorData.message}`;
                        }
                        if (errorData.code) {
                            errorMessage += `. Код ошибки: ${errorData.code}`;
                        }
                    } catch (jsonError) {
                        console.error("Не удалось распарсить JSON ошибки:", jsonError);
                    }
                    throw new Error(errorMessage);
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
        content = <div>Загрузка данных...</div>;
    } else if (error) {
        content = <div>Ошибка: {error}</div>;
    } else if (!data) { // Возвращаемся к оригинальной проверке
        content = <div>Данные не найдены.</div>;
    } else {

        const translations = {
            "geography": {
                ru: "Географические координаты",
                en: "Geographic coordinates"
            },
            "area": {
                ru: "Площадь, (га)",
                en: "Area, (ha)"
            },
            "status": {
                ru: "Статус",
                en: "Status"
            },
            "relief": {
                ru: "Рельеф",
                en: "Relief"
            },
            "landscapeType": {
                ru: "Тип ландшафта",
                en: "Landscape Type"
            },
            "landscapeClass": {
                ru: "Класс ладшафта",
                en: "Landscape Class"
            },
            "vegetationType": {
                ru: "Тип растительности",
                en: "Vegetation Type"
            },
            "soilType": {
                ru: "Тип почвы",
                en: "Soil Type"
            },
            "avgTemperature": {
                ru: "Среднесуточные температуры",
                en: "Average Daily Temperatures"
            },
            "avgHumidity": {
                ru: "Среднегодовая влажность воздуха",
                en: "Average Annual Air Humidity"
            },
            "annualPrecipitation": {
                ru: "Годовое кол-во осадков и хар-ки сезонного хода",
                en: "Annual Precipitation and Seasonal Patterns"
            },
            "geographyContent": {
                ru: "54°90’’N 34°99’’E",
                en: "54°90’’N 34°99’’E"
            },
            "reliefContent": {
                ru: "Высота 110-130 м над уровнем моря, перепад 20 м",
                en: "Altitude 110-130 m above sea level, elevation difference of 20 m"
            },
            "landscapeTypeContent": {
                ru: "Природно-антропогенный, равнинный, низменный",
                en: "Natural-anthropogenic, flat, lowland"
            },
            "landscapeClassContent": {
                ru: "Бореальный, семигумидный, гумидный",
                en: "Boreal, semi-humid, humid"
            },
            "vegetationTypeContent": {
                ru: "Луговая, болотная, водная, культурная, лесная",
                en: "Meadow, marsh, aquatic, cultivated, forest"
            },
            "soilTypeContent": {
                ru: "Дерново-подзолистая",
                en: "Podzolic"
            },
            "avgTemperatureContent": {
                ru: "+8.9° C, ночью +2.0°C",
                en: "+8.9° C, at night +2.0°C"
            },
            "avgHumidityContent": {
                ru: "76 %",
                en: "76 %"
            },
            "annualPrecipitationContent": {
                ru: "около 700 мм",
                en: "about 700 mm"
            },
        };

        content = (
            <div>
                <ContentBlock header={translations.geography[lang]} content={translations.geographyContent[lang]} />
                <ContentBlock header={translations.area[lang]} content={data.data == null ? "." : data.data[0].description.area_ha.value.ru} />
                <ContentBlock header={translations.status[lang]} content={data.data == null ? "." : data.data[0].description.status.value.ru} />
                <ContentBlock header={translations.relief[lang]} content={translations.reliefContent[lang]} />
                <ContentBlock header={translations.landscapeType[lang]} content={translations.landscapeTypeContent[lang]} />
                <ContentBlock header={translations.landscapeClass[lang]} content={translations.landscapeClassContent[lang]} />
                <ContentBlock header={translations.vegetationType[lang]} content={translations.vegetationTypeContent[lang]} />
                <ContentBlock header={translations.soilType[lang]} content={translations.soilTypeContent[lang]} />
                <ContentBlock header={translations.avgTemperature[lang]} content={translations.avgTemperatureContent[lang]} />
                <ContentBlock header={translations.avgHumidity[lang]} content={translations.avgHumidityContent[lang]} />
                <ContentBlock header={translations.annualPrecipitation[lang]} content={translations.annualPrecipitationContent[lang]} />
            </div>
        );
    }

    return (
        <div className={styles.main_left_block}>
            <InfoBlock>
                <Header>{lang === "ru" ? "Карбоновый полигон Покровский" : "Pokrovsky Carbon Polygon"}</Header>
                {content}
            </InfoBlock>
        </div>
    );
}