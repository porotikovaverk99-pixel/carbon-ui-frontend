import React, { useState, useEffect, useCallback } from "react";
import { useNavigate, useLocation } from 'react-router-dom';
import LeftBlockPersonalAccount from '../LeftBlockPersonalAccount/LeftBlockPersonalAccount.jsx';
import RightBlockPersonalAccount from '../RightBlockPersonalAccount/RightBlockPersonalAccount.jsx';
import styles from "./PersonalAccountPage.module.css";
import { Routes, Route } from 'react-router-dom';

export default function PersonalAccount({lang}) {
    const navigate = useNavigate();
    const location = useLocation();

    const tabData = [
        { id: "projects", text: "Климатические проекты", path: "/projects" },
        { id: "exchanges", text: "Биржи", path: "/exchanges" },
        { id: "orders", text: "Заказы", path: "/orders" },
        { id: "organizations", text: "Организации и ИП", path: "/organizations" },
        { id: "personalData", text: "Личные данные", path: "/personal-data" },
    ];

    // Определяем активную вкладку из URL
    const getActiveTabFromUrl = () => {
        const path = location.pathname;
        if (path.includes('/projects/')) return 'projects';
        if (path === '/' || path === '') return 'projects';
        if (path.includes('projects')) return 'projects';
        if (path.includes('exchanges')) return 'exchanges';
        if (path.includes('orders')) return 'orders';
        if (path.includes('organizations')) return 'organizations';
        if (path.includes('personal-data')) return 'personalData';
        return 'projects';
    };

    const [tab, setTab] = useState(getActiveTabFromUrl());

    useEffect(() => {
        setTab(getActiveTabFromUrl());
    }, [location.pathname]);

    const onChange = useCallback((id) => {
        setTab(id);
        const tabInfo = tabData.find(t => t.id === id);
        if (tabInfo) {
            navigate(tabInfo.path);
        }
    }, [navigate, tabData]);

    return (
        <div className={styles.page}>
            <LeftBlockPersonalAccount data={tabData} onChange={onChange} tab={tab} lang={lang}/>
            <RightBlockPersonalAccount lang={lang} tab={tab}/>
        </div>


    );
}