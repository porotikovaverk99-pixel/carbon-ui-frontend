Chart.defaults.global.legend.labels.usePointStyle = true;

var startColor = "#00FFF0";
var endColor = "#000AFF";
var fontcolor = "#7F7E7F";
var linecolor = "#EDECEC";
var valuesMain = [];

var options_pie = {
        legend: {
            display: true,
            position: 'bottom',
            shape: "circle",
            align: 'center',
            labels: {
                fontColor: fontcolor
            }
        },
        title: {
            display: false,
            text: 'Bar Chart'
        },
    }
var options_doughnut =  {
        legend: {
            display: true,
            position: 'bottom',
            shape: "circle",
            align: 'center',
            labels: {
                fontColor: fontcolor
            },
        },
        title: {
            display: false,
            text: 'Bar Chart'
        },
        fontColor: fontcolor,
    }
var options_bar = {
    legend: {
        display: false
    },
    indexAxis: 'x',
    title: {
        display: false,
        text: 'Bar Chart'
    },
    scales: {
        yAxes: [{
            ticks: {
                beginAtZero: true,
                maxSteps: 10,
                fontColor: fontcolor,
                format: {
                    style: 'percent'
                }
            },
            gridLines: {
                color: linecolor,
                zeroLineColor: linecolor,
            },
        }],
        xAxes: [{
            gridLines: {
                color: linecolor,
                zeroLineColor: linecolor,
                display: false,
            },
            ticks: {
                        fontColor: fontcolor,
                        format: {
                    style: 'percent'
                }
                    }
      }],
    },
}
var options_horizontalBar = {
        legend: {
            display: false,
            labels: {
                fontColor: fontcolor
            }
        },
        title: {
            display: false,
        },
        scales: {
            xAxes: [{
                ticks: {
                    beginAtZero: true,
                    fontColor: fontcolor,
                },
                gridLines: {
                    color: linecolor,
                    zeroLineColor: linecolor,
                },
            }],
            yAxes: [{
                gridLines: {
                    color: linecolor,
                    zeroLineColor: linecolor,
                    display: false,
                },
                ticks: {
                        beginAtZero: true,
                        fontColor: fontcolor,
                    }
            }],
        },
    }
var options_line = {
elements: {
    point: {
      radius: 1,
      hoverRadius: 2, // ex.: to make it bigger when user hovers put larger number than radius.
    }
  },
        legend: {
            display: true,
            position: 'bottom',
            labels: {
                fontColor: fontcolor
            }
        },
        indexAxis: 'x',
        title: {
            display: false,
            text: 'Bar Chart'
        },
        fontColor: fontcolor,
    gridLines: {
            color: linecolor
    },
        scales: {
            yAxes: [{
                ticks: {
                    beginAtZero: true,
                    fontColor: fontcolor
                },
                gridLines: {
                    color: linecolor,
                    zeroLineColor: linecolor,
                }
            }],
            xAxes: [{
            gridLines: {
                color: linecolor,
                zeroLineColor: linecolor,
            },

      }],
        }
    }
function create_options_bubble(style) {
    var options_bubble = {
        legend: {
            display: true,
            position: 'bottom',
            labels: {
                fontColor: fontcolor
            }
        },
        aspectRatio: 2.5,
        plugins: {
            title: {
                display: false,
                font: {size: 16, weight: 'bold'},
            },
        },
        title: {
            display:false
        },
       scales: {
        yAxes: [{
            gridLines: {
                color: linecolor,
                zeroLineColor: linecolor,
            },
            ticks: {
                        fontColor: fontcolor,
                    }
        }],
        xAxes: [{
            gridLines: {
                color: linecolor,
                zeroLineColor: linecolor,
            },
            ticks: {
                        fontColor: fontcolor,
                        callback: function(value, index, values) {
                        return 1;
                        if (style == 'time') {
                            var date = new Date(value);
                            return date.toLocaleTimeString('it-IT');
                        }
                        if (style == 'date') {
    var date = new Date(value);
    // Форматируем дату в виде день/месяц
    const day = date.getDate().toString().padStart(2, '0');
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    return `${day}.${month}`;
}
                        if (style == 'datetime') {
                            var date = new Date(value);
                            return date.toLocaleString('en-GB');
                        }
                        else {
                            return value;
                        }
                        }


                    }
      }],
    },
    }
    return options_bubble;
}

