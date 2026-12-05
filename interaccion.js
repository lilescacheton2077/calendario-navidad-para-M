document.addEventListener('DOMContentLoaded', () => {

    // MODO_PRUEBA = true desbloquea todos los días para previsualizar
    const MODO_PRUEBA = false;

    // 1. INTRO + AUDIO
    const introScreen = document.getElementById('intro-screen');
    const mainContent = document.getElementById('main-content');
    const musica = document.getElementById('musica-fondo');
    const btnMusica = document.getElementById('btn-musica');

    function actualizarBotonMusica() {
        btnMusica.textContent = musica.paused ? '🔇' : '🔊';
        btnMusica.setAttribute('aria-pressed', String(!musica.paused));
    }

    function entrar() {
        introScreen.classList.add('fade-out');
        mainContent.classList.remove('hidden');
        setTimeout(() => { introScreen.style.display = 'none'; }, 1000);

        // Arrancamos la música aprovechando el toque de la intro
        musica.volume = 0.2;
        btnMusica.style.display = 'block';
        musica.play().then(actualizarBotonMusica).catch(err => {
            console.warn('El navegador bloqueó el audio:', err);
            actualizarBotonMusica(); // plan B: que ella lo active manualmente
        });
    }

    introScreen.addEventListener('click', entrar);
    introScreen.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            entrar();
        }
    });

    // Botón de silenciar/reactivar
    btnMusica.addEventListener('click', () => {
        if (musica.paused) {
            musica.play().then(actualizarBotonMusica).catch(actualizarBotonMusica);
        } else {
            musica.pause();
            actualizarBotonMusica();
        }
    });

    // 2. MODAL
    const modal = document.getElementById('modal');
    const modalContenido = document.getElementById('modal-contenido-dinamico');
    const closeBtn = document.querySelector('.close');

    function abrirModal() {
        modal.style.display = 'flex';
        document.body.classList.add('modal-open');
    }

    function cerrarModal() {
        modal.style.display = 'none';
        modal.classList.remove('modal--pixel-scene');
        document.body.classList.remove('modal-open');
        const video = modalContenido.querySelector('video');
        if (video) {
            video.pause();
            video.currentTime = 0;
        }
    }

    closeBtn.addEventListener('click', cerrarModal);

    modal.addEventListener('click', (event) => {
        if (event.target === modal) {
            cerrarModal();
        }
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && modal.style.display === 'flex') {
            cerrarModal();
        }
    });

    // 3. LÓGICA DEL CALENDARIO
    const calendario = document.getElementById('calendar');
    const cajas = calendario.querySelectorAll('.box');

    // SEGURIDAD: fecha REAL del dispositivo (getDate = día del mes)
    const hoy = new Date();
    const diaActual = hoy.getDate();
    const esDiciembre = hoy.getMonth() === 11; // 11 = diciembre

    function recordarAbierto(dia) {
        try { localStorage.setItem(`dia-${dia}`, '1'); } catch (e) { /* modo privado */ }
    }

    function estabaAbierto(dia) {
        try { return localStorage.getItem(`dia-${dia}`) === '1'; } catch (e) { return false; }
    }

    function marcarAbierta(caja) {
        caja.classList.add('opened');
        caja.setAttribute('aria-expanded', 'true');
    }

    function mostrarDia(caja, dia) {
        marcarAbierta(caja);
        recordarAbierto(dia);
        modalContenido.innerHTML = dia === 24
            ? crearContenidoDia24()
            : caja.querySelector('.contenido-oculto').innerHTML;
        if (dia === 24) {
            iniciarFuegosArtificiales(modalContenido.querySelector('.pixel-scene'));
        }
        modalContenido.classList.add('day-opening');
        modal.classList.toggle('modal--pixel-scene', dia === 24);
        abrirModal();
    }

    function mostrarBloqueado(dia) {
        modal.classList.remove('modal--pixel-scene');
        const titulo = esDiciembre ? '¡Tramposilla!' : 'Todavía no, cielo';
        const texto = esDiciembre
            ? `Aún no es día ${dia}. Toca esperar un poquito más... 😉`
            : 'El calendario se abre en diciembre. 🎄';

        modalContenido.innerHTML = `
            <div style="font-size:3rem; margin-bottom:10px;">🎅</div>
            <h2>${titulo}</h2>
            <p>${texto}</p>
        `;
        abrirModal();
    }

    cajas.forEach(caja => {
        const dia = Number(caja.dataset.dia);

        caja.setAttribute('role', 'button');
        caja.setAttribute('aria-label', `Día ${dia}`);
        caja.tabIndex = 0;

        if (!MODO_PRUEBA && (!esDiciembre || dia > diaActual)) {
            caja.classList.add('locked');
            caja.setAttribute('aria-disabled', 'true');
        } else if (estabaAbierto(dia)) {
            marcarAbierta(caja);
        }

    });

    function obtenerCaja(event) {
        if (!(event.target instanceof Element)) {
            return null;
        }

        const caja = event.target.closest('.box');
        return caja && calendario.contains(caja) ? caja : null;
    }

    function pulsarCaja(caja) {
        const dia = Number(caja.dataset.dia);

        if (caja.classList.contains('locked')) {
            mostrarBloqueado(dia);
        } else {
            mostrarDia(caja, dia);
        }
    }

    calendario.addEventListener('click', (event) => {
        const caja = obtenerCaja(event);
        if (caja) {
            pulsarCaja(caja);
        }
    });

    calendario.addEventListener('keydown', (event) => {
        if (event.key !== 'Enter' && event.key !== ' ') {
            return;
        }

        const caja = obtenerCaja(event);
        if (caja) {
            event.preventDefault();
            pulsarCaja(caja);
        }
    });

    // 4. NIEVE (se omite si el usuario prefiere menos movimiento)
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        crearNieve();
    }

    function crearNieve() {
        const snowContainer = document.getElementById('snow-container');
        const numCopos = 30;
        const copos = document.createDocumentFragment();

        snowContainer.innerHTML = '';

        for (let i = 0; i < numCopos; i++) {
            const copo = document.createElement('div');
            copo.classList.add('snowflake');
            copo.textContent = '❄';
            copo.style.left = Math.random() * 100 + 'vw';
            copo.style.animationDuration = (Math.random() * 3 + 2) + 's';
            copo.style.fontSize = (Math.random() * 1 + 0.5) + 'rem';
            copo.style.animationDelay = Math.random() * 5 + 's';
            copos.appendChild(copo);
        }

        snowContainer.appendChild(copos);
    }
});
