function crearContenidoDia24() {
    return `
        <h2>Feliz Navidad, mi amor</h2>
        <p class="pixel-scene-intro">Aunque vengamos de lugares distintos, siempre quiero encontrarte en el centro. ❤️</p>
        <div class="pixel-scene" role="img"
            aria-label="Animación pixel art: un chico de piel morena y una chica pelirroja se acercan, se besan y aparecen un corazón y fuegos artificiales.">
            <svg class="pixel-heart" viewBox="0 0 16 16" aria-hidden="true">
                <path fill="#ff4d75"
                    d="M3 2h3v1h2V2h3v1h2v2h1v4h-2v2h-2v2H8v2H6v-2H4v-2H2V9H1V5h1V3h1z" />
                <path fill="#ff9aae" d="M3 4h3v1H4v2H3z" />
            </svg>
            <div class="pixel-person pixel-person--boy" aria-hidden="true">
                <svg viewBox="0 0 16 24" shape-rendering="crispEdges">
                    <g class="pixel-head pixel-head--boy">
                        <path fill="#17131d" d="M4 4h2V3h6v1h2v3h-1v3h-2V6H6v4H4V8H3V5h1z" />
                        <path fill="#8d5138" d="M4 7h1v3H4zM11 7h2v3h-2z" />
                        <path fill="#a96547" d="M5 5h6v6H5zM7 11h3v1H7z" />
                        <path fill="#17131d" d="M5 5h6v1H5zM5 6h1v2H5zM11 6h1v2h-1z" />
                        <path fill="#f3e8d8" d="M6 7h2v1H6zM9 7h2v1H9z" />
                        <path fill="#25181a" d="M7 7h1v1H7zM10 7h1v1h-1z" />
                        <path fill="#8d5138" d="M8 8h1v1H8z" />
                        <path fill="#17131d" d="M8 10h1v1H8zM9 10h1v1H9zM10 10h1v1h-1z" />
                    </g>
                    <path fill="#263e72" d="M8 12h5v1h2v6h-2v1H7v-1H5v-6h3z" />
                    <path fill="#a96547" d="M5 13h2v5H6v2H5v-1H4v-3h1zM13 13h2v4h-1v3h-1v-1h-1v-3h1z" />
                    <path fill="#202031" d="M7 19h3v3H9v1H6v-1h1zM11 19h3v3h1v1h-4v-1z" />
                    <path fill="#e8e3df" d="M6 23h4v1H6zM11 23h4v1h-4z" />
                </svg>
            </div>
            <div class="pixel-person pixel-person--girl" aria-hidden="true">
                <svg viewBox="0 0 16 24" shape-rendering="crispEdges">
                    <g class="pixel-head pixel-head--girl">
                        <path fill="#704337" d="M4 2h7v1h2v7h-1v3h-2V6H6v6H4v-3H3V4h1z" />
                        <path fill="#f7dec9" d="M5 5h6v6H5zM4 7h1v3H4zM11 7h1v3h-1zM7 11h3v1H7z" />
                        <path fill="#92594a" d="M5 4h6v2H5zM4 6h1v5H4zM11 6h1v6h-1z" />
                        <path fill="#f3e8d8" d="M6 7h2v1H6zM9 7h2v1H9z" />
                        <path fill="#25181a" d="M6 7h1v1H6zM9 7h1v1H9z" />
                        <path fill="#d9aa95" d="M8 8h1v1H8z" />
                        <path fill="#17131d" d="M7 10h1v1H7zM8 10h1v1H8zM9 10h1v1H9z" />
                        <path fill="#e8ad39" d="M3 9h1v2H3zM3 11h1v1H3zM12 9h1v2h-1zM12 11h1v1h-1z" />
                    </g>
                    <path fill="#9f6b94" d="M6 12h3v1h2v2h1v5h-1v1H4v-1H3v-5h1v-2h2z" />
                    <path fill="#f5d2b7" d="M4 14h1v3H4v1H3v-1h1v-3zM11 14h1v3h1v1h-1v-1h-1z" />
                    <path fill="#f5d2b7" d="M3 17h2v1H4v1H3zM11 17h2v1h-1v1h-1z" />
                    <path fill="#4b3551" d="M4 20h3v3H6v1H3v-1h1zM8 20h3v3h1v1H8v-1z" />
                    <path fill="#f1ede9" d="M3 23h4v1H3zM8 23h4v1H8z" />
                </svg>
            </div>
            <span class="pixel-firework pixel-firework--left" aria-hidden="true">
                <i class="pixel-firework__rocket"></i><i class="pixel-firework__burst"></i>
            </span>
            <span class="pixel-firework pixel-firework--right" aria-hidden="true">
                <i class="pixel-firework__rocket"></i><i class="pixel-firework__burst pixel-firework__burst--diamond"></i>
            </span>
            <span class="pixel-firework pixel-firework--center" aria-hidden="true">
                <i class="pixel-firework__rocket"></i>
                <i class="pixel-firework__burst pixel-firework__burst--large"></i>
                <i class="pixel-firework__burst pixel-firework__burst--halo"></i>
            </span>
        </div>
        <p class="pixel-scene-caption">Te quiero hoy y en todos los diciembres que nos queden. ❤️</p>
    `;
}

function iniciarFuegosArtificiales(escena) {
    const palette = ['#ffca3a', '#ff6b6b', '#ff4d9d', '#7be0ad', '#67d4ff', '#b68bff', '#f8f2a5'];
    const fireworks = escena.querySelectorAll('.pixel-firework');

    fireworks.forEach((firework) => {
        let previousBurstColor;

        function chooseColor(excludedColors) {
            const availableColors = palette.filter(color => !excludedColors.includes(color));
            return availableColors[Math.floor(Math.random() * availableColors.length)];
        }

        function recolor() {
            const otherBurstColors = Array.from(fireworks)
                .filter(other => other !== firework)
                .map(other => other.style.getPropertyValue('--burst-color'))
                .filter(Boolean);
            const excludedColors = previousBurstColor
                ? [...otherBurstColors, previousBurstColor]
                : otherBurstColors;
            const burstColor = chooseColor(excludedColors);
            const rocketColor = chooseColor([...excludedColors, burstColor]);
            const haloColor = chooseColor([...excludedColors, burstColor, rocketColor]);
            previousBurstColor = burstColor;

            firework.style.setProperty('--burst-color', burstColor);
            firework.style.setProperty('--rocket-color', rocketColor);
            firework.style.setProperty('--halo-color', haloColor);
        }

        recolor();
        firework.addEventListener('animationiteration', (event) => {
            if (event.target === firework) {
                recolor();
            }
        });
    });
}
