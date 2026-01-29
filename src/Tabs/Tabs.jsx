import React from 'react';
import styles from './Tabs.module.css';

function Tabs({ data, onChange, tab, isLoggedIn }) {
  // Conditionally add "БД" to the data array if isLoggedIn is true
  const tabsData = isLoggedIn
    ? [...data, { id: "db", text: "БД" }] // Use object format
    : data;

  return (
    <div className={styles.tabs_block}> {/* Changed class name */}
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

export default Tabs;