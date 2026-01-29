import React, { useState, useEffect, useCallback } from "react";
import styles from "./OrganizationList.module.css";
import InfoBlock from '../InfoBlock/InfoBlock.jsx';
import ContentBlock from '../ContentBlock/ContentBlock.jsx';
import Header from '../Header/Header.jsx';
import Input from '../Input/Input.jsx';
import Modal from '../Modal/Modal.jsx';
import Cookies from 'js-cookie';
import TabsHorizontal from '../TabsHorizontal/TabsHorizontal.jsx';
import OrganizationData from '../OrganizationData/OrganizationData.jsx';
import OrganizationList from '../OrganizationList/OrganizationList.jsx';
import not_found from '../images/empty.png';

export default function OrganizationsList({ data, setSelectedId, setList }) {

    function handleClick(id) {
        setList(false);
        setSelectedId(id);
        }
  return (
    <div className={styles.listContainer}>
        <Header>Организации</Header>
        <div className={styles.list}>
      {data.map((organization) => (
        <div
          key={organization.company_id}
          className={styles.card}
          onClick={() => handleClick(organization.company_id)}
        >
          <p className={styles.title}>{organization.company_name}</p>
        </div>

      ))}
  </div>
    </div>
  );
}