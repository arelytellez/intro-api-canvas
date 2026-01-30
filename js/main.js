/* ========= RECTÁNGULO ========= */
const canvasRect = document.getElementById("canvasRect");
const ctxRect = canvasRect.getContext("2d");

ctxRect.fillStyle = "rgb(87, 11, 237)";
ctxRect.fillRect(30, 30, 120, 70);

/* ========= TRIÁNGULO ========= */
const canvasTri = document.getElementById("canvasTri");
const ctxTri = canvasTri.getContext("2d");

ctxTri.beginPath();
ctxTri.moveTo(100, 20);
ctxTri.lineTo(30, 120);
ctxTri.lineTo(170, 120);
ctxTri.closePath();
ctxTri.fillStyle = "orange";
ctxTri.fill();

/* ========= CÍRCULO ========= */
const canvasCirc = document.getElementById("canvasCirc");
const ctxCirc = canvasCirc.getContext("2d");

ctxCirc.beginPath();
ctxCirc.arc(100, 75, 40, 0, Math.PI * 2);
ctxCirc.fillStyle = "lime";
ctxCirc.fill();

/* ========= MOVER LA PLUMA (moveTo) ========= */
const canvasMove = document.getElementById("canvasMove");
const ctxMove = canvasMove.getContext("2d");

ctxMove.beginPath();

// Círculo externo (cara)
ctxMove.arc(75, 75, 50, 0, Math.PI * 2, true);

// Boca
ctxMove.moveTo(110, 75); // movemos la pluma sin dibujar
ctxMove.arc(75, 75, 35, 0, Math.PI, false);

// Ojo izquierdo
ctxMove.moveTo(65, 65);
ctxMove.arc(60, 65, 5, 0, Math.PI * 2, true);

// Ojo derecho
ctxMove.moveTo(95, 65);
ctxMove.arc(90, 65, 5, 0, Math.PI * 2, true);

// Dibujar el trazo
ctxMove.stroke();

/* ========= LÍNEAS (lineTo) ========= */
const canvasLine = document.getElementById("canvasLine");
const ctxLine = canvasLine.getContext("2d");

/* Triángulo relleno */
ctxLine.beginPath();
ctxLine.moveTo(20, 20);      // Punto inicial
ctxLine.lineTo(100, 20);    // Línea 1
ctxLine.lineTo(20, 100);    // Línea 2
ctxLine.fillStyle = "skyblue";
ctxLine.fill();             // Se cierra automáticamente

/* Triángulo contorneado */
ctxLine.beginPath();
ctxLine.moveTo(120, 120);   // Punto inicial
ctxLine.lineTo(120, 40);    // Línea 1
ctxLine.lineTo(40, 120);    // Línea 2
ctxLine.closePath();        // Cierra la figura manualmente
ctxLine.strokeStyle = "black";
ctxLine.lineWidth = 2;
ctxLine.stroke();

/* ========= ARCOS========= */
const canvasArc = document.getElementById("canvasArc");
const ctxArc = canvasArc.getContext("2d");

for (let i = 0; i < 4; i++) {
  for (let j = 0; j < 3; j++) {
    ctxArc.beginPath();

    const x = 25 + j * 50;     // Coordenada X
    const y = 25 + i * 50;     // Coordenada Y
    const radius = 20;         // Radio
    const startAngle = 0;      // Ángulo inicial
    const endAngle = Math.PI + (Math.PI * j) / 2; // Ángulo final
    const counterclockwise = i % 2 !== 0; // Dirección

    ctxArc.arc(x, y, radius, startAngle, endAngle, counterclockwise);

    if (i > 1) {
      ctxArc.fillStyle = "lightcoral";
      ctxArc.fill();           // Arcos rellenos
    } else {
      ctxArc.stroke();         // Arcos contorneados
    }
  }
}

/* ========= CORAZÓN CON CURVAS DE BÉZIER (MEJORADO) ========= */
const canvasHeart = document.getElementById("canvasHeart");
const ctxHeart = canvasHeart.getContext("2d");

ctxHeart.beginPath();

// Punto inicial (abajo)
ctxHeart.moveTo(75, 120);

// Lado izquierdo
ctxHeart.bezierCurveTo(
  20, 80,    // Control 1
  20, 30,    // Control 2
  75, 45     // Punto superior centro
);

// Lado derecho
ctxHeart.bezierCurveTo(
  130, 30,   // Control 1
  130, 80,   // Control 2
  75, 120    // Regresa al inicio
);

ctxHeart.fillStyle = "crimson";
ctxHeart.fill();

/* ========= CURVAS CÚBICAS DE BÉZIER (CORAZÓN) ========= */
const canvasBezierCubic = document.getElementById("canvasBezierCubic");
const ctxCubic = canvasBezierCubic.getContext("2d");

ctxCubic.beginPath();
ctxCubic.moveTo(75, 40);

ctxCubic.bezierCurveTo(75, 37, 70, 25, 50, 25);
ctxCubic.bezierCurveTo(20, 25, 20, 62.5, 20, 62.5);
ctxCubic.bezierCurveTo(20, 80, 40, 102, 75, 120);
ctxCubic.bezierCurveTo(110, 102, 130, 80, 130, 62.5);
ctxCubic.bezierCurveTo(130, 62.5, 130, 25, 100, 25);
ctxCubic.bezierCurveTo(85, 25, 75, 37, 75, 40);

ctxCubic.fillStyle = "red";
ctxCubic.fill();

