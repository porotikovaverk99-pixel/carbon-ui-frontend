import React, { useState, useEffect } from "react";
import styles from "./ProjectList.module.css";
import Input from '../Input/Input.jsx';

export default function ProjectList(props) {
    // Форматируем данные
    const formatData = (items) => {
        return items.map(item => {
            const newItem = { ...item };

            // Форматируем даты (если нужно)
            if (item.start) newItem.start = formatDate(item.start);
            if (item.end) newItem.end = formatDate(item.end);

            // Добавляем поле measure
            newItem.measure = `CO2 = ${item.co2 || 'н/д'}; CH4 = ${item.ch4 || 'н/д'}; NO2 = ${item.no2 || 'н/д'}`;

            return newItem;
        });
    };

    // Функция для форматирования даты (если требуется)
    function formatDate(dateInput) {
        const date = dateInput instanceof Date ? dateInput : new Date(dateInput);
        if (isNaN(date.getTime())) return 'Некорректная дата';

        const day = String(date.getDate()).padStart(2, '0');
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const year = date.getFullYear();

        return `${day}.${month}.${year}`;
    }

    const columns = [
        {key: "id", title: "Номер"},
        {key: "status", title: "Статус"},
        {key: "name", title: "Наименование"},
        {key: "place", title: "Место"},
        {key: "start", title: "Начало"},
        {key: "end", title: "Окончание"},
        {key: "measure", title: "Углеродные единицы"}
    ];

    const [expandedRows, setExpandedRows] = useState({});
    const [filteredData, setFilteredData] = useState([]);
    const [originalData, setOriginalData] = useState([]);

    // Инициализация данных
    useEffect(() => {
        const formattedData = formatData(props.data);
        setOriginalData(formattedData);
        setFilteredData(formattedData); // Изначально показываем все данные
    }, [props.data]);

    const [inputs, setInputs] = useState([
        {
            id: 'status',
            label: 'Статус',
            value: '', // Пустое значение - показывать все
            required: false,
            error: false,
            errorMessage: '',
            type: 'select',
            options: [
                {"id": '', "name": "Все статусы"},
                {"id": 0, "name": "Активный"},
                {"id": 1, "name": "Завершен"}
            ]
        }
    ]);

    // Функция фильтрации данных
    const filterData = (statusFilter) => {
        if (!statusFilter && statusFilter !== 0) {
            // Если фильтр пустой, показываем все данные
            setFilteredData(originalData);
        } else {
            // Фильтруем по статусу
            const filtered = originalData.filter(item =>
                item.status.toString() === statusFilter.toString()
            );
            setFilteredData(filtered);
        }
    };

    const handleInputChange = (id, value) => {
        setInputs(prevInputs =>
            prevInputs.map(input =>
                input.id === id
                    ? {
                        ...input,
                        value,
                        error: input.required && !value.trim(),
                        errorMessage: input.required && !value.trim()
                            ? input.errorMessage
                            : ''
                      }
                    : input
            )
        );

        // Применяем фильтрацию при изменении статуса
        if (id === 'status') {
            filterData(value);
        }
    };

    const onRowClick = (item) => {
        props.setId(item.id);
    };

    const handleRowClick = (item) => {
        props.setId(item.id);
    };

    const handleContextMenu = (e, itemId) => {
        // Ваша логика контекстного меню
    };

    const renderExpandedContent = (item) => {
        return <div></div>;
    };

    console.log('Filtered data:', filteredData);

    return (
        <div>
            <div className={styles.filters}>
                {inputs.map((input, index) => (
                    <div key={input.id} className={styles.input}>
                        <Input
                            type={input.type || "number"}
                            lang={"ru"}
                            header={input.label}
                            value={input.value}
                            onChange={(e) => handleInputChange(input.id, e.target.value)}
                            error={input.error}
                            errorMessage={input.errorMessage}
                            className={styles.inputField}
                            options={input.options}
                        />
                    </div>
                ))}
            </div>

            <div className={styles.tableBlock}>


                <table className={styles.table}>
                    <colgroup>
                        <col style={{ width: '0%' }} />
                        <col style={{ width: '12%' }} />
                        <col style={{ width: '20%' }} />
                        <col style={{ width: '15%' }} />
                        <col style={{ width: '10%' }} />
                        <col style={{ width: '10%' }} />
                        <col style={{ width: '26%' }} />
                    </colgroup>
                    <thead>
                        <tr>
                            {columns.map(column => (
                                <th key={column.key}>{column.title}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {filteredData.map((item) => (item.id != 0 && (
                            <React.Fragment key={item.id}>
                                <tr
                                    onContextMenu={(e) => handleContextMenu(e, item.id)}
                                    className={expandedRows[item.id] ? styles.listRow : styles.row}
                                    onClick={onRowClick ? () => handleRowClick(item) : undefined}
                                >
                                    {columns.map(column => (
                                        <td
                                            key={`${item.id}-${column.key}`}
                                            className={
                                                expandedRows[item.id] ? styles.listRow :
                                                (column.key === "status"
                                                    ? (item[column.key] == 0 ? styles.statusActive : styles.statusEnd)
                                                    : styles.row
                                                )
                                            }
                                        >
                                            {column.render
                                                ? column.render(item[column.key], item)
                                                : (item[column.key] == null
                                                    ? item[column.key]
                                                    : (column.key === "status"
                                                        ? (item[column.key] == 0 ? "Активный" : "Завершен")
                                                        : item[column.key].toString()
                                                    )
                                                ) || '-'
                                            }
                                        </td>
                                    ))}
                                </tr>
                            </React.Fragment>
                        )))}
                    </tbody>
                </table>

                {/* Сообщение если нет данных после фильтрации */}
                {filteredData.length === 0 && (
                    <div className={styles.noData}>
                        Нет данных, соответствующих выбранному фильтру
                    </div>
                )}
            </div>
        </div>
    );
}