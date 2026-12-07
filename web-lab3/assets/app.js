"use strict";

const form = document.getElementById("point-form");
const yInput = document.getElementById("y-value");
const rInput = document.getElementById("r-value");

const message = document.getElementById("form-message");
const canvas = document.getElementById("area-canvas");

const ctx = canvas.getContext("2d");
const tbody = document.querySelector("#results-table tbody");

let busy = false;

function decimalInRange(value, min, max) {
    const text = value.trim().replace(",", ".");

    if (text.length > 64 || !/^-?(?:[0-9]+(?:\.[0-9]*)?|\.[0-9]+)$/.test(text)) {
        return null;
    }

    const negative = text.startsWith("-");
    const [whole, fraction = ""] = (negative ? text.slice(1) : text).split(".");
    const scale = 10n ** BigInt(fraction.length);
    const number = BigInt((whole || "0") + fraction) * (negative ? -1n : 1n);

    return number > BigInt(min) * scale && number < BigInt(max) * scale ? text : null;
}

function error(text) {
    message.textContent = text;
    message.classList.add("error");
}

form.addEventListener("submit", event => {
    if (busy) {
        event.preventDefault();
        return;
    }

    let problem = "";

    if (!form.querySelector('input[name="x"]:checked')) {
        problem = "Выберите хотя бы одно значение X";
    } else if (decimalInRange(yInput.value, -3, 3) === null) {
        problem = "Введите число Y: −3 < Y < 3";
    } else if (decimalInRange(rInput.value, 2, 5) === null) {
        problem = "Введите число R: 2 < R < 5";
    }

    if (problem) {
        event.preventDefault();
        error(problem);
    }

});

const graphCenter = 240;
const graphScale = 28;
const graphLimit = 7.5;
const radiusLegend = document.getElementById("radius-legend");

function radiusColor(radius) {
    const hue = ((radius - 2) * 137.508 + 210) % 360;

    return `hsl(${hue}, 70%, 40%)`;
}

function drawArea(radius, current) {
    const size = radius * graphScale;

    ctx.save();
    ctx.beginPath();
    ctx.moveTo(graphCenter - size, graphCenter);
    ctx.lineTo(graphCenter, graphCenter + size);
    ctx.lineTo(graphCenter, graphCenter + size / 2);
    ctx.arc(graphCenter, graphCenter, size / 2, Math.PI / 2, 0, true);
    ctx.lineTo(graphCenter + size / 2, graphCenter - size);
    ctx.lineTo(graphCenter, graphCenter - size);
    ctx.lineTo(graphCenter, graphCenter);
    ctx.closePath();

    ctx.fillStyle = radiusColor(radius);
    ctx.globalAlpha = current ? 0.24 : 0.12;
    ctx.fill();

    ctx.globalAlpha = current ? 1 : 0.65;
    ctx.strokeStyle = radiusColor(radius);
    ctx.lineWidth = current ? 2 : 1;
    ctx.setLineDash(current ? [] : [5, 4]);
    ctx.stroke();
    ctx.restore();
}

