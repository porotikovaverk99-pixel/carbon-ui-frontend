import React, { useState, useCallback, useEffect } from "react";
import styles from "./Calculator8.module.css";
import InfoBlock from '../InfoBlock/InfoBlock.jsx';
import Header from '../Header/Header.jsx';
import Input from '../Input/Input.jsx';

export default function Calculator8() {
    const [data, setData] = useState({
        company: "",
        perennial: 0,
        removed: 0,
        region: "",
        limeT: 0,
        peatArea: 0,
        canalShare: 0,
        fireType: "annual",
        fireArea: 0,
        mb: null
    });

    const [orgRows, setOrgRows] = useState([{ id: 1, fert_id: "", tonnes: 0 }]);
    const [minRows, setMinRows] = useState([{ id: 1, fert_id: "", tonnes: 0 }]);
    const [cropRows, setCropRows] = useState([{ id: 1, crop_code: "", yield: 0, area_ha: 0, range: "" }]);
    const [arableRows, setArableRows] = useState([{ id: 1, code: "", area_ha: 0 }]);

    const [dictionaries, setDictionaries] = useState({
        regions: [],
        companies: [],
        orgFertilizers: [],
        minFertilizers: [],
        crops: [],
        arable: [],
        fireTypes: [],
        soilTypes: [],
        landFunds: [],
        animals: []
    });

    const [output, setOutput] = useState("");
    const [calculations, setCalculations] = useState({
        sumBiomass: null,
        sumSOC: null,
        sumPeat: null,
        sumFire: null,
        socParts: ""
    });

    const [results, setResults] = useState({
        delta_biomass_c: 0,
        delta_soc_c: 0,
        fire_ghg: { CO2: 0, CH4: 0, N2O: 0 },
        parts: { fert: 0, lime: 0, plant: 0, resp: 0, erosion: 0 },
        peat_ghg: { CO2: 0, CH4: 0, N2O: 0 },
        total_balance_c: 0,
        error: null
    });

    const [loading, setLoading] = useState(false);

    const prefix = "/rest";

    // Функция fetch как в рабочем JS файле - БЕЗ заголовков авторизации!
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
            const [
                regions,
                companies,
                fertilizers,
                crops,
                arable,
                fireTypes,
                soilTypes,
                landFunds,
                animals
            ] = await Promise.all([
                apiFetch(prefix + '/api/regions').catch(() => []),
                apiFetch(prefix + '/v1/profile/companies').catch(() => ({ companies: [] })),
                apiFetch(prefix + '/api/fertilizers').catch(() => []),
                apiFetch(prefix + '/api/plants').catch(() => []),
                apiFetch(prefix + '/api/arable').catch(() => []),
                apiFetch(prefix + '/api/fire-types').catch(() => []),
                apiFetch(prefix + '/api/soil-types').catch(() => []),
                apiFetch(prefix + '/api/land-funds').catch(() => []),
                apiFetch(prefix + '/api/animals').catch(() => [])
            ]);

            // Разделяем удобрения на органические и минеральные
            let orgFertilizers = [];
            let minFertilizers = [];

            if (fertilizers && Array.isArray(fertilizers)) {
                orgFertilizers = fertilizers.filter(fert =>
                    fert.type === 'organic' || fert.type === 'org' || !fert.type
                );
                minFertilizers = fertilizers.filter(fert =>
                    fert.type === 'mineral' || fert.type === 'min'
                );
            }

            setDictionaries({
                regions: regions || [],
                companies: companies?.companies || [],
                orgFertilizers,
                minFertilizers,
                crops: crops || [],
                arable: arable || [],
                fireTypes: fireTypes || [],
                soilTypes: soilTypes || [],
                landFunds: landFunds || [],
                animals: animals || []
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

    // Управление строками органических удобрений
    const addOrgRow = () => {
        setOrgRows(prev => [...prev, {
            id: Date.now(),
            fert_id: "",
            tonnes: 0
        }]);
    };

    const updateOrgRow = (id, field, value) => {
        setOrgRows(prev => prev.map(row =>
            row.id === id ? { ...row, [field]: value } : row
        ));
    };

    const removeOrgRow = (id) => {
        if (orgRows.length > 1) {
            setOrgRows(prev => prev.filter(row => row.id !== id));
        }
    };

    // Управление строками минеральных удобрений
    const addMinRow = () => {
        setMinRows(prev => [...prev, {
            id: Date.now(),
            fert_id: "",
            tonnes: 0
        }]);
    };

    const updateMinRow = (id, field, value) => {
        setMinRows(prev => prev.map(row =>
            row.id === id ? { ...row, [field]: value } : row
        ));
    };

    const removeMinRow = (id) => {
        if (minRows.length > 1) {
            setMinRows(prev => prev.filter(row => row.id !== id));
        }
    };

    // Управление строками культур
    const addCropRow = () => {
        setCropRows(prev => [...prev, {
            id: Date.now(),
            crop_code: "",
            yield: 0,
            area_ha: 0,
            range: ""
        }]);
    };

    const updateCropRow = async (id, field, value) => {
        const updatedRows = cropRows.map(row => {
            if (row.id === id) {
                const updatedRow = { ...row, [field]: value };

                if (field === 'crop_code' && value) {
                    setCropRows(prev => prev.map(r =>
                        r.id === id ? {
                            ...r,
                            range: `(данные по урожайности)`
                        } : r
                    ));
                }

                return updatedRow;
            }
            return row;
        });

        setCropRows(updatedRows);
    };

    const removeCropRow = (id) => {
        if (cropRows.length > 1) {
            setCropRows(prev => prev.filter(row => row.id !== id));
        }
    };

    // Управление строками агроландшафтов
    const addArableRow = () => {
        setArableRows(prev => [...prev, {
            id: Date.now(),
            code: "",
            area_ha: 0
        }]);
    };

    const updateArableRow = (id, field, value) => {
        setArableRows(prev => prev.map(row =>
            row.id === id ? { ...row, [field]: value } : row
        ));
    };

    const removeArableRow = (id) => {
        if (arableRows.length > 1) {
            setArableRows(prev => prev.filter(row => row.id !== id));
        }
    };

    // Сбор данных для отправки
    const collectPayload = () => {
        const filteredOrg = orgRows
            .filter(row => row.tonnes > 0)
            .map(row => ({ fert_id: +row.fert_id, tonnes: +row.tonnes }));

        const filteredMin = minRows
            .filter(row => row.tonnes > 0)
            .map(row => ({ fert_id: +row.fert_id, tonnes: +row.tonnes }));

        const filteredCrops = cropRows
            .filter(row => row.area_ha > 0 && row.yield > 0)
            .map(row => ({ crop_code: row.crop_code, yield: +row.yield, area_ha: +row.area_ha }));

        const filteredArable = arableRows
            .filter(row => row.area_ha > 0)
            .map(row => ({ code: row.code, area_ha: +row.area_ha }));

        return {
            region_id: +data.region,
            area_ha: 0,
            perennial_area: +data.perennial,
            removed_area: +data.removed,
            org_inputs: filteredOrg,
            min_inputs: filteredMin,
            crops: filteredCrops,
            lime_t: +data.limeT,
            peat_area: +data.peatArea,
            canal_share: +data.canalShare,
            fire_type: data.fireType,
            fire_area: +data.fireArea,
            mb_t_ha: data.mb ? +data.mb : null,
            arable_areas: filteredArable,
            company_id: data.company ? +data.company : 0
        };
    };

    // Отправка формы
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!data.region) {
            alert('Выберите регион');
            return;
        }

        setLoading(true);
        try {
            const payload = collectPayload();

            const result = await apiFetch(prefix + '/api/calc8', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(payload)
            });

            setOutput(JSON.stringify(result, null, 2));

            // Обновление расчетов
            setCalculations({
                sumBiomass: result.delta_biomass_c,
                sumSOC: result.delta_soc_c,
                sumPeat: result.peat_ghg?.CO2,
                sumFire: result.fire_ghg?.CO2,
                socParts: result.parts ?
                    `Cfert=${result.parts.fert?.toFixed(2) || '0.00'} | Clime=${result.parts.lime?.toFixed(2) || '0.00'} | Cplant=${result.parts.plant?.toFixed(2) || '0.00'} | Cresp=${result.parts.resp?.toFixed(2) || '0.00'} | Cerosion=${result.parts.erosion?.toFixed(2) || '0.00'}`
                    : ''
            });

            // Обновление результатов для красивого отображения
            setResults({
                delta_biomass_c: result.delta_biomass_c || 0,
                delta_soc_c: result.delta_soc_c || 0,
                fire_ghg: result.fire_ghg || { CO2: 0, CH4: 0, N2O: 0 },
                parts: result.parts || { fert: 0, lime: 0, plant: 0, resp: 0, erosion: 0 },
                peat_ghg: result.peat_ghg || { CO2: 0, CH4: 0, N2O: 0 },
                total_balance_c: result.total_balance_c || 0,
                error: null
            });

        } catch (error) {
            console.error('Ошибка:', error);
            setOutput('Ошибка при выполнении запроса: ' + error.message);

            // Устанавливаем нулевые значения при ошибке
            setResults({
                delta_biomass_c: 0,
                delta_soc_c: 0,
                fire_ghg: { CO2: 0, CH4: 0, N2O: 0 },
                parts: { fert: 0, lime: 0, plant: 0, resp: 0, erosion: 0 },
                peat_ghg: { CO2: 0, CH4: 0, N2O: 0 },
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
                <Header>Калькулятор выбросов и поглощений (пп. 8.1‑8.4)</Header>
                <div className={styles.loading}>Загрузка справочников...</div>
            </div>
        );
    }

    return (
        <div className={styles.calculator}>
            <div className={styles.left}>
                <Header>Калькулятор выбросов и поглощений (пп. 8.1‑8.4)</Header>
                <div className={styles.formContainer}>
                    <Input
                        header="Компания"
                        type="select"
                        value={data.company}
                        onChange={(e) => handleInputChange('company', e.target.value)}
                        options={[
                            ...dictionaries.companies.map(company => ({
                                id: company.company_id,
                                name: company.company_name
                            }))
                        ]}
                    />

                    <form onSubmit={handleSubmit} className={styles.calcForm}>
                        {/* 8.1 Биомасса */}
                        <details open className={styles.section}>
                            <summary className={styles.sectionSummary}>
                                <p className={styles.block_name}>8.1 Биомасса {formatValue(calculations.sumBiomass, 'т C')}</p>
                                <i className={`${styles.arrow} ${true ? styles.up : styles.down}`}></i>
                            </summary>

                            <div className={styles.sectionContent}>
                                <div className={styles.inputRow}>
                                <Input
                                    header="Площадь многолетников, га"
                                    type="number"
                                    step="0.0001"
                                    value={data.perennial}
                                    onChange={(e) => handleInputChange('perennial', e.target.value)}
                                />
                                <Input
                                    header="Площадь вырубки/гибели, га"
                                    type="number"
                                    step="0.0001"
                                    value={data.removed}
                                    onChange={(e) => handleInputChange('removed', e.target.value)}
                                />
                                </div>
                            </div>
                        </details>

                        {/* 8.2 Минеральные почвы */}
                        <details className={styles.section}>
                            <summary className={styles.sectionSummary}>
                                <p className={styles.block_name}>8.2 Минеральные почвы {formatValue(calculations.sumSOC, 'т C')}</p>
                                <i className={`${styles.arrow} ${true ? styles.up : styles.down}`}></i>
                            </summary>
                            <div className={styles.sectionContent}>

                                <Input
                                    header="Регион"
                                    type="select"
                                    value={data.region}
                                    onChange={(e) => handleInputChange('region', e.target.value)}
                                    options={[
                                        ...dictionaries.regions.map(region => ({
                                            id: region.id,
                                            name: region.name
                                        }))
                                    ]}
                                />

                                {/* Органические удобрения */}
                                <div className={styles.fieldset}>
                                    <legend className={styles.legend}>Органические удобрения</legend>
                                    {orgRows.map((row) => (
                                        <div key={row.id} className={styles.fertRow}>
                                            <div className={styles.fertInputs}>
                                                <Input
                                                    header="Количество, т"
                                                    type="number"
                                                    step="0.0001"
                                                    value={row.tonnes}
                                                    onChange={(e) => updateOrgRow(row.id, 'tonnes', e.target.value)}
                                                />
                                                <Input
                                                    header="Тип удобрения"
                                                    type="select"
                                                    value={row.fert_id}
                                                    onChange={(e) => updateOrgRow(row.id, 'fert_id', e.target.value)}
                                                    options={[
                                                        ...dictionaries.orgFertilizers.map(fert => ({
                                                            id: fert.id,
                                                            name: fert.name
                                                        }))
                                                    ]}
                                                />

                                            {row.id != 1 &&
                                            <div className={styles.del_group}>
                                        <p className={styles.minus}>✕</p>
                                        <button className={styles.del} onClick={() => removeOrgRow(row.id)}>Удалить</button>
                                    </div>}
                                            </div>

                                        </div>
                                    ))}

                                    <div className={styles.add_group}>
                                        <p className={styles.plus}>+</p>
                                        <button className={styles.add} onClick={addOrgRow}>Добавить органику</button>
                                    </div>
                                </div>

                                {/* Минеральные удобрения */}
                                <div className={styles.fieldset}>
                                    <legend className={styles.legend}>Минеральные удобрения</legend>
                                    {minRows.map((row) => (
                                        <div key={row.id} className={styles.fertRow}>
                                            <div className={styles.fertInputs}>
                                                <Input
                                                    header="Количество, т"
                                                    type="number"
                                                    step="0.0001"
                                                    value={row.tonnes}
                                                    onChange={(e) => updateMinRow(row.id, 'tonnes', e.target.value)}
                                                />
                                                <Input
                                                    header="Тип удобрения"
                                                    type="select"
                                                    value={row.fert_id}
                                                    onChange={(e) => updateMinRow(row.id, 'fert_id', e.target.value)}
                                                    options={[
                                                        ...dictionaries.minFertilizers.map(fert => ({
                                                            id: fert.id,
                                                            name: fert.name
                                                        }))
                                                    ]}
                                                />

                                            {row.id != 1 &&
                                            <div className={styles.del_group}>
                                        <p className={styles.minus}>✕</p>
                                        <button className={styles.del} onClick={() => removeMinRow(row.id)}>Удалить</button>
                                    </div>}


                                            </div>

                                        </div>
                                    ))}

                                    <div className={styles.add_group}>
                                        <p className={styles.plus}>+</p>
                                        <button className={styles.add} onClick={addMinRow}>Добавить минудобрение</button>
                                    </div>
                                </div>

                                {/* Культуры */}
                                <div className={styles.fieldset}>
                                    <legend className={styles.legend}>Культуры</legend>
                                    {cropRows.map((row) => (
                                        <div key={row.id} className={styles.cropRow}>
                                            <Input
                                                header={"растение"}
                                                type="select"
                                                value={row.crop_code}
                                                onChange={(e) => updateCropRow(row.id, 'crop_code', e.target.value)}
                                                options={[
                                                    ...dictionaries.crops.map(crop => ({
                                                        id: crop.code || crop.id,
                                                        name: crop.name
                                                    }))
                                                ]}
                                            />
                                            <div className={styles.cropInputs}>
                                                <Input
                                                    header="Урож., ц/га"
                                                    type="number"
                                                    step="0.0001"
                                                    value={row.yield}
                                                    onChange={(e) => updateCropRow(row.id, 'yield', e.target.value)}
                                                    className={styles.smallInput}
                                                />
                                                <Input
                                                    header="Пл., га"
                                                    type="number"
                                                    step="0.0001"
                                                    value={row.area_ha}
                                                    onChange={(e) => updateCropRow(row.id, 'area_ha', e.target.value)}
                                                    className={styles.smallInput}
                                                />

                                            {row.id != 1 &&
                                            <div className={styles.del_group}>
                                        <p className={styles.minus}>✕</p>
                                        <button className={styles.del} onClick={() => removeCropRow(row.id)}>Удалить</button>
                                    </div>}

                                            </div>

                                        </div>
                                    ))}
                                    <div className={styles.add_group}>
                                        <p className={styles.plus}>+</p>
                                        <button className={styles.add} onClick={addCropRow}>Добавить культуру</button>
                                    </div>
                                </div>

                                {/* Агроландшафты */}
                                <div className={styles.fieldset}>
                                    <legend className={styles.legend}>Агроландшафты</legend>
                                    {arableRows.map((row) => (
                                        <div key={row.id} className={styles.arableRow}>

                                            <div className={styles.arableInputs}>
                                                <Input
                                                    header="Тип ландшафта"
                                                    type="select"
                                                    value={row.code}
                                                    onChange={(e) => updateArableRow(row.id, 'code', e.target.value)}
                                                    options={[
                                                        ...dictionaries.arable.map(item => ({
                                                            id: item.code,
                                                            name: item.name
                                                        }))
                                                    ]}
                                                />
                                                <Input
                                                    header="Площадь, га"
                                                    type="number"
                                                    step="0.0001"
                                                    value={row.area_ha}
                                                    onChange={(e) => updateArableRow(row.id, 'area_ha', e.target.value)}
                                                    className={styles.smallInput}
                                                />


                                            {row.id != 1 &&
                                            <div className={styles.del_group}>
                                        <p className={styles.minus}>✕</p>
                                        <button className={styles.del} onClick={() => removeArableRow(row.id)}>Удалить</button>
                                    </div>}
                                            </div>



                                        </div>
                                    ))}
                                    <div className={styles.add_group}>
                                        <p className={styles.plus}>+</p>
                                        <button className={styles.add} onClick={addArableRow}>Добавить агроландшафт</button>
                                    </div>
                                </div>

                                {/* Прочее */}
                                <Input
                                    header="Известь, т"
                                    type="number"
                                    step="0.0001"
                                    value={data.limeT}
                                    onChange={(e) => handleInputChange('limeT', e.target.value)}
                                />
                            </div>
                        </details>

                        {/* 8.3 Осушенные торфяники */}
                        <details className={styles.section}>
                            <summary className={styles.sectionSummary}>
                                <p className={styles.block_name}>8.3 Осушенные торфяники {formatValue(calculations.sumPeat, 'т CO₂‑экв')}</p>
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
                                    header="Доля каналов (0–1)"
                                    type="number"
                                    step="0.0001"
                                    value={data.canalShare}
                                    onChange={(e) => handleInputChange('canalShare', e.target.value)}
                                />
                                </div>
                            </div>
                        </details>

                        {/* 8.4 Пожары */}
                        <details className={styles.section}>
                            <summary className={styles.sectionSummary}>
                                <p className={styles.block_name}>8.4 Пожары {formatValue(calculations.sumFire, 'т CO₂‑экв')}</p>
                                <i className={`${styles.arrow} ${true ? styles.up : styles.down}`}></i>
                            </summary>
                            <div className={styles.sectionContent}>
                                <Input
                                    header="Тип пожара"
                                    type="select"
                                    value={data.fireType}
                                    onChange={(e) => handleInputChange('fireType', e.target.value)}
                                    options={[
                                        ...dictionaries.fireTypes.map(fireType => ({
                                            id: fireType.code || fireType.id,
                                            name: fireType.name
                                        }))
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
            <p className={styles.resultTitle}>8.1 Изменение запасов углерода в биомассе</p>
            <div className={styles.resultRow}>
                <p>ΔC биомасса:</p>
                <p className={styles.resultValue}>{formatNumber(results.delta_biomass_c)} т C</p>
            </div>
        </div>

        <div className={styles.resultSection}>
            <p className={styles.resultTitle}>8.2 Изменение запасов углерода в минеральных почвах</p>
            <div className={styles.resultRow}>
                <p>ΔC почвы:</p>
                <p className={styles.resultValue}>{formatNumber(results.delta_soc_c)} т C</p>
            </div>
            <div className={styles.resultSubsection}>
                <p className={styles.resultSubtitle}>Составляющие почвенного углерода:</p>
                <div className={styles.resultRow}>
                    <p>Удобрения:</p>
                    <p>{formatNumber(results.parts.fert)} т C</p>
                </div>
                <div className={styles.resultRow}>
                    <p>Известь:</p>
                    <p>{formatNumber(results.parts.lime)} т C</p>
                </div>
                <div className={styles.resultRow}>
                    <p>Растения:</p>
                    <p>{formatNumber(results.parts.plant)} т C</p>
                </div>
                <div className={styles.resultRow}>
                    <p>Дыхание:</p>
                    <p>{formatNumber(results.parts.resp)} т C</p>
                </div>
                <div className={styles.resultRow}>
                    <p>Эрозия:</p>
                    <p>{formatNumber(results.parts.erosion)} т C</p>
                </div>
            </div>
        </div>

        <div className={styles.resultSection}>
            <p className={styles.resultTitle}>8.3 Выбросы с осушенных торфяников</p>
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
    <p className={styles.resultTitle}>8.4 Выбросы от пожаров</p>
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