import React, { useState, useEffect, useRef, useCallback } from "react";
import styles from "./ModuleCreationRight.module.css";
import Cookies from 'js-cookie';
import not_found from '../images/not_found.svg';
import { Diagram } from '../scrlib.js';
import bottom from '../images/bottom.svg';
import top from '../images/top.svg';
import Input from '../Input/Input.jsx';
import { useNavigate, useLocation } from 'react-router-dom';

// Константы для фильтров
const TIME_RANGE_OPTIONS = [
    { value: 'all', label: 'За все время' },
  { value: '1hour', label: 'За 1 час' },
  { value: '1day', label: 'За сегодня' },
  { value: '7days', label: 'За неделю' },
  { value: '3months', label: 'За квартал' },
  { value: '1year', label: 'За год' },
  //{ value: 'custom', label: 'Произвольный' }
];

// Обновленные опции параметров
const PARAMETER_OPTIONS = [
  { value: 'breath', label: 'Дыхание почвы' },
  { value: 'co2_flux', label: 'Поток CO₂' },
  { value: 'air_temp', label: 'Температура воздуха' },
  { value: 'ground_temp', label: 'Температура почвы' },
  { value: 'air_humidity', label: 'Влажность воздуха' },
  { value: 'ground_humidity', label: 'Влажность почвы' }
];

// Единицы измерения для каждой метрики
const PARAMETER_UNITS = {
  breath: 'ml',
  co2_flux: 'ppm',
  air_temp: '°C',
  ground_temp: '°C',
  air_humidity: '%',
  ground_humidity: '%'
};

const formatDateForAPI = (dateString) => {
  if (!dateString) return '';
  const date = new Date(dateString);
  return date.toISOString().slice(0, 19).replace('T', ' ');
};