function create_options_line(style, label, count, values_x) {
    var options_line = {
        legend: {
            display: true,
            position: 'bottom',
            labels: {
                fontColor: fontcolor
            }
        },
        aspectRatio: 2.5,
        plugins: {
            title: {
                display: false,
                font: {size: 16, weight: 'bold'},
            },
        },
        title: {
            display:false
        },
       scales: {
        yAxes: [{
            gridLines: {
                color: linecolor,
                zeroLineColor: linecolor,
            },
            ticks: {
                fontColor: fontcolor,
            },
            scaleLabel: {
                display: true,
                labelString: label
            }
        }],
        xAxes: [{
            gridLines: {
                color: linecolor,
                zeroLineColor: linecolor,
            },
            ticks: {
                fontColor: fontcolor,
                maxTicksLimit: count,
                // Добавляем кастомную функцию для равномерного распределения
                callback: function(value, index, values) {
                    // Получаем все значения оси X

                    var allValues = values_x;
                    allValues.sort();


                    if (allValues.length <= count) {
                        // Если значений меньше или равно count, показываем все
                        return formatDate(value, style);
                    }

                    // Вычисляем шаг для равномерного распределения
                    var step = Math.floor(allValues.length / (count - 1)) - 1;
                    console.log(step);

                    // Показываем только каждую step-ную метку
                    var visibleIndex = allValues.indexOf(value);

                    if (visibleIndex % step === 0 || visibleIndex === allValues.length - 1 || visibleIndex === 0) {
                        return formatDate(value, style);
                    }

                    return ''; // Скрываем промежуточные метки
                },
                // Добавляем настройки для горизонтального текста
                maxRotation: 0, // Без поворота
                minRotation: 0, // Без поворота
                autoSkip: true,
                autoSkipPadding: 10
            }
        }],
    },
    }
    return options_line;
}

// Вспомогательная функция для форматирования дат
function formatDate(value, style) {
    if (style === 'time') {
        const date = new Date(value);
        const hours = date.getHours().toString().padStart(2, '0');
        const minutes = date.getMinutes().toString().padStart(2, '0');
        const seconds = date.getSeconds().toString().padStart(2, '0');
        return `${hours}:${minutes}:${seconds}`;
    }
    if (style === 'date') {
        const date = new Date(value);
        const day = date.getDate().toString().padStart(2, '0');
        const month = (date.getMonth() + 1).toString().padStart(2, '0');
        const year = date.getFullYear();
        return `${day}.${month}.${year}`;
    }
    if (style === 'datetime') {
        const date = new Date(value);
        return date.toLocaleString('en-GB');
    } else {
        return value;
    }
}

function hex(c) {
  var s = "0123456789abcdef";
  var i = parseInt(c);

  if (i == 0 || isNaN(c))
    return "00";

  i = Math.round(Math.min(Math.max(0, i), 255));
  return s.charAt((i - i % 16) / 16) + s.charAt(i % 16);
}
function convertToHex(rgb) {
  return hex(rgb[0]) + hex(rgb[1]) + hex(rgb[2]);
}
function trim(s) {
  return (s.charAt(0) == '#') ? s.substring(1, 7) : s
}
function convertToRGB(hex) {
  var color = [];
  color[0] = parseInt((trim(hex)).substring(0, 2), 16);
  color[1] = parseInt((trim(hex)).substring(2, 4), 16);
  color[2] = parseInt((trim(hex)).substring(4, 6), 16);
  return color;
}
function generateColor(colorStart, colorEnd, colorCount) {
  var start = convertToRGB(colorStart);
  var end = convertToRGB(colorEnd);
  var len = colorCount;
  var alpha = 0.0;
  var saida = [];
  saida.push(colorEnd);
  for (var i = 0; i < len - 2; i++) {
    var c = [];
    alpha += (1.0 / len);
    c[0] = start[0] * alpha + (1 - alpha) * end[0];
    c[1] = start[1] * alpha + (1 - alpha) * end[1];
    c[2] = start[2] * alpha + (1 - alpha) * end[2];
    saida.push('#' + convertToHex(c).toString());
  }
  saida.push(colorStart);
  return saida;
}
var colors100 = generateColor(endColor, startColor, 100);

colors100 = ["#018ED7", "#FFB9CE", "#FFADF3", "#ABF6B5", "#8EF3E2", "#61C0FC", "#FFFA9F", "#D89BFF"];

var options_array = [{id:'pie',options: options_pie},{id:'doughnut',options: options_doughnut},
{id:'bar',options: options_bar}, {id:'horizontalBar',options: options_horizontalBar}, {id:'line',options: options_line}];

export class Diagram {
    id
    type
    headers
    values
    values_x
    x_style
    chart
    label
    count

    constructor(id, type, headers, values, values_x = [], x_style = '', label = "ppm", count) {
        this.id = id;
        this.type = type;
        this.headers = headers;
        valuesMain = values;
        this.values = values;
        this.values_x = values_x;
        this.x_style = x_style;
        this.chart = null;
        this.resizeObserver = null;
        this.analyse_data_line();
        this.label = label;
        this.count = count;
    }

    getId() {
        return this.id;
    }

    getType() {
        return this.type;
    }

    getHeaders() {
        return this.headers;
    }

    getValues() {
        return this.values;
    }

    getValues_x() {
        return this.values_x;
    }

