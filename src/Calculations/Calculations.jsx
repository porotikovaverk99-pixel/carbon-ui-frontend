import React, { useState, useCallback } from "react";
import styles from "./Calculations.module.css";
import InfoBlock from '../InfoBlock/InfoBlock.jsx';
import Header from '../Header/Header.jsx';
import PersonalData from '../PersonalData/PersonalData.jsx';
import Organizations from '../Organizations/Organizations.jsx';
import ProjectCardGroup from '../ProjectCardGroup/ProjectCardGroup.jsx';
import ProjectList from '../ProjectList/ProjectList.jsx';
import TabsHorizontal from '../TabsHorizontal/TabsHorizontal.jsx';
import AboutCard from '../AboutCard/AboutCard.jsx';
import SensorsPage from '../SensorsPage/SensorsPage.jsx';
import ContentBlockLine from '../ContentBlockLine/ContentBlockLine.jsx';
import back from '../images/back.png';
import Calculation from '../Calculation/Calculation.jsx';
import Input from '../Input/Input.jsx';

export default function Calculations(props) {

    const [tab, setTab] = useState(1);
    const onChange = useCallback((id) => {
    setTab(id);
    localStorage.setItem('currentProjectTab', id);
  }, []);

  const [id, setId] = useState(null);

  const [inputs, setInputs] = useState([
        {
            id: 'script',
            label: 'Сценарий',
            value: null,
            required: true,
            error: false,
            errorMessage: 'Не выбрана организация',
            type: 'select',
            options: [{"id": 0, "name": "Базовый"}, {"id": 1, "name": "Дополнительный"}, {"id": 2, "name": "Альтернативный"}]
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

  const soilTypeData = [
  {
    col1: "Дата проб / данные карт",
    col2: "2025-09-05",
    fieldType: "date"
  },
  {
    col1: "Тип почвы",
    col2: "1", // значение должно соответствовать value из options
    fieldType: "select",
    options: [
      { value: "1", label: "Чернозём" },
      { value: "2", label: "Подзолистая" },
      { value: "3", label: "Серозём" },
      { value: "4", label: "Болотная" }
    ]
  },
  {
    col1: "Площадь, га",
    col2: 5000,
    fieldType: "number"
  },
  {
    col1: "Координаты",
    col2: "12.24.4667",
    fieldType: "text"
  }
];

    const numberOfAnimals = [
  {
    col1: "Дата",
    col2: "2025-09-05",
    fieldType: "date"
  },
  {
    col1: "Категория",
    col2: "1", // значение должно соответствовать value из options
    fieldType: "select",
    options: [
      { value: "1", label: "Коровы" },
      { value: "2", label: "Овцы" },
      { value: "3", label: "Козы" }
    ]
  },
  {
    col1: "Количество",
    col2: 5,
    fieldType: "number"
  }

];

    const hayHarvest = [
  {
    col1: "Дата сбора",
    col2: "2025-09-05",
    fieldType: "date"
  },
  {
    col1: "Координаты",
    col2: "13.24.4456", // значение должно соответствовать value из options
    fieldType: "text",
  },
  {
    col1: "Вес сухого вещества, т",
    col2: 10,
    fieldType: "number"
  }

];

    const foragePreparation = [
  {
    col1: "Дата сбора",
    col2: "2025-09-05",
    fieldType: "date"
  },
  {
    col1: "Координаты",
    col2: "45.67.4466", // значение должно соответствовать value из options
    fieldType: "text",
  },
  {
    col1: "Вес сухого вещества, т",
    col2: 15,
    fieldType: "number"
  }

];

  const soilForest = [
        {
    col1: "№",
    col2: 1,
    fieldType: "number"
  },
  {
    col1: "Дата сбора",
    col2: "2025-09-05",
    fieldType: "date"
  },
  {
    col1: "Координаты",
    col2: "45.67.4466", // значение должно соответствовать value из options
    fieldType: "text",
  },
    {
    col1: "Метод высушивания",
    col2: "1", // значение должно соответствовать value из options
    fieldType: "select",
    options: [
      { value: "1", label: "Стандартный" },
      { value: "2", label: "Не стандартный" }
    ]
  },
  {
    col1: "Масса пробы",
    col2: 100,
    fieldType: "number"
  },
  {
    col1: "Вес сухой пробы",
    col2: 150,
    fieldType: "number"
  },

];

    const litter = [
        {
    col1: "№",
    col2: 1,
    fieldType: "number"
  },
  {
    col1: "Дата сбора",
    col2: "2025-09-05",
    fieldType: "date"
  },
  {
    col1: "Координаты",
    col2: "45.67.4455", // значение должно соответствовать value из options
    fieldType: "text",
  },
  {
    col1: "Глубина пробы, см",
    col2: 50,
    fieldType: "number"
  },
    {
    col1: "Метод анализа",
    col2: "2", // значение должно соответствовать value из options
    fieldType: "select",
    options: [
      { value: "1", label: "Стандартный" },
      { value: "2", label: "Не стандартный" }
    ]
  },

  {
    col1: "Масса объемная, г см³",
    col2: 25,
    fieldType: "number"
  },

];

    const undergrowth = [
  {
    col1: "Дата замера",
    col2: "2025-09-05",
    fieldType: "date"
  },

    {
    col1: "Порода",
    col2: "2", // значение должно соответствовать value из options
    fieldType: "select",
    options: [
      { value: "1", label: "Ель" },
      { value: "2", label: "Сосна" },
      { value: "3", label: "Береза" }
    ]
  },

  {
    col1: "Высота дерева, м",
    col2: 4,
    fieldType: "number"
  },
  {
    col1: "Диаметр ствола, см",
    col2: 30,
    fieldType: "number"
  },

];

    const treeStand = [
  {
    col1: "Дата замера",
    col2: "2025-09-05",
    fieldType: "date"
  },

    {
    col1: "Порода",
    col2: "2", // значение должно соответствовать value из options
    fieldType: "select",
    options: [
      { value: "1", label: "Ель" },
      { value: "2", label: "Сосна" },
      { value: "3", label: "Береза" }
    ]
  },

  {
    col1: "Высота дерева, м",
    col2: 4,
    fieldType: "number"
  },
  {
    col1: "Диаметр ствола, см",
    col2: 30,
    fieldType: "number"
  },

];


  var data = [
        {id: 1, type: 0, name: "Пашня", desc: "Ходят кони", start: new Date("2020-01-26"), project: "Покровский", place: "11.11.1111", sq: 1000, age: 1, in: 10000,
            out: 5000, balance: 4000, takeover: -4000, emissions: 8000, valuesData: [
    { col1: 4000, col2: -4000, col3: 8000, fieldType: "number" }], biomass: [
    { col1: "Поглощение углерода при фотосинтезе, тон C год", col2: -4000}], soil: [
    { col1: "Поступление углерода в почвы с навозом и пометом пастбищных животных и птицы, тонн С", col2: 10000}], tableData:
            [
    { col1: 'Биомасса, C', col2: 4000, col3: 2000},
    { col1: 'Мортмасса, C', col2: 4000, col3: 4000},
    { col1: 'Подстилка, C', col2: 5000, col3: 1000},
    { col1: 'Почва, C', col2: 7000, col3: 8000},
  ], emissionsData: [
    { col1: 'Пожары', col2: 4000, fieldType: "number"},
    { col1: 'Осушение', col2: 3000, fieldType: "number"},
    { col1: 'Эрозия и дефляция', col2: 5000, fieldType: "number"},
    { col1: 'Вынос при сенокошении', col2: 1000, fieldType: "number"},
    { col1: 'Вынос при выпасе', col2: 1500, fieldType: "number"},
    { col1: 'Вынос при заготовках зеленого корма', col2: 3000, fieldType: "number"},
    { col1: 'Потери почвенного C с дыханием почв, тонн C', col2: 10000, fieldType: "number"},
  ], soilType: soilTypeData, numberOfAnimals: numberOfAnimals, hayHarvest: hayHarvest, foragePreparation: foragePreparation},
        {id: 2, type: 1, name: "Лесовосстановление", desc: "Лес дремучий", start: new Date("2021-11-04"), project: "Покровский", place: "22.11.1111", sq: 2000, age: 2, in: 5000,
            out: 7000, balance: 4000, takeover: -4000, emissions: 8000, valuesData: [
    { col1: 4000, col2: -4000, col3: 8000 }], biomass: [
    { col1: "Запас в пуле биомассы, т С год", col2: 1000, fieldType: "number"},
    { col1: "Запас в пуле подстилки, т С год", col2: 2000, fieldType: "number"},
    { col1: "Запас в пуле почв, т С год", col2: 3000, fieldType: "number"}], tableData:
[
    { col1: 'Биомасса, C', col2: 4000, col3: 2000},
    { col1: 'Мортмасса, C', col2: 4000, col3: 4000},
    { col1: 'Подстилка, C', col2: 5000, col3: 1000},
    { col1: 'Почва, C', col2: 7000, col3: 8000},
  ], emissionsData: [
    { col1: 'Пожары', col2: 4000, fieldType: "number"},
    { col1: 'Осушение', col2: 3000, fieldType: "number"},
    { col1: 'Эрозия и дефляция', col2: 5000, fieldType: "number"},
    { col1: 'Вынос при сенокошении', col2: 1000, fieldType: "number"},
    { col1: 'Вынос при выпасе', col2: 1500, fieldType: "number"},
    { col1: 'Вынос при заготовках зеленого корма', col2: 3000, fieldType: "number"},
    { col1: 'Потери почвенного C с дыханием почв, тонн C', col2: 10000, fieldType: "number"}
  ], soilForest: soilForest, litter: litter, undergrowth: undergrowth, treeStand: treeStand}

    ];

  if (props.id == 0 ) {data = []}

  const newData = {id: null, name: null, desc: null, start: null, project: null, place: null, sq: null, age: null, in: null,
            out: null, balance: null, takeover: null, emissions: null, tableData:
            null, emissionsData: null}

  function handleBack() {
      setId(null);
  }

  return (
    <div className={styles.projects}>
        <button className={styles.calcBtn} onClick={() => props.setTab(7)}>{"Калькулятор 8"}</button>
        <button className={styles.calcBtn} onClick={() => props.setTab(9)}>{"Калькулятор 10"}</button>
        {id == null ?
            (<>{inputs.map((input, index) => (
                    <div key={input.id} className={styles.inputs}>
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
                        ))}{tab === 1 && <ProjectCardGroup type={1} data={data} setId={setId}/>}
                </>)
            : (<Calculation
  id={id}
  backClick={handleBack}
  data={id === -1 ? newData : data[id - 1]}
  onSave={(updatedData) => {
    // Обнови data в списке или отправь на сервер
    console.log("Сохранено:", updatedData);
  }}
  onCreate={(newData) => {
    // Добавь новый объект в список
    console.log("Создано:", newData);
  }}
/>)
        }

    </div>
  )

}