/* ========= RECTÁNGULOS CON rect() ========= */
const canvasRectPath = document.getElementById("canvasRectPath");
const ctxRectPath = canvasRectPath.getContext("2d");

/* Rectángulo relleno */
ctxRectPath.beginPath();
ctxRectPath.rect(20, 20, 80, 60);
ctxRectPath.fillStyle = "lightblue";
ctxRectPath.fill();

/* Rectángulo contorneado */
ctxRectPath.beginPath();
ctxRectPath.rect(120, 20, 60, 90);
ctxRectPath.strokeStyle = "black";
ctxRectPath.lineWidth = 2;
ctxRectPath.stroke();

/* ========= COMBINACIÓN DE TRAZADOS ========= */
const canvasCombo = document.getElementById("canvasCombo");
const ctxCombo = canvasCombo.getContext("2d");

/* Rectángulos redondeados */
roundedRect(ctxCombo, 12, 12, 150, 150, 15);
roundedRect(ctxCombo, 19, 19, 150, 150, 9);
roundedRect(ctxCombo, 53, 53, 49, 33, 10);
roundedRect(ctxCombo, 53, 119, 49, 16, 6);
roundedRect(ctxCombo, 135, 53, 49, 33, 10);
roundedRect(ctxCombo, 135, 119, 25, 49, 10);

/* Boca */
ctxCombo.beginPath();
ctxCombo.arc(37, 37, 13, Math.PI / 7, -Math.PI / 7, false);
ctxCombo.lineTo(31, 37);
ctxCombo.fill();

/* Detalles con rectángulos */
for (let i = 0; i < 8; i++) {
  ctxCombo.fillRect(51 + i * 16, 35, 4, 4);
}

for (let i = 0; i < 6; i++) {
  ctxCombo.fillRect(115, 51 + i * 16, 4, 4);
}

for (let i = 0; i < 8; i++) {
  ctxCombo.fillRect(51 + i * 16, 99, 4, 4);
}

/* Cuerpo con curvas Bézier */
ctxCombo.beginPath();
ctxCombo.moveTo(83, 116);
ctxCombo.lineTo(83, 102);
ctxCombo.bezierCurveTo(83, 94, 89, 88, 97, 88);
ctxCombo.bezierCurveTo(105, 88, 111, 94, 111, 102);
ctxCombo.lineTo(111, 116);
ctxCombo.lineTo(106.333, 111.333);
ctxCombo.lineTo(101.666, 116);
ctxCombo.lineTo(97, 111.333);
ctxCombo.lineTo(92.333, 116);
ctxCombo.lineTo(87.666, 111.333);
ctxCombo.lineTo(83, 116);
ctxCombo.fill();

/* Ojos */
ctxCombo.fillStyle = "white";
ctxCombo.beginPath();
ctxCombo.moveTo(91, 96);
ctxCombo.bezierCurveTo(88, 96, 87, 99, 87, 101);
ctxCombo.bezierCurveTo(87, 103, 88, 106, 91, 106);
ctxCombo.bezierCurveTo(94, 106, 95, 103, 95, 101);
ctxCombo.bezierCurveTo(95, 99, 94, 96, 91, 96);
ctxCombo.moveTo(103, 96);
ctxCombo.bezierCurveTo(100, 96, 99, 99, 99, 101);
ctxCombo.bezierCurveTo(99, 103, 100, 106, 103, 106);
ctxCombo.bezierCurveTo(106, 106, 107, 103, 107, 101);
ctxCombo.bezierCurveTo(107, 99, 106, 96, 103, 96);
ctxCombo.fill();

/* Pupilas */
ctxCombo.fillStyle = "black";
ctxCombo.beginPath();
ctxCombo.arc(101, 102, 2, 0, Math.PI * 2);
ctxCombo.arc(89, 102, 2, 0, Math.PI * 2);
ctxCombo.fill();
 
/* Función auxiliar para rectángulos con esquinas redondeadas */
function roundedRect(ctx, x, y, width, height, radius) {
  ctx.beginPath();
  ctx.moveTo(x, y + radius);
  ctx.arcTo(x, y + height, x + radius, y + height, radius);
  ctx.arcTo(x + width, y + height, x + width, y + height - radius, radius);
  ctx.arcTo(x + width, y, x + width - radius, y, radius);
  ctx.arcTo(x, y, x, y + radius, radius);
  ctx.stroke();
}

//OBJETOS 2D

function drawPath2D() {
    const canvas = document.getElementById("canvasPath2D");

    if (canvas.getContext) {
        const ctx = canvas.getContext("2d");

        // Rectángulo con Path2D
        const rectangle = new Path2D();
        rectangle.rect(10, 10, 50, 50);

        // Círculo con Path2D
        const circle = new Path2D();
        circle.arc(100, 35, 25, 0, 2 * Math.PI);

        // Dibujar
        ctx.stroke(rectangle);
        ctx.fill(circle);
    }
}

drawPath2D();

function drawSVGPath() {
    const canvas = document.getElementById("canvasSVGPath");

    if (canvas.getContext) {
        const ctx = canvas.getContext("2d");

        // Path2D creado desde un SVG path
        const p = new Path2D("M10 10 h 80 v 80 h -80 Z");

        ctx.fillStyle = "mediumseagreen";
        ctx.fill(p);

        ctx.strokeStyle = "black";
        ctx.lineWidth = 2;
        ctx.stroke(p);
    }
}

drawSVGPath();


