var cy = cytoscape({
    container: document.getElementById('cy'), // container to render the graph in

    elements: [ // list of graph elements to start with
        { data: { id: 'a' } }, // node a
        { data: { id: 'b' } }, // node b
        { // edge ab
            data: { id: 'ab', source: 'a', target: 'b' }
        }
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

    layout: {
        name: 'grid', // an example of a simple layout
        rows: 1
    }
});