export default function ModuleCreationRight({ item, selectedModules, setSelectedModules }) {
  // Состояния
  const [filters, setFilters] = useState({
    timeRange: 'all',
    parameter: 'breath',
    startTime: '',
    endTime: '',
    moduleId: item?.id?.toString() || '',
    spotId: '',
    polygonId: ''
  });

  const [chartData, setChartData] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [expandedSections, setExpandedSections] = useState({
    parameters: true,
    time: true,
    modules: true,
    spots: false,
    polygons: false
  });

  const [availableSpots, setAvailableSpots] = useState([]);
  const [availablePolygons, setAvailablePolygons] = useState([]);
  const [availableModules, setAvailableModules] = useState([]);

  const diagramInstance = useRef(null);
  const chartContainerRef = useRef(null);
  const resizeTimeoutRef = useRef(null);
  const dataFetchTimeoutRef = useRef(null);
  const accessToken = Cookies.get('access_token');

  const getTimeRangeDates = useCallback((range) => {
    const now = new Date();
    let start = new Date();

    switch (range) {
        case '1hour':
            start.setHours(now.getHours() - 1);
            break;
        case '1day':
            start.setDate(now.getDate() - 1);
            break;
        case '7days':
            start.setDate(now.getDate() - 7);
            break;
        case '3months':
            start.setMonth(now.getMonth() - 3);
            break;
        case '1year':
            start.setFullYear(now.getFullYear() - 1);
            break;
        default: // 'all'
            return { start: null, end: null };
    }

    return {
        start: formatDateForAPI(start),
        end: formatDateForAPI(now)
    };
}, []);

  // Функция для расчета значения метрики на основе выбранного параметра
  const calculateMetricValue = (item, parameter) => {
    switch (parameter) {
      case 'breath':
        return item.breath; // Дыхание почвы

      case 'co2_flux':
        // Поток CO₂ = разница между конечным и начальным значением CO₂
        return item.co2_end_value - item.co2_start_value;

      case 'air_temp':
        // Температура воздуха
        return item.temperature_sum_avg;

      case 'ground_temp':
        // Температура почвы
        return item.ground_temp_avg;

      case 'air_humidity':
        // Влажность воздуха - если нет прямого поля, можно использовать temperature_sum_avg или другое
        // В данном случае используем temperature_sum_avg как пример, нужно уточнить какое поле соответствует
        return item.temperature_sum_avg;

      case 'ground_humidity':
        // Влажность почвы
        return item.ground_hum_avg;

      default:
        return 0;
    }
  };

  // Загрузка данных с фильтрами
  const fetchEnvironmentData = useCallback(async (currentFilters, modules) => {
    setIsLoading(true);
    try {
      const params = new URLSearchParams();

      // Добавляем временные фильтры
      if (currentFilters.timeRange === 'custom') {
        if (currentFilters.startTime) {
          params.append('start_time', formatDateForAPI(currentFilters.startTime));
        }
        if (currentFilters.endTime) {
          params.append('end_time', formatDateForAPI(currentFilters.endTime));
        }
      } else {
        const { start, end } = getTimeRangeDates(currentFilters.timeRange);
        if (start) params.append('start_time', start);
        if (end) params.append('end_time', end);
      }

      // Добавляем ID фильтры
      const modulesString = modules.map(id => id.toString()).join(',');
      console.log("filterModules:", modulesString);
      params.append('module_ids', modulesString);

      if (currentFilters.spotId) {
        params.append('spot_ids', currentFilters.spotId);
      }

      if (currentFilters.polygonId) {
        params.append('polygon_ids', currentFilters.polygonId);
      }

      console.log('Fetching environment data with params:', params.toString());
      console.log('Selected parameter:', currentFilters.parameter);

      const response = await fetch(`/rest/v1/enviroment/data?${params.toString()}`, {
        headers: {
          'Authorization': `Bearer ${accessToken}`
        }
      });

      if (!response.ok) throw new Error('Ошибка загрузки данных');

      const data = await response.json();
      console.log('Received data:', data);
      processChartData(data.data || [], currentFilters);

    } catch (error) {
      console.error('Ошибка загрузки данных:', error);
      setChartData({});
    } finally {
      setIsLoading(false);
    }
  }, [accessToken, getTimeRangeDates]);

  // Обработка данных для графиков
  const processChartData = (data, currentFilters) => {
    if (!data.length) {
      setChartData({});
      destroyChart();
      return;
    }

    const groupedData = data.reduce((acc, item) => {
      const moduleId = item.module_id.toString();
      if (!acc[moduleId]) {
        acc[moduleId] = [];
      }

      // Используем универсальную функцию для расчета значения
      const value = calculateMetricValue(item, currentFilters.parameter);

      acc[moduleId].push([
        item.measure_start_time,
        value
      ]);

      return acc;
    }, {});

    Object.keys(groupedData).forEach(moduleId => {
      groupedData[moduleId].sort((a, b) => new Date(a[0]) - new Date(b[0]));
    });

    setChartData(groupedData);

    // Ждем следующего тика для отрисовки графика
    setTimeout(() => {
      drawChart(groupedData, currentFilters);
    }, 0);
  };

  // Уничтожение графика
  const destroyChart = useCallback(() => {
    if (diagramInstance.current) {
      try {
        diagramInstance.current.destroy();
      } catch (error) {
        console.log('Error destroying chart:', error);
      }
      diagramInstance.current = null;
    }
  }, []);

  // Отрисовка графика
  const drawChart = useCallback((groupedData, currentFilters) => {
    const datasets = Object.values(groupedData);
    console.log(datasets);
    const moduleIds = Object.keys(groupedData);

    if (!datasets.length || !datasets[0].length) {
      console.log('No data to draw chart');
      return;
    }

    // Используем оригинальные метки времени
    var timeLabels = [];
    for (var i = 0; i < datasets.length; i++) {
        for (var j = 0; j < datasets[i].length; j++) {
            var flag = 0;
            for (var t = 0; t < timeLabels.length; t++) {
                if (timeLabels[t] == datasets[i][j][0]) {
                    flag = 1;
                    break;
                }
            }
            if (flag == 0) {timeLabels.push(datasets[i][j][0])}
        }
    }
    timeLabels.sort();

    console.log(timeLabels);
    var xStyle = 'date';
    if (currentFilters.timeRange == "1hour" || currentFilters.timeRange == "1day") {xStyle = "datetime"}
    const count = currentFilters.timeRange === '7days' || currentFilters.timeRange === '14days' ? 7 : 7;

    // Получаем единицу измерения для выбранной метрики
    const unit = PARAMETER_UNITS[currentFilters.parameter] || '';

    const labels = moduleIds.map(id => {
      const module = availableModules.find(m => m.id === id);
      return module ? module.name : `Модуль ${id}`;
    });

    console.log('Drawing chart with:', {
      datasetsLength: datasets.length,
      timeLabels: timeLabels,
      xStyle,
      count,
      unit,
      labels,
      parameter: currentFilters.parameter
    });

    // Уничтожаем старый график
    destroyChart();

    // Ждем очистки DOM
    setTimeout(() => {
      const canvas = document.getElementById('environmentChart');
      if (!canvas) {
        console.error('Canvas element not found');
        return;
      }

      try {
        // Очищаем canvas
        const ctx = canvas.getContext('2d');
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Устанавливаем правильные размеры canvas
        const container = chartContainerRef.current;
        if (container) {
          const rect = container.getBoundingClientRect();
          canvas.width = 300;
          canvas.height = 500;
        }

        diagramInstance.current = new Diagram(
          "environmentChart",
          'line',
          labels,
          datasets,
          timeLabels,
          xStyle,
          unit,
          count
        );

        diagramInstance.current.draw();
        console.log('Chart drawn successfully');
      } catch (error) {
        console.error('Error drawing chart:', error);
      }
    }, 100);
  }, [availableModules, destroyChart]);

  // Загрузка доступных данных
  const loadFilterOptions = useCallback(async () => {
    try {
      // Загрузка spots
      const spotsResponse = await fetch('/rest/v1/modules/spots', {
        headers: { 'Authorization': `Bearer ${accessToken}` }
      });

      if (spotsResponse.ok) {
        const spotsData = await spotsResponse.json();
        if (spotsData.plots && Array.isArray(spotsData.plots)) {
          const allSpots = spotsData.plots.flatMap(plot =>
            plot.spots.map(spot => ({
              id: spot.spot_id.toString(),
              name: `${plot.plot_name} - ${spot.spot_number}`
            }))
          );
          setAvailableSpots(allSpots);
        }
      }

      // Загрузка polygons
      const polygonsResponse = await fetch('/rest/v1/polygons', {
        headers: { 'Authorization': `Bearer ${accessToken}` }
      });

      if (polygonsResponse.ok) {
        const polygonsData = await polygonsResponse.json();
        if (polygonsData.data && Array.isArray(polygonsData.data)) {
          setAvailablePolygons(polygonsData.data.map(polygon => ({
            id: polygon.id.toString(),
            name: polygon.name || `Полигон ${polygon.id}`
          })));
        }
      }

      // Загрузка modules
      const modulesResponse = await fetch('/rest/v1/modules', {
        headers: { 'Authorization': `Bearer ${accessToken}` }
      });

      if (modulesResponse.ok) {
        const modulesData = await modulesResponse.json();
        if (modulesData.modules && Array.isArray(modulesData.modules)) {
          const modules = modulesData.modules.map(module => ({
            id: module.id.toString(),
            name: `Модуль ${module.id}` + (module.linked_spot ? ` (${module.linked_spot.spot_number})` : '')
          }));
          setAvailableModules(modules);

          // Если у нас есть item.id, но нет выбранного модуля в фильтрах - устанавливаем его
          if (item?.id && !filters.moduleId) {
            const moduleIdStr = item.id.toString();
            const moduleExists = modules.some(m => m.id === moduleIdStr);
            if (moduleExists) {
              setFilters(prev => ({ ...prev, moduleId: moduleIdStr }));
            }
          }
        }
      }

    } catch (error) {
      console.error('Ошибка загрузки опций фильтров:', error);
    }
  }, [accessToken, item?.id, filters.moduleId]);

  // Обработчики
  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const handleApplyFilters = () => {
    console.log('Selected modules:', selectedModules);
    console.log('Module IDs in filters:', filters.moduleId);
    console.log('Selected parameter:', filters.parameter);

    // Очищаем предыдущий таймаут
    if (dataFetchTimeoutRef.current) {
      clearTimeout(dataFetchTimeoutRef.current);
    }

    fetchEnvironmentData(filters, selectedModules);
  };

  const handleResetFilters = () => {
    setFilters({
      timeRange: 'all',
      parameter: 'breath',
      startTime: '',
      endTime: '',
      spotId: '',
      polygonId: ''
    });
    setSelectedModules([]);
    // Очищаем предыдущий таймаут
    if (dataFetchTimeoutRef.current) {
      clearTimeout(dataFetchTimeoutRef.current);
    }

    fetchEnvironmentData(filters, []);
  };

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const toggleFilters = () => {
    setShowFilters(prev => !prev);
  };

  const getSelectedModuleName = () => {
    if (!filters.moduleId) return '';

    // Если moduleId содержит несколько ID через запятую, показываем количество
    if (filters.moduleId.includes(',')) {
      const moduleCount = filters.moduleId.split(',').length;
      return `Выбрано модулей: ${moduleCount}`;
    }

    const module = availableModules.find(m => m.id === filters.moduleId);
    return module ? module.name : `Модуль ${filters.moduleId}`;
  };

  // Эффекты
  useEffect(() => {
    if (item?.id) {
      loadFilterOptions();
    }
  }, [item?.id, loadFilterOptions]);

  // Эффект для автоматической загрузки данных при изменении фильтров
  useEffect(() => {
    // Очищаем предыдущий таймаут
    if (dataFetchTimeoutRef.current) {
      clearTimeout(dataFetchTimeoutRef.current);
    }

    if (filters.moduleId) {
      console.log('Filters changed, fetching data for modules:', filters.moduleId);
      console.log('Selected parameter:', filters.parameter);
      dataFetchTimeoutRef.current = setTimeout(() => {
        fetchEnvironmentData(filters);
      }, 500);
    }

    return () => {
      if (dataFetchTimeoutRef.current) {
        clearTimeout(dataFetchTimeoutRef.current);
      }
    };
  }, [filters.moduleId, filters.parameter, filters.timeRange, fetchEnvironmentData]);

  // Единый обработчик ресайза с дебаунсингом
  useEffect(() => {
    const handleResize = () => {
      // Очищаем предыдущий таймаут
      if (resizeTimeoutRef.current) {
        clearTimeout(resizeTimeoutRef.current);
      }

      // Устанавливаем новый таймаут с дебаунсингом
      resizeTimeoutRef.current = setTimeout(() => {
        if (diagramInstance.current && Object.keys(chartData).length > 0) {
          console.log('Resizing chart...');
          drawChart(chartData, filters);
        }
      }, 250);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (resizeTimeoutRef.current) {
        clearTimeout(resizeTimeoutRef.current);
      }
      destroyChart();
    };
  }, [chartData, drawChart, destroyChart]);

  // Принудительная перерисовка при изменении данных
  useEffect(() => {
    if (Object.keys(chartData).length > 0) {
      // График будет перерисован при изменении данных
    }
  }, [chartData, filters, drawChart]);

  return (
    <div className={styles.common_block}>
      <div className={styles.filters}>
        <div className={showFilters ? styles.filters_toggle_header1 : styles.filters_toggle_header}>
          <div className={styles.block1}>
            <p className={styles.logo1}>Фильтры</p>
            {showFilters ?
              <img className={styles.logo} src={top} onClick={toggleFilters} alt="Свернуть" />
              :
              <img className={styles.logo} src={bottom} onClick={toggleFilters} alt="Развернуть" />
            }
          </div>
          <div className={styles.filters_actions}>
            <button
              className={styles.reset_btn}
              onClick={handleResetFilters}
            >
              Сбросить
            </button>
            <button
              className={styles.apply_btn}
              onClick={handleApplyFilters}
            >
              {isLoading ? '⏳' : 'Применить'}
            </button>
          </div>
        </div>

        {/* Блок фильтров */}
        {showFilters && (
          <div className={styles.filtersSection}>
            {/* Параметры - теперь с 6 метриками */}
            <div className={styles.filter_section}>
              <div
                className={styles.section_header}
                onClick={() => toggleSection('parameters')}
              >
                <span className={styles.section_title}>Параметры</span>
                <span className={styles.section_arrow}>
                  {expandedSections.parameters ? '−' : '+'}
                </span>
              </div>
              {expandedSections.parameters && (
                <div className={styles.section_content}>
                  <div className={styles.radio_group}>
                    {PARAMETER_OPTIONS.map(option => (
                      <label key={option.value} className={styles.radio_label}>
                        <input
                          type="radio"
                          name="parameter"
                          value={option.value}
                          checked={filters.parameter === option.value}
                          onChange={(e) => handleFilterChange('parameter', e.target.value)}
                          className={styles.radio_input}
                        />
                        <span className={styles.radio_custom}></span>
                        <span className={styles.radio_text}>{option.label}</span>
                      </label>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Остальные секции остаются без изменений */}
            {/* Временной период */}
            <div className={styles.filter_section}>
              <div
                className={styles.section_header}
                onClick={() => toggleSection('time')}
              >
                <span className={styles.section_title}>Время</span>
                <span className={styles.section_arrow}>
                  {expandedSections.time ? '−' : '+'}
                </span>
              </div>
              {expandedSections.time && (
                <div className={styles.section_content}>
                  <div className={styles.radio_group}>
                    {TIME_RANGE_OPTIONS.map(option => (
                      <label key={option.value} className={styles.radio_label}>
                        <input
                          type="radio"
                          name="timeRange"
                          value={option.value}
                          checked={filters.timeRange === option.value}
                          onChange={(e) => handleFilterChange('timeRange', e.target.value)}
                          className={styles.radio_input}
                        />
                        <span className={styles.radio_custom}></span>
                        <span className={styles.radio_text}>{option.label}</span>
                      </label>
                    ))}
                  </div>

                  {filters.timeRange === 'custom' && (
                    <div className={styles.custom_time_range}>
                      <div className={styles.time_input_group}>
                          <Input
                                key={"startTime"}
                                header={"от"}
                                type={"date"}
                                value={filters.startTime}
                                onChange={(e) => handleFilterChange('startTime', e.target.value)}
                                error={false}
                                errorMessage={""}
                            />
                      </div>
                      <div className={styles.time_input_group}>
                        <Input
                                key={"endTime"}
                                header={"до"}
                                type={"date"}
                                value={filters.endTime}
                                onChange={(e) => handleFilterChange('endTime', e.target.value)}
                                error={false}
                                errorMessage={""}
                            />
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Участки */}
            {availableSpots.length > 0 && (
              <div className={styles.filter_section}>
                <div
                  className={styles.section_header}
                  onClick={() => toggleSection('spots')}
                >
                  <span className={styles.section_title}>Участки</span>
                  <span className={styles.section_arrow}>
                    {expandedSections.spots ? '−' : '+'}
                  </span>
                </div>
                {expandedSections.spots && (
                  <div className={styles.section_content}>
                    <div className={styles.radio_group}>
                      <label className={styles.radio_label}>
                        <input
                          type="radio"
                          name="spot"
                          value=""
                          checked={filters.spotId === ''}
                          onChange={(e) => handleFilterChange('spotId', e.target.value)}
                          className={styles.radio_input}
                        />
                        <span className={styles.radio_custom}></span>
                        <span className={styles.radio_text}>Все участки</span>
                      </label>
                      {availableSpots.map(spot => (
                        <label key={spot.id} className={styles.radio_label}>
                          <input
                            type="radio"
                            name="spot"
                            value={spot.id}
                            checked={filters.spotId === spot.id}
                            onChange={(e) => handleFilterChange('spotId', e.target.value)}
                            className={styles.radio_input}
                          />
                          <span className={styles.radio_custom}></span>
                          <span className={styles.radio_text}>{spot.name}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Блок графика */}
      <div
        className={`${styles.chart_section} ${!showFilters ? styles.chart_expanded : ''}`}
        ref={chartContainerRef}
      >
        {isLoading && (
          <div className={styles.loading_overlay}>
            <div className={styles.loading_spinner}></div>
            <span>Загрузка данных...</span>
          </div>
        )}

        {!isLoading && Object.keys(chartData).length === 0 && (
          <div className={styles.no_data}>
            <img src={not_found} alt="Нет данных" />
            <p className={styles.noDataText}>Нет данных за выбранный период</p>
            <button onClick={handleApplyFilters} className={styles.retry_btn}>
              Обновить
            </button>
          </div>
        )}

        {Object.keys(chartData).length > 0 && (
          <div className={styles.chart_container}>

            <canvas
              className={styles.chart}
              id="environmentChart"
            ></canvas>
          </div>
        )}
      </div>
    </div>
  );
}