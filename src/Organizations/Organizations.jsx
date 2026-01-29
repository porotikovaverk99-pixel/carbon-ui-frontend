import React, { useState, useEffect, useCallback } from "react";
import styles from "./Organizations.module.css";
import InfoBlock from '../InfoBlock/InfoBlock.jsx';
import ContentBlock from '../ContentBlock/ContentBlock.jsx';
import Header from '../Header/Header.jsx';
import Input from '../Input/Input.jsx';
import Modal from '../Modal/Modal.jsx';
import Cookies from 'js-cookie';
import TabsHorizontal from '../TabsHorizontal/TabsHorizontal.jsx';
import OrganizationData from '../OrganizationData/OrganizationData.jsx';
import OrganizationsList from '../OrganizationList/OrganizationList.jsx';
import not_found from '../images/empty.png';

export default function Organizations({ lang }) {

    const [tab, setTab] = useState(localStorage.getItem('currentOrganizationsTab') || null);
    const [isNew, setIsNew] = useState(false);
    const [newId, setNewId] = useState(null);
    const [createdId, setCreatedId] = useState(null);
    const [selectedId, setSelectedId] = useState(null);
    const [list, setList] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [organizationType, setOrganizationType] = useState(0); // 0 - Организация, 1 - ИП

    const onChange = useCallback((id) => {
    setTab(id);
    localStorage.setItem('currentPersonalAccountTab', id);
    getData();
  }, []);

    const [tabData, setTabData] = useState([]);
    const [data, setData] = useState(null);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);

    const openModal = () => {
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
    };

    const handleTypeChange = (event) => {
        setOrganizationType(Number(event.target.value));
    };

    useEffect(() => {
        const fetchData = async () => {
            try {
                const accessTokenFromCookie = Cookies.get('access_token');

                const response = await fetch('/rest/v1/profile/companies', {
                    method: 'GET',
                    headers: {
                        'Authorization': `Bearer ${accessTokenFromCookie}`,
                        'Content-Type': 'application/json'
                    },
                });

                if (!response.ok) {
                    console.log(response.status);
                    let errorMessage = `Ошибка HTTP: ${response.status} - ${response.statusText}`;
                    try {
                        const errorData = await response.json();
                        if (errorData.message) {
                            errorMessage += `. Сообщение: ${errorData.message}`;
                        }
                        if (errorData.code) {
                            errorMessage += `. Код ошибки: ${errorData.code}`;
                        }
                    } catch (jsonError) {
                        console.error("Не удалось распарсить JSON ошибки:", jsonError);
                    }
                    throw new Error(errorMessage);
                }

                const data = await response.json();
                setData(data);
                console.log(data);
                var organizationsArray = [];
        var count = 1;

        for (var i = 0; i < data.companies.length; i++) {
            organizationsArray.push({ id: (data.companies[i].company_id).toString(), text: "Организация №" + (i + 1)});
        }
        if (organizationsArray.length > 0) {
        setTab(organizationsArray[0].id);}
        setTabData(organizationsArray);
                setError(null);
            } catch (err) {
                setError(`Ошибка при получении данных: ${err.message}`);
                setData(null);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [list]);

    let content;

    if (loading) {
        content = <div>Загрузка данных...</div>;
    } else if (error) {
        content = <div>Ошибка: {error}</div>;
    } else if (!data) { // Возвращаемся к оригинальной проверке
        content = <div>Данные не найдены.</div>;
    } else {
        content = (<div className={styles.not_found}><img className={styles.image} src={not_found} alt="not_found"/><p className={styles.text_not_found}>Организаций не найдено</p><p onClick={handleCreate} className={styles.text_add}>+ Добавить</p></div>);
        if (data.companies.length != 0) {
        content = (
            <div className={styles.data}>
                {selectedId == null && (<div><OrganizationsList setSelectedId={setSelectedId} setList={setList} data={data.companies}/><p onClick={handleCreate} className={styles.text_add}>+ Добавить</p></div>)}
                {selectedId != null && (<OrganizationData id={selectedId} setDataParent={setData} setSelectedId={setSelectedId} setIsNew={setIsNew} isNew={isNew} setList={setList}/>)}
            </div>
        );}
    }

    function create() {
    // Проверяем, есть ли уже вкладка с созданием
    const existingCreationTab = tabData.find(tab => tab.text.includes('(создание)'));

    // Если такая вкладка уже есть, просто переключаемся на нее
    if (existingCreationTab) {
        setTab(existingCreationTab.id);
        setIsNew(true);
        return;
    }

    // Если нет - создаем новую
    const newTab = {
        id: (tabData.length + 1).toString(),
        text: `Организация №${tabData.length + 1} (создание)`
    };

    setTabData([...tabData, newTab]);
    setTab(newTab.id);
    setIsNew(true);
    setNewId(tabData.length + 1);
}

function tabCreated() {

    // Находим текущую вкладку
    const currentTabIndex = tabData.findIndex(tab => tab.id === newId);
    alert(newId);
    console.log(tabData);
    alert(currentTabIndex);

    if (currentTabIndex === -1) return;

    // Создаем обновленный массив вкладок
    const updatedTabs = [...tabData];

    // Удаляем "(создание)" из названия текущей вкладки
    updatedTabs[currentTabIndex] = {
        ...updatedTabs[currentTabIndex],
        text: updatedTabs[currentTabIndex].text.replace(' (создание)', '')
    };

    setTabData(updatedTabs);

}

    function getData() {

    }

    function handleCreate() {
        openModal();
    }

    function handleCreate1() {
        closeModal();
        setIsNew(true);
        setList(false);
        // Здесь можно передать organizationType в компонент создания
    }

    return (
        <div className={styles.main_block}>
            {data != null && list && data.companies.length != 0 && <div className={styles.data}><OrganizationsList setList={setList} setSelectedId={setSelectedId} data={data.companies}/><p onClick={handleCreate} className={styles.text_add}>+ Добавить</p></div>}
            {data != null && list && data.companies.length == 0 && <div className={styles.not_found}><img className={styles.image} src={not_found} alt="not_found"/><p className={styles.text_not_found}>Организаций не найдено</p><p onClick={handleCreate} className={styles.text_add}>+ Добавить</p></div>}
            {!list && isNew == false && (content)}
            {!list && isNew == true && (
                <div className={styles.data}>
                    <OrganizationData
                        setSelectedId={setSelectedId}
                        setIsNew={setIsNew}
                        isNew={isNew}
                        setDataParent={setData}
                        setList={setList}
                        organizationType1={organizationType} // Передаем тип организации
                    />
                </div>
            )}

            <Modal
                isOpen={isModalOpen}
                onClose={closeModal}
                title="Выбор типа"
            >
                <div className={styles.radioGroup}>
                    <label className={styles.radioLabel}>
                        <input
                            type="radio"
                            value={0}
                            checked={organizationType === 0}
                            onChange={handleTypeChange}
                            className={styles.radioInput}
                        />
                        Организация
                    </label>
                    <label className={styles.radioLabel}>
                        <input
                            type="radio"
                            value={1}
                            checked={organizationType === 1}
                            onChange={handleTypeChange}
                            className={styles.radioInput}
                        />
                        Индивидуальный предприниматель
                    </label>
                </div>
                <button className={styles.btn_change} onClick={handleCreate1}>Создать</button>
            </Modal>
        </div>
    );
}