// editor.js
const canvas = new fabric.Canvas('templateCanvas');
let nodeCounter = 1;

// Global reference so data-mapper.js can read the canvas nodes
window.fabricCanvas = canvas; 

// 1. Handle Background Upload
document.getElementById('bg-upload').addEventListener('change', function(e) {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function(f) {
        const data = f.target.result;
        fabric.Image.fromURL(data, function(img) {
            // Scale background to fit canvas while maintaining aspect ratio
            const scale = Math.min(canvas.width / img.width, canvas.height / img.height);
            img.set({
                scaleX: scale,
                scaleY: scale,
                originX: 'left',
                originY: 'top'
            });
            canvas.setBackgroundImage(img, canvas.renderAll.bind(canvas));
        });
    };
    reader.readAsDataURL(file);
});

// 2. Add Text Node
document.getElementById('add-text-btn').addEventListener('click', () => {
    const textNode = new fabric.IText('New Text', {
        left: 100,
        top: 100,
        fontFamily: 'Arial',
        fill: '#000000',
        fontSize: 30,
        // Custom property for mapping
        customId: `Node_${nodeCounter++}` 
    });
    canvas.add(textNode);
    canvas.setActiveObject(textNode);
});

// 3. Handle Property Panel Binding
const propertyPanel = document.getElementById('property-panel');
const nodeIdInput = document.getElementById('node-id-input');

// Show panel when text is selected
canvas.on('selection:created', showProperties);
canvas.on('selection:updated', showProperties);
canvas.on('selection:cleared', () => {
    propertyPanel.style.display = 'none';
});

function showProperties(e) {
    const activeObj = e.selected[0];
    if (activeObj && activeObj.type === 'i-text') {
        propertyPanel.style.display = 'block';
        nodeIdInput.value = activeObj.customId || '';
    }
}

// Update the node's custom ID when the user types in the panel
nodeIdInput.addEventListener('input', (e) => {
    const activeObj = canvas.getActiveObject();
    if (activeObj) {
        activeObj.customId = e.target.value;
        // Trigger a custom event so the data-mapper can refresh dropdowns if needed
        window.dispatchEvent(new Event('canvasNodesUpdated'));
    }
});