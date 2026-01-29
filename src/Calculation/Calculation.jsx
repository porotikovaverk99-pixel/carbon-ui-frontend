import React, { useState, useCallback, useEffect } from "react";
import styles from "./Calculation.module.css";
import Input from "../Input/Input.jsx";
import Table from "../TableEdit/TableEdit.jsx";
import CalcValue from '../CalcValue/CalcValue.jsx';

export default function Calculation({ id, data, backClick, onSave, onCreate }) {
  // Локальное состояние для редактируемых данных
  const [localData, setLocalData] = useState(null);
  const [curr, setCurr] = useState("");
  const [open, setOpen] = useState(false);

  const content = [
    { name: "Поглощение" },
    { name: "Выбросы" }
  ];

  // Синхронизация при изменении `data` (например, при переключении объекта)
  useEffect(() => {
    if (data) {
      setLocalData({ ...data });
    }
  }, [data]);

  // Поля формы (даты, площадь и т.д.)
  const [inputs, setInputs] = useState([]);
  const [originalInputs, setOriginalInputs] = useState([]);

  // Инициализация inputs
  useEffect(() => {
    if (!localData) return;

    const initialInputs = [
      {
        id: "creation_date",
        label: "Дата создания",
        value: localData.start ? localData.start.toISOString().split("T")[0] : "",
        required: true,
        error: false,
        errorMessage: "Не указана дата создания",
        type: "date",
      },
      {
        id: "place",
        label: "Координаты",
        value: localData.place || "",
        required: true,
        error: false,
        errorMessage: "Не указаны координаты",
        type: "text",
      },
      {
        id: "sq",
        label: "Площадь участка",
        value: localData.sq || "",
        required: true,
        error: false,
        errorMessage: "Не указана площадь участка",
        type: "number",
      },
      {
        id: "age",
        label: "Срок (лет)",
        value: localData.age || "",
        required: true,
        error: false,
        errorMessage: "Не указан срок",
        type: "number",
      }
    ];

    setInputs(initialInputs);
    setOriginalInputs(initialInputs);
  }, [localData]);

  // Изменение в inputs
  const handleInputChange = (inputId, value) => {
    setInputs((prev) =>
      prev.map((input) =>
        input.id === inputId
          ? {
              ...input,
              value,
              error: false,
              errorMessage: input.required && !value.trim() ? input.errorMessage : "",
            }
          : input
      )
    );
  };

  // Изменение в таблицах
  const handleTableChange = (field, newData) => {
    setLocalData((prev) => ({
      ...prev,
      [field]: newData
    }));
  };

  // Сохранение всех изменений
  const handleSave = () => {
    const formValues = inputs.reduce((acc, input) => {
      acc[input.id] = input.value;
      return acc;
    }, {});

    const updatedData = {
      ...localData,
      ...formValues,
      start: formValues.creation_date ? new Date(formValues.creation_date) : null,
    };

    if (onSave) onSave(updatedData);
  };

  const handleCreate = () => {
    const formValues = inputs.reduce((acc, input) => {
      acc[input.id] = input.value;
      return acc;
    }, {});

    const createdData = {
      ...localData,
      ...formValues,
      start: formValues.creation_date ? new Date(formValues.creation_date) : null,
    };

    if (onCreate) onCreate(createdData);
  };

  const handleCancel = () => {
    setInputs([...originalInputs]);
  };

  const hasChanges =
    JSON.stringify(inputs) !== JSON.stringify(originalInputs) ||
    JSON.stringify(localData) !== JSON.stringify(data);

  const showClick = () => {
    setLocalData((prev) => ({ ...prev, show: !prev.show }));
  };

  // Заголовки таблиц
  const headers = [
    { name: "Пул", editable: false, width: "40%" },
    { name: "Поступления", editable: true, width: "30%" },
    { name: "Потери", editable: true, width: "30%" }
  ];

  const headers_emissions = [
    { name: "Параметр", editable: false, width: "60%" },
    { name: "Значение", editable: true, width: "40%" }
  ];

  const headers_values = [
    { name: "Баланс, т С экв", editable: true, width: "33%" },
    { name: "Поглощение, т С экв", editable: true, width: "33%" },
    { name: "Выбросы, т С экв", editable: true, width: "34%" }
  ];

  const headers_biomass = [
    { name: "Биомасса", editable: false, width: "70%" },
    { name: "Значение", editable: true, width: "30%" },
  ];

  const headers_soil = [
    { name: "Почва", editable: false, width: "70%" },
    { name: "Значение", editable: true, width: "30%" },
  ];

  const headers_soil_type = [
    { name: "Тип почвы", editable: false, width: "50%" },
    { name: "c_manure", editable: true, width: "50%" },
  ];

  const headers_number_of_animals = [
    { name: "Поголовье животных", editable: false, width: "50%" },
    { name: "c_manure", editable: true, width: "50%" },
  ];

  const headers_hay_harvest = [
    { name: "Сбор сена", editable: false, width: "50%" },
    { name: "c_hey", editable: true, width: "50%" },
  ];

  const headers_forage_preparation = [
    { name: "Заготовка зеленого корма", editable: false, width: "50%" },
    { name: "c_hey", editable: true, width: "50%" },
  ];

  const headers_soil_forest = [
    { name: "Почва", editable: false, width: "50%" },
    { name: "c_manure", editable: true, width: "50%" },
  ];

  const headers_litter = [
    { name: "Подстилка", editable: false, width: "50%" },
    { name: "c_manure", editable: true, width: "50%" },
  ];

  const headers_undergrowth = [
    { name: "Подрост", editable: false, width: "50%" },
    { name: "c_manure", editable: true, width: "50%" },
  ];

  const headers_tree_stand = [
    { name: "Древостой", editable: false, width: "50%" },
    { name: "c_manure", editable: true, width: "50%" },
  ];

  if (!localData) return <div>Загрузка...</div>;

  return (
    <div className={styles.projects}>
      <div className={styles.head}>
        <button className={styles.btnTo} onClick={backClick}>Назад</button>
        <p className={styles.header}>{localData.desc}</p>
      </div>

      {/* Группы полей */}
      <div className={styles.inputs}>
        {inputs
          .filter((input) => input.id === "creation_date" || input.id === "age")
          .map((input) => (
            <Input
              key={input.id}
              type={input.type}
              lang="ru"
              header={input.label}
              value={input.value}
              onChange={(e) => handleInputChange(input.id, e.target.value)}
              error={false}
              errorMessage={input.errorMessage}
              options={input.options}
              errorVisible={false}
            />
          ))}
      </div>
      <div className={styles.inputs}>
        {inputs
          .filter((input) => input.id === "place" || input.id === "sq")
          .map((input) => (
            <Input
              key={input.id}
              type={input.type}
              lang="ru"
              header={input.label}
              value={input.value}
              onChange={(e) => handleInputChange(input.id, e.target.value)}
              error={false}
              errorMessage={input.errorMessage}
              options={input.options}
              errorVisible={false}
            />
          ))}
      </div>


      {/* Таблица значений */}
      <div className={styles.tableMain}>
        <Table
          headers={headers_values}
          data={localData.valuesData}
          onDataChange={(newData) => handleTableChange("valuesData", newData)}
        />
      </div>

      {id > -1 && (
        <>
          {/* Основная таблица пулов */}
            <div className={styles.valuesBlock}>
                <div className={styles.values}>
                    <CalcValue header={"Биомасса, С"} plus={4000} minus={2000} isEditable={true}/>
                    <CalcValue header={"Мортмасса, С"} plus={4000} minus={4000} isEditable={true}/>
                </div>
                <div className={styles.values}>
                    <CalcValue header={"Подстилка, С"} plus={5000} minus={1000} isEditable={true}/>
                    <CalcValue header={"Почва, С"} plus={7000} minus={8000} isEditable={true}/>
                </div>
                </div>


          {true && (
            <div>
              <div className={styles.table}>

                <div className={`${styles.common_block} ${(curr === "Поглощение" && open == false) ? styles.common_block_curr : ''}`}>
            <div className={styles.block} key={content.id} onClick={() => {setOpen(false); if (curr == "Поглощение") {setOpen(!open)}; setCurr("Поглощение"); }}>

                <p className={styles.block_name}>Поглощение</p>
                <i className={`${styles.arrow} ${(open === false && curr === "Поглощение") ? styles.up : styles.down}`}></i>
            </div>
            <div className={styles.common_values}>
                <Table
                  headers={headers_biomass}
                  data={localData.biomass}
                  onDataChange={(newData) => handleTableChange("biomass", newData)}
                  type={"2"}
                />
                {localData.soil && (
                  <div style={{ marginTop: '20px' }}>
                    <Table
                      headers={headers_soil}
                      data={localData.soil}
                      onDataChange={(newData) => handleTableChange("soil", newData)}
                      type={"2"}
                    />
                  </div>
                )}
            </div>
                </div>
              </div>

              <div className={styles.table}>
                <div className={`${styles.common_block} ${(curr === "Выбросы" && open == false) ? styles.common_block_curr : ''}`}>
            <div className={styles.block} key={content.id} onClick={() => {setOpen(false); if (curr == "Выбросы") {setOpen(!open)}; setCurr("Выбросы"); }}>

                <p className={styles.block_name}>Выбросы</p>
                <i className={`${styles.arrow} ${(open === false && curr === "Выбросы") ? styles.up : styles.down}`}></i>
            </div>
            <div className={styles.common_values}>
                <Table
                  headers={headers_emissions}
                  data={localData.emissionsData}
                  onDataChange={(newData) => handleTableChange("emissionsData", newData)}
                  type={"2"}
                />
                </div>
                </div>
              </div>

              <div className={styles.table}>
                <div className={`${styles.common_block} ${(curr === "Ввод информации" && open == false) ? styles.common_block_curr : ''}`}>
            <div className={styles.block} key={content.id} onClick={() => {setOpen(false); if (curr == "Ввод информации") {setOpen(!open)}; setCurr("Ввод информации"); }}>

                <p className={styles.block_name}>Ввод информации</p>
                <i className={`${styles.arrow} ${(open === false && curr === "Ввод информации") ? styles.up : styles.down}`}></i>
            </div>
            <div className={styles.common_values}>
                {localData.type == 0 &&
                    <>
                <Table
                  headers={headers_soil_type}
                  data={localData.soilType}
                  onDataChange={(newData) => handleTableChange("soilType", newData)}
                  type={"2"}
                />
                <div className={styles.addBlock}><button className={styles.btnAdd}>Добавить</button></div>
                <div style={{ marginTop: '20px' }}>
                <Table
                  headers={headers_number_of_animals}
                  data={localData.numberOfAnimals}
                  onDataChange={(newData) => handleTableChange("numberOfAnimals", newData)}
                  type={"2"}
                />
                <div className={styles.addBlock}><button className={styles.btnAdd}>Добавить</button></div>
                </div>
                <div style={{ marginTop: '20px' }}>
                <Table
                  headers={headers_hay_harvest}
                  data={localData.hayHarvest}
                  onDataChange={(newData) => handleTableChange("hayHarvest", newData)}
                  type={"2"}
                />
                <div className={styles.addBlock}><button className={styles.btnAdd}>Добавить</button></div>
                </div>
                <div style={{ marginTop: '20px' }}>
                <Table
                  headers={headers_forage_preparation}
                  data={localData.foragePreparation}
                  onDataChange={(newData) => handleTableChange("foragePreparation", newData)}
                  type={"2"}
                />
                <div className={styles.addBlock}><button className={styles.btnAdd}>Добавить</button></div>
                </div>
                </>
                }

                {localData.type == 1 &&
                    <>
                <Table
                  headers={headers_tree_stand}
                  data={localData.treeStand}
                  onDataChange={(newData) => handleTableChange("treeStand", newData)}
                  type={"2"}
                />
                <div className={styles.addBlock}><button className={styles.btnAdd}>Добавить</button></div>
                <div style={{ marginTop: '20px' }}>
                <Table
                  headers={headers_undergrowth}
                  data={localData.undergrowth}
                  onDataChange={(newData) => handleTableChange("undergrowth", newData)}
                  type={"2"}
                />
                <div className={styles.addBlock}><button className={styles.btnAdd}>Добавить</button></div>
                </div>
                <div style={{ marginTop: '20px' }}>
                <Table
                  headers={headers_soil_forest}
                  data={localData.soilForest}
                  onDataChange={(newData) => handleTableChange("soilForest", newData)}
                  type={"2"}
                />
                <div className={styles.addBlock}><button className={styles.btnAdd}>Добавить</button></div>
                </div>
                <div style={{ marginTop: '20px' }}>
                <Table
                  headers={headers_litter}
                  data={localData.litter}
                  onDataChange={(newData) => handleTableChange("litter", newData)}
                  type={"2"}
                />
                <div className={styles.addBlock}><button className={styles.btnAdd}>Добавить</button></div>
                </div>
                </>
                }
              </div>
              </div>
                </div>


            </div>
          )}
        </>
      )}

      {/* Кнопки */}
      <div className={styles.buttons}>
        {id === -1 ? (
          <button className={styles.btnCreate} onClick={handleCreate}>
            Создать
          </button>
        ) : true ? (
          <div className={styles.btns}>
            <button className={styles.btnSecondary} onClick={handleCancel}>
              Отменить
            </button>
            <button className={styles.btnPrimary} onClick={handleSave}>
              Сохранить
            </button>
          </div>
        ) : null}
      </div>
    </div>
  );
}