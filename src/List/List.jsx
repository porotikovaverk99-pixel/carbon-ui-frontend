import React, { useState, useEffect, useRef, forwardRef, useImperativeHandle } from 'react';
import PropTypes from 'prop-types';
import { api } from '../api';
import styles from './List.module.css';
import Modal from '../Modal/Modal.jsx';
import ListTables from '../ListTables/ListTables.jsx';

// Функция для склонения слова "элемент"
function pluralize(count, variants) {
  if (count % 100 >= 11 && count % 100 <= 19) {
    return variants[2];
  } else {
    switch (count % 10) {
      case 1:
        return variants[0];
      case 2:
      case 3:
      case 4:
        return variants[1];
      default:
        return variants[2];
    }
  }
}

const List = forwardRef(({
  fetchData,
  columns,
  emptyMessage = "Нет данных",
  className = '',
  title = "Список элементов",
  fetchDelete,
  isLoading,
  onRowClick,
  selectedModules = [],
  onSelectionChange,
  setSelectedModules,
  sensor
}, ref) => {
  const [data, setData] = useState([]);
  const [expandedRows, setExpandedRows] = useState({});
  const [selectedItems, setSelectedItems] = useState([]);
  const [clickedRow, setClickedRow] = useState(null); // Новое состояние для кликнутой строки
  const [error, setError] = useState(null);
  const [contextMenu, setContextMenu] = useState({
    visible: false,
    x: 0,
    y: 0,
    itemId: null
  });
  const listRef = useRef(null);

  const toggleRow = (id) => {
    setExpandedRows(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const toggleSelection = (id, e) => {
    e.stopPropagation();

    setSelectedItems(prev => {
      const newSelection = prev.includes(id)
        ? prev.filter(itemId => itemId !== id)
        : [...prev, id];

      // Обновляем selectedModules через переданную функцию
      if (setSelectedModules) {
        const newSelectedModules = selectedModules.includes(id)
          ? selectedModules.filter(moduleId => moduleId !== id)
          : [...selectedModules, id];
        setSelectedModules(newSelectedModules);
      }

      // Передаем изменения наружу
      if (onSelectionChange) {
        onSelectionChange(newSelection);
      }

      return newSelection;
    });
  };

  const isSelected = (id) => selectedItems.includes(id);

  const loadData = async () => {
    try {
      const result = await fetchData();
      var result_array = result.modules;
      console.log(result_array);
      var array = [];

      for (var i = 0; i < result_array.length; i++) {
        var sensors = "";
        var sensors_array = [];
        for (var j = 0; j < result_array[i].sensor.length; j++) {
          if (sensors !== "") {
            sensors += ", ";
          }
          sensors += result_array[i].sensor[j].id;
          sensors_array.push({"model": result_array[i].sensor[j].value_type.value, "brand": result_array[i].sensor[j].brand, "fault": result_array[i].sensor[j].fault})
        }
        array.push({
          id: result_array[i].id,
          battery_id: result_array[i].battery.id,
          battery_brand: result_array[i].battery.brand,
          battery_capacity: result_array[i].battery.capacity,
          camera_id: result_array[i].camera.id,
          camera_area: result_array[i].camera.area,
          camera_volume: result_array[i].camera.volume,
          sensor: sensors,
          sensors_array: sensors_array,
          spot_id: result_array[i].linked_spot.spot_id,
          spot_number: result_array[i].linked_spot.spot_number,
          status: result_array[i].module_status.title
        });
      }
      console.log(array);
      setData(array);
      setError(null);
    } catch (err) {
      setError(err.message);
      console.error('Ошибка загрузки данных:', err);
    }
  };

  useImperativeHandle(ref, () => ({
    loadData
  }));

  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => {
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  const handleRowClick = (item) => {
    // Устанавливаем кликнутую строку
    setClickedRow(item.id);

    if (typeof onRowClick === 'function') {
      onRowClick(item);
    }
  };

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (listRef.current && !listRef.current.contains(e.target)) {
        setContextMenu({ ...contextMenu, visible: false });
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [contextMenu]);

  useEffect(() => {
    loadData();
  }, [fetchData]);

  // Синхронизация selectedItems с selectedModules при изменении selectedModules извне
  useEffect(() => {
    setSelectedItems(selectedModules);
  }, [selectedModules]);

  const handleContextMenu = (e, itemId) => {
    e.preventDefault();
    setContextMenu({
      visible: true,
      x: e.clientX,
      y: e.clientY,
      itemId
    });
  };

  const handleModal = async () => {
    if (!contextMenu.itemId) return;
    openModal();
  };

  const translatedData = [
    { name: "Датчики", values: [{ name: 'CO2', value: 100 }, { name: 'CH4', value: 100 },
    { name: 'Soil Temp', value: 100 }, { name: 'Soil Humidity', value: 100 }] },
    { name: "Камера", values: [{ name: 'CO2', value: 100 }, { name: 'CH4', value: 100 },
    { name: 'Soil Temp', value: 100 }, { name: 'Soil Humidity', value: 100 }] },
    { name: "Батарея", values: [{ name: 'CO2', value: 100 }, { name: 'CH4', value: 100 },
    { name: 'Soil Temp', value: 100 }, { name: 'Soil Humidity', value: 100 }] }
  ];

  const renderExpandedContent = (item) => {
    return (
      <div className={styles.expandedContent}>
        <div className={styles.vertical_line}></div>
        <ListTables
          cameraId={{
            "id": item.camera_id,
            "area": item.camera_area,
            "volume": item.camera_volume
          }}
          batteryId={{
            "id": item.battery_id,
            "brand": item.battery_brand,
            "capacity": item.battery_capacity
          }}
          sensors_array={item.sensors_array}
          data={translatedData}
          curr={"Участок 1"}
          values={[]}
        />
      </div>
    );
  };

  return (
    <div className={`${styles.wrapper} ${className}`} ref={listRef}>

      {isLoading ? (
        <div className={styles.loading}>Загрузка...</div>
      ) : data.length === 0 ? (
        <div className={styles.empty}>{emptyMessage}</div>
      ) : (
        <table className={styles.table}>
          <colgroup>
            <col style={{ width: '50px' }} /> {/* Чекбокс */}
            <col style={{ width: '0%' }} /> {/* Кнопка расширения */}
            {columns.map((column, index) => (
              <col key={column.key} style={{ width: column.width || 'auto' }} />
            ))}
          </colgroup>
          <thead>
            <tr>
              <th className={styles.checkboxCell}></th>
              {columns.map(column => (
                <th key={column.key}>{column.title}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((item) => {
              const isRowSelected = isSelected(item.id);
              const isRowClicked = sensor.id === item.id; // Проверяем, кликнута ли строка

              const rowClass = `${expandedRows[item.id] ? styles.listRow : styles.row} ${isRowSelected ? styles.selected : ''} ${isRowClicked ? styles.clicked : ''}`;

              return (
                <React.Fragment key={item.id}>
                  <tr
                    onContextMenu={(e) => handleContextMenu(e, item.id)}
                    className={rowClass}
                    onClick={onRowClick ? () => handleRowClick(item) : undefined}
                  >
                    {/* Чекбокс */}
                    <td className={styles.checkboxCell} onClick={(e) => e.stopPropagation()}>
                      <div className={styles.checkboxContainer}>
                        <label className={`${styles.customCheckbox} ${isRowSelected ? styles.checked : ''}`}>
                          <input
                            type="checkbox"
                            className={styles.checkboxInput}
                            checked={isRowSelected}
                            onChange={(e) => toggleSelection(item.id, e)}
                          />
                        </label>
                      </div>
                    </td>

                    {/* Данные колонок */}
                    {columns.map(column => (
                      <td key={`${item.id}-${column.key}`}>
                        {column.render
                          ? column.render(item[column.key], item)
                          : item[column.key] || '-'}
                      </td>
                    ))}
                  </tr>

                  {/* Расширенное содержимое */}
                  {expandedRows[item.id] && (
                    <tr className={styles.expandedRow}>
                      <td colSpan={columns.length + 2} className={styles.newContent}>
                        {renderExpandedContent(item)}
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              );
            })}
          </tbody>
        </table>
      )}

      {/* Контекстное меню */}
      {contextMenu.visible && (
        <div
          className={styles.contextMenu}
          style={{
            position: 'fixed',
            left: contextMenu.x,
            top: contextMenu.y,
            zIndex: 1000
          }}
          onClick={(e) => e.stopPropagation()}
        >
          <div
            className={styles.contextMenuItem}
            onClick={handleModal}
          >
            Привязать точку
          </div>
        </div>
      )}

      <Modal
        isOpen={isModalOpen}
        onClose={closeModal}
        title="Пример модального окна"
      >
        <p>Это контент модального окна.</p>
        <p>Здесь может быть любой контент, включая другие компоненты.</p>
        <button onClick={closeModal}>Закрыть</button>
      </Modal>
    </div>
  );
});

List.propTypes = {
  fetchData: PropTypes.func.isRequired,
  columns: PropTypes.arrayOf(
    PropTypes.shape({
      key: PropTypes.string.isRequired,
      title: PropTypes.string.isRequired,
      width: PropTypes.string
    })
  ).isRequired,
  emptyMessage: PropTypes.string,
  className: PropTypes.string,
  title: PropTypes.string,
  fetchDelete: PropTypes.func,
  isLoading: PropTypes.bool,
  onRowClick: PropTypes.func,
  selectedModules: PropTypes.array,
  onSelectionChange: PropTypes.func,
  setSelectedModules: PropTypes.func
};

List.displayName = 'List';

export default List;