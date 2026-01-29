import React, { useState, useCallback, useEffect } from "react";
import styles from "./Calculator10.module.css";
import InfoBlock from '../InfoBlock/InfoBlock.jsx';
import Header from '../Header/Header.jsx';
import Input from '../Input/Input.jsx';

export default function Calculator10() {
    const [data, setData] = useState({
        region: "",
        areaHa: 0,
        yHey: 0,
        pastureFeed: 0,
        yGreen: 0,
        peatArea: 0,
        canalShare: 0,
        fireType: "annual",
        fireArea: 0,
        mb: null
    });

    const [animalRows, setAnimalRows] = useState([{ id: 1, livestock_cat: "", head_count: 0 }]);
    const [pastureRows, setPastureRows] = useState([{ id: 1, code: "", area_ha: 0 }]);

    const [dictionaries, setDictionaries] = useState({
        regions: [],
        animalCategories: [],
        pastureTypes: []
    });

    const [calculations, setCalculations] = useState({
        deltaMineral: null,
        sumPeat: null,
        sumFire: null
    });

    const [results, setResults] = useState({
        delta_mineral_c: 0,
        peat_ghg: { CO2: 0, CH4: 0, N2O: 0 },
        fire_ghg: { CO2: 0, CH4: 0, N2O: 0, CO: 0, NOx: 0 },
        total_balance_c: 0,
        error: null
    });

    const [loading, setLoading] = useState(false);

    const prefix = "/rest";

    // Функция fetch
    const apiFetch = async (url, options = {}) => {
        const response = await fetch(url, options);

        if (!response.ok) {
            let errorMessage = `Ошибка HTTP: ${response.status}`;
            try {
                const errorText = await response.text();
                if (errorText) {
                    errorMessage += ` - ${errorText}`;
                }
            } catch (e) {
                console.error("Не удалось прочитать ошибку:", e);
            }
            throw new Error(errorMessage);
        }

        return response.json();
    };

    // Загрузка всех справочников
    useEffect(() => {
        loadDictionaries();
    }, []);

    const loadDictionaries = async () => {
        setLoading(true);
        try {
            const [regions, livestockData, pastureData] = await Promise.all([
                apiFetch(prefix + '/api/regions').catch(() => []),
                apiFetch(prefix + '/api/dict/livestock').catch(() => ({ category: [] })),
                apiFetch(prefix + '/api/dict/rpasture').catch(() => ({ respiration_pasture: [] }))
            ]);

            setDictionaries({
                regions: regions || [],
                animalCategories: livestockData?.category || [],
                pastureTypes: pastureData?.respiration_pasture || []
            });

        } catch (error) {
            console.error('Ошибка загрузки справочников:', error);
        } finally {
            setLoading(false);
        }
    };

    // Обработчики изменения основных полей
    const handleInputChange = useCallback((field, value) => {
        setData(prev => ({
            ...prev,
            [field]: value
        }));
    }, []);

    // Управление строками животных
    const addAnimalRow = () => {
        setAnimalRows(prev => [...prev, {
            id: Date.now(),
            livestock_cat: "",
            head_count: 0
        }]);
    };

    const updateAnimalRow = (id, field, value) => {
        setAnimalRows(prev => prev.map(row =>
            row.id === id ? { ...row, [field]: value } : row
        ));
    };

    const removeAnimalRow = (id) => {
        if (animalRows.length > 1) {
            setAnimalRows(prev => prev.filter(row => row.id !== id));
        }
    };

    // Управление строками агроландшафтов
    const addPastureRow = () => {
        setPastureRows(prev => [...prev, {
            id: Date.now(),
            code: "",
            area_ha: 0
        }]);
    };

    const updatePastureRow = (id, field, value) => {
        setPastureRows(prev => prev.map(row =>
            row.id === id ? { ...row, [field]: value } : row
        ));
    };

    const removePastureRow = (id) => {
        if (pastureRows.length > 1) {
            setPastureRows(prev => prev.filter(row => row.id !== id));
        }
    };

    // Сбор данных для отправки
    const collectPayload = () => {
        const filteredAnimals = animalRows
            .filter(row => row.head_count > 0 && row.livestock_cat)
            .map(row => ({
                livestock_cat: row.livestock_cat,
                head_count: +row.head_count
            }));

        const filteredPastures = pastureRows
            .filter(row => row.area_ha > 0 && row.code)
            .map(row => ({
                code: row.code,
                area_ha: +row.area_ha
            }));

        return {
            region_id: +data.region,
            area_ha: +data.areaHa,

            // 10.1
            animals: filteredAnimals,
            y_hey: +data.yHey,
            pasture_feed: +data.pastureFeed,
            y_green: +data.yGreen,
            pasture_areas: filteredPastures,

            // 10.2
            peat_area: +data.peatArea,
            canal_share: +data.canalShare,

            // 10.3
            fire_area: +data.fireArea,
            fire_type: data.fireType,
            mb_t_ha: data.mb ? +data.mb : null
        };
    };

    // Отправка формы
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!data.region) {
            alert('Выберите регион');
            return;
        }

        const payload = collectPayload();

        // Валидация животных
        if (payload.animals.length === 0) {

        }

        setLoading(true);
        try {
            const result = await apiFetch(prefix + '/api/calc10', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(payload)
            });

            // Обновление расчетов для UI
            setCalculations({
                deltaMineral: result.delta_mineral_c,
                sumPeat: result.peat_ghg?.CO2,
                sumFire: result.fire_ghg?.CO2
            });

            // Обновление результатов для отображения
            setResults({
                delta_mineral_c: result.delta_mineral_c || 0,
                peat_ghg: result.peat_ghg || { CO2: 0, CH4: 0, N2O: 0 },
                fire_ghg: result.fire_ghg || { CO2: 0, CH4: 0, N2O: 0, CO: 0, NOx: 0 },
                total_balance_c: result.total_balance_c || 0,
                error: null
            });

        } catch (error) {
            console.error('Ошибка:', error);

            // Устанавливаем нулевые значения при ошибке
            setResults({
                delta_mineral_c: 0,
                peat_ghg: { CO2: 0, CH4: 0, N2O: 0 },
                fire_ghg: { CO2: 0, CH4: 0, N2O: 0, CO: 0, NOx: 0 },
                total_balance_c: 0,
                error: error.message
            });
        } finally {
            setLoading(false);
        }
    };

    // Функция форматирования значений
    const formatValue = (value, unit = '') => {
        return value !== null && !isNaN(value) ? `= ${Number(value).toFixed(2)} ${unit}` : '';
    };

    // Функция для форматирования чисел
    const formatNumber = (num) => {
        if (num === null || num === undefined) return '0.00';
        return Number(num).toFixed(2);
    };

    if (loading && dictionaries.regions.length === 0) {
        return (
            <div className={styles.calculator}>
                <Header>Калькулятор выбросов и поглощений (пп. 10.1‑10.3)</Header>
                <div className={styles.loading}>Загрузка справочников...</div>
            </div>
        );
    }

    return (
        <div className={styles.calculator}>
            <div className={styles.left}>
                <Header>Калькулятор выбросов и поглощений (пп. 10.1‑10.3)</Header>
                <div className={styles.formContainer}>
                    <form onSubmit={handleSubmit} className={styles.calcForm}>

                        {/* 10.1 Изменения в запасах почвенного органического углерода в минеральных почвах */}
                        <details open className={styles.section}>
                            <summary className={styles.sectionSummary}>
                                <p className={styles.block_name}>10.1 Изменения в запасах почвенного органического углерода в минеральных почвах {formatValue(calculations.deltaMineral, 'т C')}</p>
                                <i className={`${styles.arrow} ${true ? styles.up : styles.down}`}></i>
                            </summary>

                            <div className={styles.sectionContent}>
                                <Input
                                    header="Регион"
                                    type="select"
                                    value={data.region}
                                    onChange={(e) => handleInputChange('region', e.target.value)}
                                    options={[
                                        { id: "", name: "—" },
                                        ...dictionaries.regions.map(region => ({
                                            id: region.id,
                                            name: region.name
                                        }))
                                    ]}
                                />

                                <Input
                                    header="Площадь кормовых угодий, га"
                                    type="number"
                                    step="0.0001"
                                    value={data.areaHa}
                                    onChange={(e) => handleInputChange('areaHa', e.target.value)}
                                />

                                {/* Группы животных */}
                                <div className={styles.fieldset}>
                                    <legend className={styles.legend}>Группы животных</legend>
                                    {animalRows.map((row) => (
                                        <div key={row.id} className={styles.animalRow}>
                                            <div className={styles.animalInputs}>
                                                <Input
                                                    header="Категория"
                                                    type="select"
                                                    value={row.livestock_cat}
                                                    onChange={(e) => updateAnimalRow(row.id, 'livestock_cat', e.target.value)}
                                                    options={[
                                                        ...dictionaries.animalCategories.map(cat => ({
                                                            id: cat,
                                                            name: cat
                                                        }))
                                                    ]}
                                                />
                                                <Input
                                                    header="Количество голов"
                                                    type="number"
                                                    step="1"
                                                    min="0"
                                                    value={row.head_count}
                                                    onChange={(e) => updateAnimalRow(row.id, 'head_count', e.target.value)}
                                                    className={styles.smallInput}
                                                />

                                                {row.id !== 1 && (
                                                    <div className={styles.del_group}>
                                                        <p className={styles.minus}>✕</p>
                                                        <button type="button" className={styles.del} onClick={() => removeAnimalRow(row.id)}>Удалить</button>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    ))}

                                    <div className={styles.add_group}>
                                        <p className={styles.plus}>+</p>
                                        <button type="button" className={styles.add} onClick={addAnimalRow}>Добавить группу</button>
                                    </div>
                                </div>

                                <Input
                                    header="(Y_hey) Валовой сбор сена, тонн сух. в-ва год -1"
                                    type="number"
                                    step="0.0001"
                                    value={data.yHey}
                                    onChange={(e) => handleInputChange('yHey', e.target.value)}
                                />

                                <Input
                                    header="(PASTUREfeed) Общее потребление пастбищных кормов всеми категориями пастбищных животных и птицы, тонн кормовых единиц год -1"
                                    type="number"
                                    step="0.0001"
                                    value={data.pastureFeed}
                                    onChange={(e) => handleInputChange('pastureFeed', e.target.value)}
                                />

                                <Input
                                    header="(Y_green) Валовой сбор зеленого корма, силоса и сена на пастбищах, тонн сух. в-ва год -1"
                                    type="number"
                                    step="0.0001"
                                    value={data.yGreen}
                                    onChange={(e) => handleInputChange('yGreen', e.target.value)}
                                />

                                {/* Пастбищные агроландшафты */}
                                <div className={styles.fieldset}>
                                    <legend className={styles.legend}>Агроландшафты (103)</legend>
                                    {pastureRows.map((row) => (
                                        <div key={row.id} className={styles.pastureRow}>
                                            <div className={styles.pastureInputs}>
                                                <Input
                                                    header="Тип агроландшафта"
                                                    type="select"
                                                    value={row.code}
                                                    onChange={(e) => updatePastureRow(row.id, 'code', e.target.value)}
                                                    options={[
                                                        ...dictionaries.pastureTypes.map(pasture => ({
                                                            id: pasture.code,
                                                            name: pasture.name
                                                        }))
                                                    ]}
                                                />
                                                <Input
                                                    header="Площадь, га"
                                                    type="number"
                                                    step="0.0001"
                                                    value={row.area_ha}
                                                    onChange={(e) => updatePastureRow(row.id, 'area_ha', e.target.value)}
                                                    className={styles.smallInput}
                                                />

                                                {row.id !== 1 && (
                                                    <div className={styles.del_group}>
                                                        <p className={styles.minus}>✕</p>
                                                        <button type="button" className={styles.del} onClick={() => removePastureRow(row.id)}>Удалить</button>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    ))}

                                    <div className={styles.add_group}>
                                        <p className={styles.plus}>+</p>
                                        <button type="button" className={styles.add} onClick={addPastureRow}>Добавить агроландшафт</button>
                                    </div>
                                </div>
                            </div>
                        </details>

                        {/* 10.2 Осушенные торфяники */}
                        <details className={styles.section}>
                            <summary className={styles.sectionSummary}>
                                <p className={styles.block_name}>10.2 Осушенные торфяники {formatValue(calculations.sumPeat, 'т CO₂‑экв')}</p>
                                <i className={`${styles.arrow} ${true ? styles.up : styles.down}`}></i>
                            </summary>
                            <div className={styles.sectionContent}>
                                <div className={styles.inputRow}>
                                    <Input
                                        header="Площадь, га"
                                        type="number"
                                        step="0.0001"
                                        value={data.peatArea}
                                        onChange={(e) => handleInputChange('peatArea', e.target.value)}
                                    />
                                    <Input
                                        header="Доля каналов (0–1), по стандарту 0,05"
                                        type="number"
                                        step="0.0001"
                                        value={data.canalShare}
                                        onChange={(e) => handleInputChange('canalShare', e.target.value)}
                                    />
                                </div>
                            </div>
                        </details>

                        {/* 10.3 Пожары */}
                        <details className={styles.section}>
                            <summary className={styles.sectionSummary}>
                                <p className={styles.block_name}>10.3 Пожары {formatValue(calculations.sumFire, 'т CO₂‑экв')}</p>
                                <i className={`${styles.arrow} ${true ? styles.up : styles.down}`}></i>
                            </summary>
                            <div className={styles.sectionContent}>
                                <Input
                                    header="Тип пожара"
                                    type="select"
                                    value={data.fireType}
                                    onChange={(e) => handleInputChange('fireType', e.target.value)}
                                    options={[
                                        { id: "annual", name: "Однолетние" },
                                        { id: "crown", name: "Верховой" },
                                        { id: "surface", name: "Низовой" }
                                    ]}
                                />
                                <div className={styles.inputRow}>
                                    <Input
                                        header="Площадь, га"
                                        type="number"
                                        step="0.0001"
                                        value={data.fireArea}
                                        onChange={(e) => handleInputChange('fireArea', e.target.value)}
                                    />
                                    <Input
                                        header="MB, т/га (опц.)"
                                        type="number"
                                        step="0.0001"
                                        value={data.mb || ''}
                                        onChange={(e) => handleInputChange('mb', e.target.value)}
                                    />
                                </div>
                            </div>
                        </details>

                        <button type="submit" className={styles.submitButton} disabled={loading}>
                            {loading ? 'Расчет...' : 'Рассчитать'}
                        </button>
                    </form>
                </div>
            </div>

            {/* Блок с результатами расчета */}
            <div className={styles.right}>
                <Header>Результаты расчета</Header>
                {results.error && (
                    <div className={styles.errorMessage}>
                        <p>Ошибка при расчете: {results.error}</p>
                    </div>
                )}
                <div className={styles.resultsContainer}>
                    <div className={styles.resultSection}>
                        <p className={styles.resultTitle}>10.1 Изменения в запасах почвенного органического углерода в минеральных почвах</p>
                        <div className={styles.resultRow}>
                            <p>ΔC минеральные почвы:</p>
                            <p className={styles.resultValue}>{formatNumber(results.delta_mineral_c)} т C</p>
                        </div>
                    </div>

                    <div className={styles.resultSection}>
                        <p className={styles.resultTitle}>10.2 Выбросы с осушенных торфяников</p>
                        <div className={styles.resultRow}>
                            <p>CO₂:</p>
                            <p className={styles.resultValue}>{formatNumber(results.peat_ghg.CO2)} т CO₂-экв</p>
                        </div>
                        <div className={styles.resultRow}>
                            <p>CH₄:</p>
                            <p>{formatNumber(results.peat_ghg.CH4)} т CO₂-экв</p>
                        </div>
                        <div className={styles.resultRow}>
                            <p>N₂O:</p>
                            <p>{formatNumber(results.peat_ghg.N2O)} т CO₂-экв</p>
                        </div>
                    </div>

                    <div className={styles.resultSection}>
                        <p className={styles.resultTitle}>10.3 Выбросы от пожаров</p>
                        <div className={styles.resultRow}>
                            <p>CO₂:</p>
                            <p className={styles.resultValue}>{formatNumber(results.fire_ghg.CO2)} т CO₂-экв</p>
                        </div>
                        <div className={styles.resultRow}>
                            <p>CH₄:</p>
                            <p>{formatNumber(results.fire_ghg.CH4)} т CO₂-экв</p>
                        </div>
                        <div className={styles.resultRow}>
                            <p>N₂O:</p>
                            <p>{formatNumber(results.fire_ghg.N2O)} т CO₂-экв</p>
                        </div>
                        <div className={styles.resultRow}>
                            <p>CO:</p>
                            <p>{formatNumber(results.fire_ghg.CO)} т CO₂-экв</p>
                        </div>
                        <div className={styles.resultRow}>
                            <p>NOx:</p>
                            <p>{formatNumber(results.fire_ghg.NOx)} т CO₂-экв</p>
                        </div>
                    </div>

                    <div className={styles.resultSection}>
                        <p className={styles.resultTitle}>Общий баланс углерода</p>
                        <div className={styles.resultRow}>
                            <p className={styles.totalLabel}>Суммарный баланс углерода:</p>
                            <p className={styles.totalValue}>{formatNumber(results.total_balance_c)} т C</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}