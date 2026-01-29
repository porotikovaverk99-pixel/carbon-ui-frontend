import React from "react";
import { useNavigate, useLocation } from 'react-router-dom';
import styles from "./RightBlockPersonalAccount.module.css";
import InfoBlock from '../InfoBlock/InfoBlock.jsx';
import Header from '../Header/Header.jsx';
import PersonalData from '../PersonalData/PersonalData.jsx';
import Organizations from '../Organizations/Organizations.jsx';
import Projects from '../Projects/Projects.jsx';

import Project from '../Project/Project.jsx';

export default function RightBlockPersonalAccount({ lang, tab }) {
    const navigate = useNavigate();
    const location = useLocation();

    // Если URL содержит /projects/ID, показываем компонент Project
    if (location.pathname.match(/\/projects\/\d+/)) {
        const pathParts = location.pathname.split('/');
        const projectId = parseInt(pathParts[2]);

        const handleBack = () => {
            navigate('/projects');
        };

        const data = [
            {id: 0, name: "Создание климатического проекта", status: 0, eq: 100, region: "11.11.1111", place: "Калужская область", temp: 10, start: new Date("2020-01-26"), end: null, co2: 100, ch4: 100, no2: 100},
            {id: 1, name: "Климатический проект 1", status: 0, eq: 100, region: "11.11.1111", place: "Калужская область", temp: 10, start: new Date("2020-01-26"), end: null, co2: 100, ch4: 100, no2: 100},
            {id: 2, name: "Климатический проект 2", status: 0, eq: 100, region: "22.22.2222", place: "Московская область", temp: 20, start: new Date("2021-11-04"), end: null, co2: 100, ch4: 100, no2: 100},
            {id: 3, name: "Климатический проект 3", status: 0, eq: 100, region: "33.33.3333", place: "Кировская область", temp: 22, start: new Date("2022-03-20"), end: null, co2: 100, ch4: 100, no2: 100},
            {id: 4, name: "Климатический проект 4", status: 0, eq: 100, region: "44.44.4444", place: "Тульская область", temp: 25, start: new Date("2023-09-30"), end: null, co2: 100, ch4: 100, no2: 100},
            {id: 5, name: "Климатический проект 5", status: 0, eq: 100, region: "55.55.5555", place: "Рязанская область", temp: 12, start: new Date("2022-01-01"), end: null,co2: 100, ch4: 100, no2: 100},
            {id: 6, name: "Климатический проект 6", status: 1, eq: 100, region: "66.66.6666", place: "Владимирская область", temp: 16, start: new Date("2020-01-01"), end: new Date("2025-01-10"), co2: 100, ch4: 100, no2: 100}
        ];

        const project = data.find(p => p.id === projectId);

        if (!project) {
            return <div>Проект не найден</div>;
        }

        return <Project id={projectId} backClick={handleBack} data={project} />;
    }

    // Оригинальная логика
    return (
        <div className={styles.right_block}>
            {tab === "projects" ? (
                <Projects/>
            ) : (
                <InfoBlock>

                    {tab === "organizations" && <div><Header>Организации и ИП</Header><Organizations/></div>}
                    {tab === "personalData" && <div><Header>Личные данные</Header><PersonalData/></div>}
                </InfoBlock>
            )}
        </div>
    );
}