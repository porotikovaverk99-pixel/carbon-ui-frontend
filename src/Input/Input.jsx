import React from "react";
import styles from "./Input.module.css";

export default function Input({
  header,
  value,
  onChange,
  error,
  errorMessage,
  type = "text",
  lang = "ru",
  options = [],
  errorVisible = true,
  text = header
}) {
  return (
    <div className={styles.content_block}>
      {type === "select" ? (
        <div className={styles.select_block}>
          <label className={styles.select_header}>{header}:</label>
          <select value={value} onChange={onChange}>
            <option value="" className={styles.option}>
              Не выбрано
            </option>
            {options &&
              options.map((option) => (
                <option className={styles.option} key={option.id} value={option.id}>
                  {option.name}
                </option>
              ))}
          </select>
        </div>
      ) : (
        <div className={styles.common_block}>
          <p className={styles.header}>{header}</p>
          <input
            className={`${styles.div_content} ${error ? styles.div_content_error : ""}`}
            type={type}
            placeholder={
  !header ? '' : (
    lang === "ru"
      ? (text == "ИНН" ? "Введите ИНН" : (text == "КПП" ? "Введите КПП" : `Введите ${text.endsWith('*') ? text.slice(0, -1).toLowerCase() : text.toLowerCase()}`))
      : `Enter ${text.endsWith('*') ? text.slice(0, -1).toLowerCase() : text.toLowerCase()}`
  )
}
            value={value}
            onChange={onChange}
          />
          {errorVisible &&
          (<div className={`${styles.error} ${error ? styles.error_visible : ""}`}>
            {errorMessage}
          </div>)}
        </div>
      )}
    </div>
  );
}