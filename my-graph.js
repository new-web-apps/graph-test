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
                'label': 'data(id)',
                 'width': 10,
                 'height': 10,                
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
        name: 'circle',

        fit: true, // whether to fit the viewport to the graph
        padding: 30, // the padding on fit
        boundingBox: undefined, // constrain layout bounds; { x1, y1, x2, y2 } or { x1, y1, w, h }
        avoidOverlap: true, // prevents node overlap, may overflow boundingBox and radius if not enough space
        nodeDimensionsIncludeLabels: false, // Excludes the label when calculating node bounding boxes for the layout algorithm
        spacingFactor: undefined, // Applies a multiplicative factor (>0) to expand or compress the overall area that the nodes take up
        radius: undefined, // the radius of the circle
        startAngle: 3 / 2 * Math.PI, // where nodes start in radians
        sweep: undefined, // how many radians should be between the first and last node (defaults to full circle)
        clockwise: true, // whether the layout should go clockwise (true) or counterclockwise/anticlockwise (false)
        sort: undefined, // a sorting function to order the nodes; e.g. function(a, b){ return a.data('weight') - b.data('weight') }
        animate: false, // whether to transition the node positions
        animationDuration: 500, // duration of animation in ms if enabled
        animationEasing: undefined, // easing of animation if enabled
        animateFilter: function ( node, i ){ return true; }, // a function that determines whether the node should be animated.  All nodes animated by default on animate enabled.  Non-animated nodes are positioned immediately when the layout starts
        ready: undefined, // callback on layoutready
        stop: undefined, // callback on layoutstop
        transform: function (node, position ){ return position; } // transform a given node position. Useful for changing flow direction in discrete layouts 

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

        name: 'circle',

        fit: true, // whether to fit the viewport to the graph
        padding: 30, // the padding on fit
        boundingBox: undefined, // constrain layout bounds; { x1, y1, x2, y2 } or { x1, y1, w, h }
        avoidOverlap: true, // prevents node overlap, may overflow boundingBox and radius if not enough space
        nodeDimensionsIncludeLabels: false, // Excludes the label when calculating node bounding boxes for the layout algorithm
        spacingFactor: undefined, // Applies a multiplicative factor (>0) to expand or compress the overall area that the nodes take up
        radius: undefined, // the radius of the circle
        startAngle: 3 / 2 * Math.PI, // where nodes start in radians
        sweep: undefined, // how many radians should be between the first and last node (defaults to full circle)
        clockwise: true, // whether the layout should go clockwise (true) or counterclockwise/anticlockwise (false)
        sort: undefined, // a sorting function to order the nodes; e.g. function(a, b){ return a.data('weight') - b.data('weight') }
        animate: false, // whether to transition the node positions
        animationDuration: 500, // duration of animation in ms if enabled
        animationEasing: undefined, // easing of animation if enabled
        animateFilter: function ( node, i ){ return true; }, // a function that determines whether the node should be animated.  All nodes animated by default on animate enabled.  Non-animated nodes are positioned immediately when the layout starts
        ready: undefined, // callback on layoutready
        stop: undefined, // callback on layoutstop
        transform: function (node, position ){ return position; } // transform a given node position. Useful for changing flow direction in discrete layouts 

    });
    layout.run();
 }

    // runLayout();

    const button = document.getElementById('myButton');

    function add() {
        cy.add({
        group: 'nodes',
        data: {
            id: 'q1',  // Используем уникальный ID
            label: 'Новый узел'
        },
        });
    
    // 2. Добавляем ребро с уникальным ID
        cy.add({
            group: 'edges',
            data: { 
                id: 'q2',  // Используем уникальный ID
                source: 'q1',   // Убедитесь, что узел 'a1' существует
                target: 'a2',   // Убедитесь, что узел 'a2' существует
                label: 'Новое ребро'
            }
        });
    }

    // 2. Добавляем обработчик события
    button.addEventListener('click', function() {
        add();
        runLayout();
    });
})()