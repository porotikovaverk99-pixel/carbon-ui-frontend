import React, { useState } from "react";
import styles from "./CalcValue.module.css";
import up from "../images/up.svg";
import down from "../images/down.svg";

export default function AboutCard({
  header,
  plus,
  minus,
  onUpdate
}) {
  // Состояния для редактирования
  const [editPlus, setEditPlus] = useState(plus);
  const [editMinus, setEditMinus] = useState(minus);
  const [isEditingPlus, setIsEditingPlus] = useState(false);
  const [isEditingMinus, setIsEditingMinus] = useState(false);

  // Обработчик сохранения изменений
  const handleSave = () => {
    if (onUpdate) {
      onUpdate({
        plus: editPlus,
        minus: editMinus
      });
    }
    // Завершаем редактирование после сохранения
    setIsEditingPlus(false);
    setIsEditingMinus(false);
  };

  // Обработчик отмены редактирования (ESC)
  const handleCancel = (e) => {
    if (e.key === 'Escape') {
      setEditPlus(plus);
      setEditMinus(minus);
      setIsEditingPlus(false);
      setIsEditingMinus(false);
    }
  };

  return (
    <div className={styles.card}>
      <p className={styles.header}>{header}</p>
      <div className={styles.measureGroup}>
        <div className={styles.measure}>
          <div className={styles.measureTop}>
            <img className={styles.log} src={up} alt="Увеличение" />
          </div>
          <div className={styles.measureBottom}>
            {isEditingPlus ? (
              <input
                type="text"
                value={editPlus}
                onChange={(e) => setEditPlus(e.target.value)}
                onBlur={handleSave}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleSave();
                  if (e.key === 'Escape') handleCancel(e);
                }}
                className={styles.measureInput}
                autoFocus
              />
            ) : (
              <p
                className={styles.measureText}
                onClick={() => setIsEditingPlus(true)}
              >
                {plus}
              </p>
            )}
          </div>
        </div>
        <div className={styles.measure}>
          <div className={styles.measureTop1}>
            <img className={styles.log} src={down} alt="Уменьшение" />
          </div>
          <div className={styles.measureBottom}>
            {isEditingMinus ? (
              <input
                type="text"
                value={editMinus}
                onChange={(e) => setEditMinus(e.target.value)}
                onBlur={handleSave}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleSave();
                  if (e.key === 'Escape') handleCancel(e);
                }}
                className={styles.measureInput}
              />
            ) : (
              <p
                className={styles.measureText}
                onClick={() => setIsEditingMinus(true)}
              >
                {minus}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}