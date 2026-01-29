import React from 'react';
import styles from './TabsHorizontal.module.css';

function TabsHorizontal({ data, onChange, tab, isLoggedIn=true, create=false, type=0 }) {
  // Conditionally add "БД" to the data array if isLoggedIn is true
  const tabsData = data;

  return (
    <div className={type == 0 ? styles.tabs_block : styles.tabs_block1}> {/* Changed class name */}
      {tabsData.map(item => (
          item.add != false && (
        <button
          key={item.id}  // Add a key prop using the ID
          className={`${type == 0 ? styles.tab : styles.tab1} ${tab === item.id ? (type == 0 ? styles.active : styles.active1) : (type == 0 ? styles.noactive : styles.noactive1)}`}
          onClick={() => onChange(item.id)} // Pass the ID to onChange
        >
          {item.text} {/* Display the localized text */}
        </button>)
      ))}
    </div>
  );
}

export default TabsHorizontal;