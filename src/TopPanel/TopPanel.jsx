import React, { useState } from "react";
import styles from "./TopPanel.module.css";
import logo from '../images/hse.png';
import Tabs from '../Tabs/Tabs.jsx';

export default function TopPanel(props) {
  return (
      <div className={styles.top_panel}>
        <img className={styles.logo} src={logo}></img>

        {<Tabs data={props.data} onChange={props.onChange} tab={props.tab}/>
        }
        <div className={styles.right_block}>
            <button className={styles.lang} onClick={() => props.setLang(props.lang == "ru" ? "en" : "ru")}>{props.lang == "ru" ? "En" : "Ru"}</button>
            <button className={styles.enter} onClick={() => props.isLoggedIn ? props.handleLogout() : props.onChange("auth")}>{props.isLoggedIn ? props.lang == "ru" ? "Выйти" : "Log out" : props.lang == "ru" ? "Войти" : "Log in"}</button>
        </div>
    </div>
  )
}