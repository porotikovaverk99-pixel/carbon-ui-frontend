// TableEdit.jsx
import React, { useState } from "react";
import styles from "./TableEdit.module.css";

// Служебные поля, которые НЕ нужно отображать как колонки
const INTERNAL_FIELDS = new Set(["fieldType", "options", "required", "min", "max", "errorMessage"]);

export default function TableEdit({ headers, data, onDataChange, type = "" }) {
  // Определяем, какие ключи — это настоящие данные (например, col1, col2, col3)
  const dataKeys = React.useMemo(() => {
    if (!data || data.length === 0) return [];
    return Object.keys(data[0]).filter(key => !INTERNAL_FIELDS.has(key));
  }, [data]);

  // Состояние: какая ячейка сейчас редактируется { rowIndex, key }
  const [editingCell, setEditingCell] = useState(null);

  // Устанавливаем ширину первой колонки
  headers[0].width = 70;

  // Обработка изменения значения и сохранение
  const handleInputChange = (rowIndex, key, value) => {
    const updatedData = [...data];
    const row = updatedData[rowIndex];

    // Парсим значение в зависимости от fieldType
    if (row.fieldType === "number") {
      row[key] = value === "" ? "" : parseFloat(value); // Пустая строка остаётся пустой
    } else {
      row[key] = value;
    }

    if (onDataChange) {
      onDataChange(updatedData);
    }

    // После сохранения — выходим из режима редактирования
    setEditingCell(null);
  };

  // Клик по ячейке — начинаем редактирование
  const handleCellClick = (rowIndex, key) => {
    const row = data[rowIndex];
    const header = headers.find((h, idx) => dataKeys[idx] === key);
    const isEditable = header?.editable === true;

    if (!isEditable) return;
    setEditingCell({ rowIndex, key });
  };

  // При потере фокуса — сохраняем
  const handleBlur = (rowIndex, key, value) => {
    handleInputChange(rowIndex, key, value);
  };

  // Обработка клавиш — Enter = сохранить, Escape = отмена
  const handleKeyDown = (e, rowIndex, key) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleBlur(rowIndex, key, e.target.value);
    } else if (e.key === "Escape") {
      setEditingCell(null); // Отмена редактирования
    }
  };

  // Если данных нет — показываем сообщение
  if (dataKeys.length === 0) return <div>Нет данных</div>;

  return (
    <table className={styles[`table${type}`]}>
      <colgroup>
        {headers.map((header, index) => (
          <col
            key={index}
            style={{ width: header.width || `${100 / headers.length}%` }}
          />
        ))}
      </colgroup>
      <thead>
        <tr>
          {headers.map((header, index) => {
            const name = typeof header === "string" ? header : header.name;
            return <th key={index}>{name}</th>;
          })}
        </tr>
      </thead>
      <tbody>
        {data.map((row, rowIndex) => {
          const fieldType = row.fieldType || "text";
          const options = row.options || [];

          return (
            <tr key={rowIndex}>
              {dataKeys.map((key, cellIndex) => {
                const value = row[key];
                const header = headers[cellIndex];
                const isEditable = header?.editable === true;

                // Проверяем, редактируется ли эта ячейка сейчас
                const isCurrentlyEditing = editingCell?.rowIndex === rowIndex && editingCell?.key === key;

                // Приводим значение к строке для инпута — безопасно для null/undefined/чисел
                const displayValue = value === null || value === undefined ? "" : String(value);

                // Рендер ячейки: либо инпут, либо текст
                const renderCell = () => {
                  if (isCurrentlyEditing) {
                    // Режим редактирования — инпут
                    if (fieldType === "select" && isEditable) {
                      return (
                        <select
                          autoFocus
                          value={displayValue}
                          onChange={(e) => handleInputChange(rowIndex, key, e.target.value)}
                          onBlur={(e) => handleBlur(rowIndex, key, e.target.value)}
                          onKeyDown={(e) => handleKeyDown(e, rowIndex, key)}
                          className={styles.editInput}
                        >
                          {options.map((option) => (
                            <option key={option.value} value={option.value}>
                              {option.label}
                            </option>
                          ))}
                        </select>
                      );
                    }

                    if (fieldType === "date" && isEditable) {
                      const dateValue =
                        value instanceof Date
                          ? value.toISOString().split("T")[0]
                          : typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value)
                            ? value
                            : "";
                      return (
                        <input
                          type="date"
                          autoFocus
                          value={dateValue}
                          onFocus={(e) => e.target.select()}
                          onChange={(e) => handleInputChange(rowIndex, key, e.target.value)}
                          onBlur={(e) => handleBlur(rowIndex, key, e.target.value)}
                          onKeyDown={(e) => handleKeyDown(e, rowIndex, key)}
                          className={styles.editInput}
                        />
                      );
                    }

                    if (fieldType === "number" && isEditable) {
                      return (
                        <input
                          type="number"
                          autoFocus
                          value={displayValue}
                          onFocus={(e) => e.target.select()}
                          onChange={(e) => {
                            const val = e.target.value;
                            handleInputChange(rowIndex, key, val === "" ? "" : parseFloat(val));
                          }}
                          onBlur={(e) => handleBlur(rowIndex, key, e.target.value)}
                          onKeyDown={(e) => handleKeyDown(e, rowIndex, key)}
                          className={styles.editInput}
                          step="any"
                          placeholder="0"
                        />
                      );
                    }

                    // Обычный текст
                    return (
                      <input
                        type="text"
                        autoFocus
                        value={displayValue}
                        onFocus={(e) => e.target.select()}
                        onChange={(e) => handleInputChange(rowIndex, key, e.target.value)}
                        onBlur={(e) => handleBlur(rowIndex, key, e.target.value)}
                        onKeyDown={(e) => handleKeyDown(e, rowIndex, key)}
                        className={styles.editInput}
                        placeholder="Введите значение"
                      />
                    );
                  }

                  // Режим просмотра — просто текст
                  return (
                    <span
                      className={isEditable ? styles.clickableCell : ""}
                      onClick={() => handleCellClick(rowIndex, key)}
                    >
                      {value instanceof Date
                        ? new Date(value).toLocaleDateString("ru-RU")
                        : value !== null && value !== undefined
                          ? value
                          : ""}
                    </span>
                  );
                };

                return (
                  <td
                    key={cellIndex}
                    className={isEditable ? styles.editableCell : styles.cell}
                    onClick={() => isEditable && handleCellClick(rowIndex, key)}
                  >
                    {renderCell()}
                  </td>
                );
              })}
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}