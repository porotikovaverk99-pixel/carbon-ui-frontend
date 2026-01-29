import React, { useState, useEffect } from 'react';
import GeoJSONMap from '../Geo/Geo.jsx';
import styles from "./Test.module.css";

const Test = ({ sensor, setSensor }) => {
  const [geoJsonData, setGeoJsonData] = useState(null);
  const [sensorsData, setSensorsData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedId, setSelectedId] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // 1. Получаем границы
        const boundsResponse = await fetch('/rest/v1/bounds');
        if (!boundsResponse.ok) throw new Error('Failed to fetch bounds');
        const bounds = await boundsResponse.json();

        // 2. Получаем данные участков
        const plotsUrl = `/rest/v1/data?minx=${bounds.min_x}&miny=${bounds.min_y}&maxx=${bounds.max_x}&maxy=${bounds.max_y}`;
        const plotsResponse = await fetch(plotsUrl);
        if (!plotsResponse.ok) throw new Error('Failed to fetch plot data');
        const plotsData = await plotsResponse.json();

        // 3. Получаем данные датчиков
        const sensorsUrl = `/rest/v1/points?minx=${bounds.min_x}&miny=${bounds.min_y}&maxx=${bounds.max_x}&maxy=${bounds.max_y}`;
        const sensorsResponse = await fetch(sensorsUrl);
        if (!sensorsResponse.ok) throw new Error('Failed to fetch sensors data');
        const sensorsData = await sensorsResponse.json();

        // 4. Преобразуем данные участков
        const formattedPlotsData = {
          type: "FeatureCollection",
          features: plotsData.features.map((feature, index) => ({
            type: "Feature",
            properties: {
              id: index + 1,
              name: feature.properties.plot_name
            },
            geometry: feature.geometry
          }))
        };

        setGeoJsonData(formattedPlotsData);
        setSensorsData(sensorsData);
        console.log(sensorsData);
      } catch (err) {
        console.error('Error fetching data:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);


   async function handleFeatureClick(spotNumber) {
        try {
            const response = await fetch('/rest/v1/spot/' + spotNumber.toString() + '/module', {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json'
                }
            });

            if (!response.ok) {
                setSensor("");
                return;
            }



            const data = await response.json();

            setSelectedId(data.module_id);

            getModuleData(data.module_id);

        } catch (error) {
            console.error('Ошибка:', error);
            setSensor("");
        }

    };

    async function getModuleData(id) {

        try {
                const response = await fetch('/rest/v1/module/' + id.toString() + '/info', {
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json'
                    }
                });

                if (!response.ok) {
                    setSensor("");
                    return;
                }

                const data = await response.json();
                console.log(data);
                setSensor(data);
            } catch (error) {
                console.error('Ошибка:', error);
                setSensor("");
            }

   }

  if (loading) return <div className={styles.loading}>Загрузка данных...</div>;
  if (error) return <div className={styles.error}>Ошибка: {error}</div>;
  if (!geoJsonData || !sensorsData) return <div className={styles.error}>Данные не загружены</div>;

  return (
    <div className={styles.geo}>
      <GeoJSONMap
        geoJsonData={geoJsonData}
        sensorsData={sensorsData}
        onSensorClick={handleFeatureClick}
        selectedSensorId={selectedId}
      />
    </div>
  );
};

export default Test;