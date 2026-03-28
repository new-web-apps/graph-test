(() => {
    var cy = cytoscape({
    container: document.getElementById('cy'), // container to render the graph in

    elements: [ // list of graph elements to start with
        { data: { id: 'a1' } }, // node a
        { data: { id: 'a2' } }, // node b
        { data: { id: 'a3' } }, // node b
        { data: { id: 'a4' } }, // node b
        { data: { id: '12', source: 'a1', target: 'a2' , label: 'label1'} },
        { data: { id: '13', source: 'a1', target: 'a3' } },
        { data: { id: '12_', source: 'a1', target: 'a2', label: 'label2' } },
        { data: { id: '12_1', source: 'a1', target: 'a2', label: 'label21' } },
        { data: { id: '12_2', source: 'a1', target: 'a2', label: 'label22' } },
        { data: { id: '12_3', source: 'a1', target: 'a2', label: 'label23' } },
        { data: { id: '13_', source: 'a1', target: 'a3' } },
        { data: { id: '23', source: 'a2', target: 'a3' } },
        { data: { id: '33', source: 'a3', target: 'a3' } },
    ],

    style: [ // stylesheet for the graph
        {
            selector: 'node',
            style: {
                'background-color': '#666',
                'label': 'data(id)'
            }
        },
        {
            selector: 'edge',
            style: {
                 'width': 2,
                'line-color': '#ccc',
                'target-arrow-color': '#ccc',
                'target-arrow-shape': 'triangle',
                'curve-style': 'unbundled-bezier',  // КЛЮЧЕВОЙ ПАРАМЕТР
                'control-point-distances': [40, -40],  // Расстояние контрольных точек
                'control-point-weights': [0.25, 0.75],

                'label': 'data(label)',        // Используем поле label из data
                'font-size': '12px',           // Размер шрифта
                'font-weight': 'bold',         // Жирность
                'color': '#333',               // Цвет текста
                'text-background-color': '#fff',  // Фон подписи
                'text-background-opacity': 0.8,   // Прозрачность фона
                'text-background-padding': '4px', // Отступ фона
                'text-rotation': 'autorotate',    // Автоповорот текста
                'text-margin-y': -10,             // Смещение текста
                'text-outline-width': 1,          // Обводка текста
                'text-outline-color': '#fff'      // Цвет обводки
            }
        },
    ],
    layout: {
            name: 'cose',
        fit: true,
        padding: 30,
        animate: true,
        animationDuration: 500
    },
});

// Функция, которая назначает уникальные изгибы для каждого дублирующегося ребра
function setupMultipleEdges() {
    // Группируем ребра по паре узлов
    var edgeGroups = new Map();
    
    cy.edges().forEach(function(edge) {
        if (edge.source().id() === edge.target().id()) return; // пропускаем петли
        
        var source = edge.source().id();
        var target = edge.target().id();
        var key = source + '-' + target;
        
        if (!edgeGroups.has(key)) {
            edgeGroups.set(key, []);
        }
        edgeGroups.get(key).push(edge);
    });
    
    // Для каждой группы назначаем разные изгибы
    edgeGroups.forEach(function(edges, key) {
        var count = edges.length;
        
        if (count === 1) {
            // Одно ребро - небольшой естественный изгиб
            edges[0].style('control-point-distances', [40]);
            edges[0].style('control-point-weights', [0.5]);
        } else {
            // Несколько ребер - равномерно разводим в разные стороны
            edges.forEach(function(edge, index) {
                // Рассчитываем смещение: -60, -20, 20, 60 для 4 ребер
                var offset = (index - (count - 1) / 2) * 50;
                
                edge.style('control-point-distances', [offset]);
                edge.style('control-point-weights', [0.5]);
                
                // Добавляем разные цвета для наглядности
                var colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#ffeaa7'];
                edge.style('line-color', colors[index % colors.length]);
                edge.style('target-arrow-color', colors[index % colors.length]);
                edge.style('label', key + ' (' + (index + 1) + ')');
            });
        }
    });
}

// Запускаем после инициализации и после layout
cy.ready(function() {
    setupMultipleEdges();
});


function runLayout() {
    console.log('onclick')
    var layout = cy.layout({
        name: 'cose',
        fit: true,
        padding: 30,
        animate: true,
        animationDuration: 500
    });
    layout.run();
 }

    // runLayout();

    const button = document.getElementById('myButton');

    // 2. Добавляем обработчик события
    button.addEventListener('click', function() {
        runLayout();
    });
})()