    analyse_data_line() {
    if (this.type == 'line' || this.type == 'area') {
        var values_x = this.values_x;
        var values = [];

        for (var i = 0; i < valuesMain.length; i++) {
            var values_t = [];
            var current_data = valuesMain[i]; // [[x1,y1], [x2,y2], ...]

            // Сначала собираем все X-координаты из данных
            var all_x = current_data.map(item => item[0]);

            // Если values_x не задан, используем все уникальные X из данных
            var display_x = values_x.length > 0 ? values_x : [...new Set(all_x)];

            // Для каждой точки на оси X, которую нужно отобразить
            for (var j = 0; j < display_x.length; j++) {
                var x = display_x[j];
                var y = null;

                // Ищем соответствующее значение Y
                for (var k = 0; k < current_data.length; k++) {
                    if (x == current_data[k][0]) {
                        y = current_data[k][1];
                        break;
                    }
                }
                values_t.push(y);
            }

            // Интерполяция пропущенных значений (если нужно)
            for (var k = 0; k < values_t.length; k++) {
                if (values_t[k] === null && k - 1 > -1) {
                    var next_index = k + 1;
                    while (next_index < values_t.length && values_t[next_index] === null) {
                        next_index++;
                    }
                    if (next_index < values_t.length && values_t[k - 1] !== null) {
                        var r = (values_t[next_index] - values_t[k - 1]) / (next_index - (k - 1));
                        values_t[k] = values_t[k - 1] + r;
                    }
                }
            }
            values.push(values_t);
        }
        valuesMain = values;
        this.values_x = display_x; // Обновляем values_x для отображения
    }
}

    create_datasets(type) {
        var backgroundColors = colors100;
        var fill = this.type == 'area';
        var datasets = [];
        var labels = this.headers;

        if (type == 'pie' || type == 'doughnut' || type == 'bar' || type == 'horizontalBar') {
            datasets = [{
                label: { display: true },
                pointRadius: 0,
                data: valuesMain,
                backgroundColor: backgroundColors,
                borderWidth: 0,
                borderColor: backgroundColors
            }];
        }


        else if (type == 'line') {
            for (let i = 0; i < valuesMain.length; i++) {
                datasets.push({
                    label: this.headers[i],
                    backgroundColor: backgroundColors[i],
                    data: valuesMain[i],
                    pointBackgroundColor: backgroundColors[i],
                    borderColor: backgroundColors[i],
                    fill: fill,
                    pointRadius: 2,
                    borderWidth: 2,
                    tension: 0.1
                });
            }
        }
        else if (type == 'bubble') {
            for (let i = 0; i < this.values.length; i++) {
                var data = [];
                for (let j = 0; j < this.values[i].length; j++) {
                    data.push({x: this.values[i][j][0], y: this.values[i][j][1], r: this.values[i][j][2]});
                }
                datasets.push({
                    label: this.headers[i],
                    backgroundColor: backgroundColors[i],
                    data: data,
                    borderColor: backgroundColors[i],
                    borderWidth: 0
                });
            }
        }
        return datasets;
    }

    draw() {

        const element = document.getElementById(this.id);
        if (!element) return;

        // Очищаем предыдущий график
        this.destroy();

        // Устанавливаем размеры canvas
        const container = element.parentElement;
        element.width = container.clientWidth;
        element.height = container.clientHeight;

        const type = this.type == 'area' ? 'line' : this.type;
        const labels = type == 'line' ? this.values_x : this.headers;
        const datasets = this.create_datasets(type);

        let options;
        if (type == 'line') {
            options = create_options_line(this.x_style, this.label, this.count, this.values_x);
        } else {
            const result_options = options_array.find(obj => obj.id === type);
            options = result_options.options;
        }

        // Добавляем важные опции для responsive
        options.responsive = true;
        options.maintainAspectRatio = false;

        this.chart = new Chart(element, {
            type: type,
            data: {
                labels: labels,
                datasets: datasets
            },
            options: options
        });

    }

    setupResizeObserver(canvasElement) {
        if (this.resizeObserver) {
            this.resizeObserver.disconnect();
        }

        this.resizeObserver = new ResizeObserver(entries => {
            for (let entry of entries) {
                const { width, height } = entry.contentRect;
                canvasElement.width = width;
                canvasElement.height = height;
                if (this.chart) {
                    this.chart.update();
                }
            }
        });

        this.resizeObserver.observe(canvasElement.parentElement);
    }

    update(values, values_x, x_style, count) {
        this.values = values;
        this.analyse_data_line();
        this.values_x = values_x;
        this.x_style = x_style;
        this.count = count;

        if (this.chart) {
            const type = this.type == 'area' ? 'line' : this.type;
            const datasets = this.create_datasets(type);
            this.chart.data.datasets = datasets;
            this.chart.data.labels = values_x;
            this.chart.update();
        } else {
            this.draw();
        }
    }

    add(header, value) {
        this.headers.push(header);
        this.values.push(value);
        this.analyse_data_line();
        this.update(this.values, this.values_x);
    }

    pop(index) {
        this.headers.splice(index - 1, 1);
        this.values.splice(index - 1, 1);
        this.update(this.values, this.values_x);
    }

    destroy() {
        if (this.resizeObserver) {
            this.resizeObserver.disconnect();
            this.resizeObserver = null;
        }
        if (this.chart) {
            this.chart.destroy();
            this.chart = null;
        }
    }

    remove() {
        this.destroy();
        const element = document.getElementById(this.id);
        if (element) {
            element.remove();
        }
    }
}
