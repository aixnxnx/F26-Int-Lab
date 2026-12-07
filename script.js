const canvas = document.getElementById("riso-canvas");
const ctx = canvas ? canvas.getContext("2d") : null;

if (canvas && ctx) {
    const PINK = { r: 255, g: 0, b: 72 };
    const BLUE = { r: 0, g: 175, b: 255 };

    const mouse = {
        x: window.innerWidth / 2,
        y: window.innerHeight / 2,
        active: false
    };

    let dots = [];

    function lerp(a, b, t) {
        return a + (b - a) * t;
    }

    function mixRgb(c1, c2, t) {
        const r = Math.round(lerp(c1.r, c2.r, t));
        const g = Math.round(lerp(c1.g, c2.g, t));
        const b = Math.round(lerp(c1.b, c2.b, t));
        return `${r}, ${g}, ${b}`;
    }

    function resizeCanvas() {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = window.innerWidth * dpr;
        canvas.height = window.innerHeight * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        buildDots();
    }

    function buildDots() {
        dots = [];
        const spacing = 34;
        const cols = Math.ceil(window.innerWidth / spacing) + 1;
        const rows = Math.ceil(window.innerHeight / spacing) + 1;

        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                const jitterX = Math.sin(r * 12.9898 + c * 78.233) * 2.2;
                const jitterY = Math.cos(r * 45.164 + c * 94.673) * 2.2;
                const x = c * spacing + jitterX;
                const y = r * spacing + jitterY;

                dots.push({
                    baseX: x,
                    baseY: y,
                    x,
                    y,
                    baseRadius: 4 + ((r + c) % 2) * 1
                });
            }
        }
    }

    window.addEventListener("pointermove", (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
        mouse.active = true;
    });

    document.addEventListener("pointerleave", () => {
        mouse.active = false;
    });

    window.addEventListener("blur", () => {
        mouse.active = false;
    });

    function animate() {
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

        const influenceRadius = 220;
        const colorRadius = 150;
        const maxPull = 26;
        const ease = 0.08;

        for (const d of dots) {
            let targetX = d.baseX;
            let targetY = d.baseY;
            let colorMix = 0;

            if (mouse.active) {
                const baseDx = mouse.x - d.baseX;
                const baseDy = mouse.y - d.baseY;
                const baseDist = Math.hypot(baseDx, baseDy);

                if (baseDist < influenceRadius && baseDist > 0.001) {
                    const falloff = 1 - baseDist / influenceRadius;
                    const pull = falloff * falloff * maxPull;
                    targetX += (baseDx / baseDist) * pull;
                    targetY += (baseDy / baseDist) * pull;
                }

                const curDist = Math.hypot(mouse.x - d.x, mouse.y - d.y);
                if (curDist < colorRadius) {
                    const raw = 1 - curDist / colorRadius;
                    colorMix = raw * raw * (3 - 2 * raw);
                }
            }

            d.x += (targetX - d.x) * ease;
            d.y += (targetY - d.y) * ease;

            const rgb = mixRgb(PINK, BLUE, colorMix);
            const alpha = 0.24 + colorMix * 0.42;
            const currentRadius = d.baseRadius + colorMix * 3.5;

            ctx.fillStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.arc(d.x, d.y, currentRadius, 0, Math.PI * 2);
            ctx.fill();
        }

        requestAnimationFrame(animate);
    }

    window.addEventListener("resize", resizeCanvas);
    resizeCanvas();
    animate();
}