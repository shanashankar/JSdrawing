
const canvas = document.getElementById("drawingCanvas");
const ctx = canvas.getContext("2d");

const shapeSelect = document.getElementById("shape");

let startX, startY;
let endX, endY;
let isDrawing = false;

let shapes = [];

function drawShape(shape, x1, y1, x2, y2) {
    ctx.beginPath();

    if (shape === "line") {
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
    }

    else if (shape === "rectangle") {
        ctx.strokeRect(
            x1,
            y1,
            x2 - x1,
            y2 - y1
        );
    }

    else if (shape === "circle") {
        let radius = Math.sqrt(
            Math.pow(x2 - x1, 2) +
            Math.pow(y2 - y1, 2)
        );

        ctx.arc(x1, y1, radius, 0, 2 * Math.PI);
        ctx.stroke();
    }
}

function redrawCanvas() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    shapes.forEach(function (item) {
        drawShape(
            item.shape,
            item.startX,
            item.startY,
            item.endX,
            item.endY
        );
    });

    if (isDrawing) {
        drawShape(
            shapeSelect.value,
            startX,
            startY,
            endX,
            endY
        );
    }
}

canvas.addEventListener("mousedown", function (event) {
    const rect = canvas.getBoundingClientRect();

    startX = event.clientX - rect.left;
    startY = event.clientY - rect.top;

    endX = startX;
    endY = startY;

    isDrawing = true;
});

canvas.addEventListener("mousemove", function (event) {
    if (isDrawing) {
        const rect = canvas.getBoundingClientRect();

        endX = event.clientX - rect.left;
        endY = event.clientY - rect.top;

        redrawCanvas();
    }
});

canvas.addEventListener("mouseup", function (event) {
    if (isDrawing) {
        const rect = canvas.getBoundingClientRect();

        endX = event.clientX - rect.left;
        endY = event.clientY - rect.top;

        shapes.push({
            shape: shapeSelect.value,
            startX: startX,
            startY: startY,
            endX: endX,
            endY: endY
        });

        isDrawing = false;

        redrawCanvas();
    }
});

canvas.addEventListener("mouseleave", function () {
    if (isDrawing) {
        isDrawing = false;
        redrawCanvas();
    }
});
