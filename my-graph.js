(() => {
    var cy = cytoscape({
    container: document.getElementById('cy'), // container to render the graph in

    elements: [ // list of graph elements to start with
        { data: { id: 'a1' } }, // node a
        { data: { id: 'a2' } }, // node b
        { data: { id: 'a3' } }, // node b
        { data: { id: 'a4' } }, // node b
        { data: { id: '12', source: 'a1', target: 'a2' } },
        { data: { id: '13', source: 'a1', target: 'a3' } },
        { data: { id: '12_', source: 'a1', target: 'a2' } },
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
                'width': 3,
                'line-color': '#ccc',
                'target-arrow-color': '#ccc',
                'target-arrow-shape': 'triangle'
            }
        }
    ],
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

    runLayout();

    const button = document.getElementById('myButton');

    // 2. Добавляем обработчик события
    button.addEventListener('click', function() {
        runLayout();
    });
})()