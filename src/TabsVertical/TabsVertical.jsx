import React, { useState, useEffect, useRef } from "react";
import styles from './TabsVertical.module.css';
import Input from '../Input/Input.jsx';

function TabsVertical({ data, onChange, tab, isLoggedIn }) {
  // Conditionally add "БД" to the data array if isLoggedIn is true
  const tabsData = isLoggedIn
    ? [...data, { id: "db", text: "БД" }] // Use object format
    : data;

  const [inputs, setInputs] = useState([
        {
            id: 'organization',
            label: 'Организация',
            value: 0,
            required: true,
            error: false,
            errorMessage: 'Не выбрана организация',
            type: 'select',
            options: [{"id": 0, "name": "НИУ ВШЭ"}]
        }
    ]);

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
    };

  return (
    <div className={styles.tabs_block}> {/* Changed class name */}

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

        <hr className={styles.line}></hr>

      {tabsData.map(item => (
        <button
          key={item.id}  // Add a key prop using the ID
          className={`${styles.tab} ${tab === item.id ? styles.active : ''}`}
          onClick={() => onChange(item.id)} // Pass the ID to onChange
        >
          {item.text} {/* Display the localized text */}
        </button>
      ))}
    </div>
  );
}

export default TabsVertical;