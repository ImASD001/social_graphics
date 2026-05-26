// data-mapper.js
let parsedHeaders = [];

document.getElementById('csv-upload').addEventListener('change', function(e) {
    const file = e.target.files[0];
    if (!file) return;

    Papa.parse(file, {
        header: true,
        skipEmptyLines: true,
        complete: function(results) {
            const data = results.data;
            if (data.length > 0) {
                parsedHeaders = Object.keys(data[0]);
                renderPreviewTable(data.slice(0, 5), parsedHeaders);
                generateMappingUI();
            }
        }
    });
});

// Update mappings if a new node is added or an ID is changed
window.addEventListener('canvasNodesUpdated', () => {
    if (parsedHeaders.length > 0) {
        generateMappingUI();
    }
});
// Also listen for object additions on the canvas
setTimeout(() => {
    window.fabricCanvas.on('object:added', () => {
        if (parsedHeaders.length > 0) generateMappingUI();
    });
}, 500);


function renderPreviewTable(rows, headers) {
    const container = document.getElementById('csv-preview-container');
    let html = '<table><thead><tr>';
    
    // Headers
    headers.forEach(header => html += `<th>${header}</th>`);
    html += '</tr></thead><tbody>';
    
    // Rows
    rows.forEach(row => {
        html += '<tr>';
        headers.forEach(header => {
            html += `<td>${row[header] || ''}</td>`;
        });
        html += '</tr>';
    });
    
    html += '</tbody></table>';
    container.innerHTML = html;
}

function generateMappingUI() {
    const container = document.getElementById('mapping-container');
    container.innerHTML = '<h4>Map Nodes to CSV Columns</h4>';
    
    // Get all text nodes from the Fabric canvas
    const objects = window.fabricCanvas.getObjects('i-text');
    
    if (objects.length === 0) {
        container.innerHTML += '<p style="font-size:12px; color:#666;">Add text nodes to the canvas to map data.</p>';
        return;
    }

    objects.forEach(obj => {
        const nodeId = obj.customId || 'Unnamed Node';
        
        const wrapper = document.createElement('div');
        wrapper.className = 'control-group';
        
        const label = document.createElement('label');
        label.innerText = `Canvas Text: [${nodeId}]`;
        
        const select = document.createElement('select');
        select.dataset.nodeId = nodeId; // Store node ID in dataset for the final generation loop
        
        // Default empty option
        select.innerHTML = `<option value="">-- Select CSV Column --</option>`;
        
        parsedHeaders.forEach(header => {
            select.innerHTML += `<option value="${header}">${header}</option>`;
        });
        
        wrapper.appendChild(label);
        wrapper.appendChild(select);
        container.appendChild(wrapper);
    });
}