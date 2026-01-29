const svg = document.getElementById("canvas");
const undoBtn = document.getElementById("undo");
const countEl = document.getElementById("count");

const circles = [];
const RADIUS = 12;

function getSVGCoords(evt) {
        const rect = svg.getBoundingClientRect();
        return {
                x: ((evt.clientX - rect.left) / rect.width) * 1000,
                y: ((evt.clientY - rect.top) / rect.height) * 600
        };
}

svg.addEventListener("click", (e) => {
        const { x, y } = getSVGCoords(e);

        const circle = document.createElementNS(
                "http://www.w3.org/2000/svg",
                "circle"
        );

        circle.setAttribute("cx", x);
        circle.setAttribute("cy", y);
        circle.setAttribute("r", RADIUS);
        circle.setAttribute("fill", "#2563eb");

        svg.appendChild(circle);
        circles.push(circle);
        updateCount();
});

undoBtn.addEventListener("click", () => {
        const lastCircle = circles.pop();
        if (lastCircle) {
                svg.removeChild(lastCircle);
                updateCount();
        }
});

function updateCount() {
        countEl.textContent = circles.length;
}