function draw() {
    const value = decimalInRange(rInput.value, 2, 5);
    const currentRadius = value === null ? null : Number(value);
    const radii = new Set();

    if (currentRadius !== null) {
        for (const row of tbody.rows) {
            radii.add(Number(row.dataset.r));
        }

        radii.add(currentRadius);
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.lineWidth = 1;
    ctx.strokeStyle = "#e4e4e4";

    for (let tick = -7; tick <= 7; tick++) {
        const position = graphCenter + tick * graphScale;

        ctx.beginPath();
        ctx.moveTo(position, 30);
        ctx.lineTo(position, 450);
        ctx.moveTo(30, position);
        ctx.lineTo(450, position);
        ctx.stroke();
    }

    radiusLegend.replaceChildren();

    for (const radius of [...radii].sort((a, b) => b - a)) {
        const current = radius === currentRadius;

        drawArea(radius, current);

        const item = document.createElement("span");
        const swatch = document.createElement("span");

        swatch.className = "radius-swatch";
        swatch.style.backgroundColor = radiusColor(radius);
        swatch.style.opacity = current ? "1" : "0.65";
        item.append(swatch, `R = ${radius}${current ? " (текущий)" : ""}`);
        radiusLegend.append(item);
    }

    ctx.strokeStyle = "#222";
    ctx.fillStyle = "#222";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(20, graphCenter);
    ctx.lineTo(460, graphCenter);
    ctx.lineTo(450, graphCenter - 5);
    ctx.moveTo(460, graphCenter);
    ctx.lineTo(450, graphCenter + 5);
    ctx.moveTo(graphCenter, 460);
    ctx.lineTo(graphCenter, 20);
    ctx.lineTo(graphCenter - 5, 30);
    ctx.moveTo(graphCenter, 20);
    ctx.lineTo(graphCenter + 5, 30);
    ctx.stroke();

    ctx.font = "12px Arial";

    for (let tick = -7; tick <= 7; tick++) {
        if (tick === 0) {
            continue;
        }

        const x = graphCenter + tick * graphScale;
        const y = graphCenter - tick * graphScale;

        ctx.beginPath();
        ctx.moveTo(x, graphCenter - 4);
        ctx.lineTo(x, graphCenter + 4);
        ctx.moveTo(graphCenter - 4, y);
        ctx.lineTo(graphCenter + 4, y);
        ctx.stroke();

        ctx.textAlign = "center";
        ctx.fillText(String(tick), x, graphCenter + 17);
        ctx.textAlign = "right";
        ctx.fillText(String(tick), graphCenter - 9, y + 4);
    }

    ctx.textAlign = "left";
    ctx.fillText("0", graphCenter + 7, graphCenter + 17);
    ctx.font = "bold 16px Arial";
    ctx.fillText("X", 456, graphCenter - 12);
    ctx.fillText("Y", graphCenter + 12, 24);

    if (currentRadius === null) {
        return;
    }

    for (const row of [...tbody.rows].reverse()) {
        const x = graphCenter + Number(row.dataset.x) * graphScale;
        const y = graphCenter - Number(row.dataset.y) * graphScale;
        const hit = row.dataset.hit === "true";

        ctx.save();
        ctx.beginPath();
        ctx.arc(x, y, 7, 0, 2 * Math.PI);
        ctx.strokeStyle = radiusColor(Number(row.dataset.r));
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.globalAlpha = 0.7;
        ctx.fillStyle = hit ? "#167043" : "#b82e36";
        ctx.beginPath();
        ctx.arc(x, y, 4, 0, 2 * Math.PI);
        ctx.fill();
        ctx.restore();
    }
}

function graphCoordinates(event) {
    const rect = canvas.getBoundingClientRect();
    const style = getComputedStyle(canvas);
    const left = parseFloat(style.borderLeftWidth);
    const top = parseFloat(style.borderTopWidth);
    const width = rect.width - left - parseFloat(style.borderRightWidth);
    const height = rect.height - top - parseFloat(style.borderBottomWidth);

    return {
        x: ((event.clientX - rect.left - left) * canvas.width / width - graphCenter) / graphScale,
        y: (graphCenter - (event.clientY - rect.top - top) * canvas.height / height) / graphScale
    };
}

canvas.addEventListener("mousemove", event => {
    if (decimalInRange(rInput.value, 2, 5) === null) {
        canvas.title = "";
        return;
    }

    const point = graphCoordinates(event);
    const nearby = [...tbody.rows].filter(row => {
        return Math.hypot(Number(row.dataset.x) - point.x, Number(row.dataset.y) - point.y) * graphScale <= 9;
    });

    if (nearby.length) {
        canvas.title = nearby.map(row => {
            return `X = ${row.dataset.x}, Y = ${row.dataset.y}, R = ${row.dataset.r}: ${row.dataset.hit === "true" ? "попадание" : "промах"}`;
        }).join("; ");
    } else {
        canvas.title = "";
    }
});

canvas.addEventListener("mouseleave", () => {
    canvas.title = "";
});

rInput.addEventListener("input", draw);

canvas.addEventListener("click", async event => {
    if (busy) {
        return;
    }

    const r = decimalInRange(rInput.value, 2, 5);

    if (r === null) {
        error("Введите корректный R");
        return;
    }

    const {x, y} = graphCoordinates(event);
    const clickLimit = Math.min(graphLimit, 1.5 * Number(r));

    if (Math.abs(x) > clickLimit || Math.abs(y) > clickLimit) {
        error(`При R = ${r} координаты клика должны быть от −${clickLimit} до ${clickLimit}`);
        return;
    }

    busy = true;
    form.querySelector('button[type="submit"]').disabled = true;
    message.classList.remove("error");
    message.textContent = "Проверяем точку…";

    try {
        const response = await fetch(form.action, {
            method: "POST",
            credentials: "same-origin",
            body: new URLSearchParams({source: "graph", x: x.toFixed(6), y: y.toFixed(6), r})
        });

        const page = new DOMParser().parseFromString(await response.text(), "text/html");

        if (!response.ok) {
            throw new Error(page.querySelector("#server-error")?.textContent || `Ошибка HTTP ${response.status}`);
        }

        const rows = [...page.querySelectorAll("#check-results tbody tr")];

        if (!rows.length) {
            throw new Error("Сервер не вернул результат проверки.");
        }

        for (const row of rows) {
            tbody.prepend(document.importNode(row, true));
        }

        document.getElementById("empty-history").hidden = true;
        message.textContent = rows[0].dataset.hit === "true" ? "Точка попала в область." : "Точка не попала в область.";

        draw();
    } catch (failure) {
        error(failure.message);
    }

    finally {
        busy = false;
        form.querySelector('button[type="submit"]').disabled = false;
    }
});

draw();
