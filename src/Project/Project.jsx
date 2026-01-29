import React, { useState, useCallback, useEffect } from "react";
import { useNavigate, useLocation } from 'react-router-dom';
import styles from "./Project.module.css";
import InfoBlock from '../InfoBlock/InfoBlock.jsx';
import Header from '../Header/Header.jsx';
import PersonalData from '../PersonalData/PersonalData.jsx';
import Organizations from '../Organizations/Organizations.jsx';
import ProjectCardGroup from '../ProjectCardGroup/ProjectCardGroup.jsx';
import ProjectList from '../ProjectList/ProjectList.jsx';
import TabsHorizontal from '../TabsHorizontal/TabsHorizontal.jsx';
import AboutCard from '../AboutCard/AboutCard.jsx';
import SensorsPage from '../SensorsPage/SensorsPage.jsx';
import ContentBlockLine from '../ContentBlockLine/ContentBlockLine.jsx';
import AboutProject from '../AboutProject/AboutProject.jsx';
import Calculations from '../Calculations/Calculations.jsx';
import Calculator8 from '../Calculator8/Calculator8.jsx';
import Calculator10 from '../Calculator10/Calculator10.jsx';
import back from '../images/back.svg';
import NewModule from '../NewModule/NewModule.jsx';

export default function Project(props) {
    const navigate = useNavigate();
    const location = useLocation();

    // Получаем projectId из URL
    const getProjectIdFromUrl = () => {
        const pathParts = location.pathname.split('/');
        const projectIdIndex = pathParts.findIndex(part => part === 'projects') + 1;
        return pathParts[projectIdIndex] || props.id;
    };

    const projectId = getProjectIdFromUrl();

    const [tabData, setTabData] = useState([
        {"id": 1, "text": "О проекте", "path": "about", "add": true},
        {"id": 2, "text": "Расчеты", "path": "calculations", "add": true},
        {"id": 3, "text": "Измерения", "path": "measurements", "add": true},
        {"id": 4, "text": "Модели", "path": "models", "add": true},
        {"id": 5, "text": "Валидация", "path": "validation", "add": true},
        {"id": 6, "text": "Биржа", "path": "exchange", "add": true},
        {"id": 7, "text": "Калькулятор8", "path": "calculator8", "add": false},
        {"id": 8, "text": "Новый модуль", "path": "newModule", "add": false},
        {"id": 9, "text": "Калькулятор10", "path": "calculator10", "add": false},
    ]);

    // Определяем активную вкладку из URL
    const getActiveTabFromUrl = () => {
        const path = location.pathname;
        if (path.includes('/calculations')) return 2;
        if (path.includes('/measurements')) return 3;
        if (path.includes('/models')) return 4;
        if (path.includes('/validation')) return 5;
        if (path.includes('/exchange')) return 6;
        if (path.includes('/calculator8')) return 7;
        if (path.includes('/newModule')) return 8;
        if (path.includes('/calculator10')) return 9;
        return 1; // по умолчанию "О проекте"
    };

    const [tab, setTab] = useState(getActiveTabFromUrl());

    // Синхронизация при изменении URL
    useEffect(() => {
        setTab(getActiveTabFromUrl());
    }, [location.pathname]);

    const onChange = useCallback((id) => {
        setTab(id);
        localStorage.setItem('currentProjectTab', id);

        // Находим путь для вкладки и переходим
        const tabInfo = tabData.find(t => t.id === id);
        if (tabInfo && projectId) {
            navigate(`/projects/${projectId}/${tabInfo.path}`);
        }
    }, [navigate, projectId, tabData]);

    const data = props.data;

    return (
        <div className={styles.projects}>
            <div className={styles.head}>
                <img className={styles.back} onClick={props.backClick} src={back}></img>
                <p className={styles.name}>{data.name}</p>
                {props.id != 0 && <p className={styles.status}>{data.status == 0 ? "Активный" : "Завершен"}</p>}
            </div>
            <TabsHorizontal
                data={tabData}
                onChange={onChange}
                tab={tab}
                type={1}
            />
            <div className={styles.content}>
                {tab == 1 && <AboutProject id={props.id}/>}
                {tab == 2 && <Calculations id={props.id} setTab={onChange}/>}
                {tab == 3 && <SensorsPage tab={tab} setTab={onChange}/>}
                {tab == 4 && <div>Модели - в разработке</div>}
                {tab == 5 && <div>Валидация - в разработке</div>}
                {tab == 6 && <div>Биржа - в разработке</div>}
                {tab == 7 && <Calculator8 id={props.id}/>}
                {tab == 8 && <NewModule/>}
                {tab == 9 && <Calculator10 id={props.id}/>}
            </div>
        </div>
    );
}