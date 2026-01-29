import React, { useState, useEffect, useRef, forwardRef, useImperativeHandle } from 'react';
import PropTypes from 'prop-types';
import { api } from '../api';
import styles from './SensorList.module.css';
import Modal from '../Modal/Modal.jsx';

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

const SensorList = forwardRef(({
  fetchData,
  columns,
  emptyMessage = "Нет данных",
  className = '',
  title = "Список элементов",
  fetchDelete,
  isLoading,
  onRowClick
}, ref) => {
  const [data, setData] = useState([]);
  const [error, setError] = useState(null);
  const [contextMenu, setContextMenu] = useState({
    visible: false,
    x: 0,
    y: 0,
    itemId: null
  });
  const listRef = useRef(null);

  const loadData = async () => {
    try {
      const result = await fetchData();
      var result_array = result.sensor_types;
      console.log(result_array);
      var array = [];
      for (var i = 0; i < result_array.length; i++) {
        array.push({
          id: result_array[i].id,
          model: result_array[i].value_type.value,
          brand: result_array[i].brand,
          fault: result_array[i].fault,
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

  return (
    <div className={`${styles.wrapper} ${className}`} ref={listRef}>
      {isLoading ? (
        <div className={styles.loading}>Загрузка...</div>
      ) : data.length === 0 ? (
        <div className={styles.empty}>Загрузка...</div>
      ) : (
        <table className={styles.table}>
          <colgroup>
            <col style={{ width: '33%' }} />
            <col style={{ width: '33%' }} />
            <col style={{ width: '33%' }} />
          </colgroup>
          <thead>
            <tr>
              {columns.map(column => (
                <th key={column.key}>{column.title}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((item) => (
              <tr
                key={item.id}
                onContextMenu={(e) => handleContextMenu(e, item.id)}
                className={styles.row}
                onClick={onRowClick ? () => handleRowClick(item) : undefined}
              >
                {columns.map(column => (
                  <td key={`${item.id}-${column.key}`}>
                    {column.render
                      ? column.render(item[column.key], item)
                      : item[column.key] || '-'}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      )}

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

SensorList.propTypes = {
  fetchData: PropTypes.func.isRequired,
  columns: PropTypes.arrayOf(
    PropTypes.shape({
      key: PropTypes.string.isRequired,
      title: PropTypes.string.isRequired
    })
  ).isRequired,
  emptyMessage: PropTypes.string,
  className: PropTypes.string,
  title: PropTypes.string,
  fetchDelete: PropTypes.func,
  isLoading: PropTypes.bool,
  onRowClick: PropTypes.func
};

SensorList.displayName = 'SensorList';

export default SensorList;