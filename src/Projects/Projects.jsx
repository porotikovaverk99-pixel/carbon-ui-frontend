import React, { useState, useCallback, useEffect } from "react";
import { useParams, useNavigate, Routes, Route, Outlet } from "react-router-dom";
import styles from "./Projects.module.css";
import InfoBlock from '../InfoBlock/InfoBlock.jsx';
import Header from '../Header/Header.jsx';
import PersonalData from '../PersonalData/PersonalData.jsx';
import Organizations from '../Organizations/Organizations.jsx';
import ProjectCardGroup from '../ProjectCardGroup/ProjectCardGroup.jsx';
import ProjectList from '../ProjectList/ProjectList.jsx';
import Project from '../Project/Project.jsx';
import TabsHorizontal from '../TabsHorizontal/TabsHorizontal.jsx';

export default function Projects({ lang }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const [tabData, setTabData] = useState([{"id": 1, "text": "Карточки"}, {"id": 2, "text": "Список"}]);
  const [tab, setTab] = useState(1);

  const onChange = useCallback((id) => {
    setTab(id);
    localStorage.setItem('currentProjectTab', id);
  }, []);

  const data = [
      {id: 0, name: "Создание климатического проекта", status: 0, eq: 0, region: "66.66.6666", place: "Владимирская область", temp: 16, start: new Date("2020-01-01"), end: new Date("2025-01-10"), co2: 100, ch4: 100, no2: 100},
    {id: 1, name: "Климатический проект 1", status: 0, eq: 100, region: "11.11.1111", place: "Калужская область", temp: 10, start: new Date("2020-01-26"), end: null, co2: 100, ch4: 100, no2: 100},
    {id: 2, name: "Климатический проект 2", status: 0, eq: 100, region: "22.22.2222", place: "Московская область", temp: 20, start: new Date("2021-11-04"), end: null, co2: 100, ch4: 100, no2: 100},
    {id: 3, name: "Климатический проект 3", status: 0, eq: 100, region: "33.33.3333", place: "Кировская область", temp: 22, start: new Date("2022-03-20"), end: null, co2: 100, ch4: 100, no2: 100},
    {id: 4, name: "Климатический проект 4", status: 0, eq: 100, region: "44.44.4444", place: "Тульская область", temp: 25, start: new Date("2023-09-30"), end: null, co2: 100, ch4: 100, no2: 100},
    {id: 5, name: "Климатический проект 5", status: 0, eq: 100, region: "55.55.5555", place: "Рязанская область", temp: 12, start: new Date("2022-01-01"), end: null,co2: 100, ch4: 100, no2: 100},
    {id: 6, name: "Климатический проект 6", status: 1, eq: 100, region: "66.66.6666", place: "Владимирская область", temp: 16, start: new Date("2020-01-01"), end: new Date("2025-01-10"), co2: 100, ch4: 100, no2: 100}
  ];

  const handleProjectClick = (projectId) => {
    navigate(`/projects/${projectId}`);
  };

  const handleBack = () => {
    navigate('/projects');
  };

  // Находим данные проекта если есть id
  const projectData = id ? data.find(item => item.id === parseInt(id)) : null;

  return (
    <div className={styles.projects}>
      {!id ? (
        // Список проектов
        <>
          <div className={styles.tabs}>
            <TabsHorizontal
              data={tabData}
              onChange={onChange}
              tab={tab}
            />
          </div>

          {tab === 1 && <ProjectCardGroup type={0} data={data} setId={handleProjectClick} />}
          {tab === 2 && <ProjectList data={data} setId={handleProjectClick} />}
        </>
      ) : (
        // Детальная страница проекта с вложенными маршрутами
        projectData ? (
          <Routes>
            <Route
              path="/"
              element={
                <Project
                  id={id}
                  backClick={handleBack}
                  data={projectData}
                />
              }
            />
            <Route path="/calculation/*" element={<Outlet />} />
          </Routes>
        ) : (
          <Routes>
            <Route
              path="/"
              element={
                <Project
                  id={0}
                  backClick={handleBack}
                  data={projectData}
                />
              }
            />
            <Route path="/calculation/*" element={<Outlet />} />
          </Routes>
        )
      )}
    </div>
  );
}