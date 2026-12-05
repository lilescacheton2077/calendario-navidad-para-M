document.addEventListener('DOMContentLoaded', () => {
    
    // 1. INTRO + AUDIO
    const introScreen = document.getElementById('intro-screen');
    const mainContent = document.getElementById('main-content');
    const musica = document.getElementById('musica-fondo');
    const btnMusica = document.getElementById('btn-musica');

    introScreen.addEventListener('click', () => {
        introScreen.classList.add('fade-out');
        mainContent.classList.remove('hidden');
        setTimeout(() => { introScreen.style.display = 'none'; }, 1000);

        // Arrancamos la música aprovechando el toque de la intro
        musica.volume = 0.4;
        musica.play().then(() => {
            btnMusica.style.display = 'block';
            btnMusica.textContent = '🔊';
        }).catch(err => {
            console.warn('El navegador bloqueó el audio:', err);
            btnMusica.style.display = 'block'; // plan B: que ella lo active manualmente
        });
    });

    // Botón de silenciar/reactivar
    btnMusica.addEventListener('click', () => {
        if (musica.paused) {
            musica.play();
            btnMusica.textContent = '🔊';
        } else {
            musica.pause();
            btnMusica.textContent = '🔇';
        }
    });

    crearNieve();

    // 2. LÓGICA DEL CALENDARIO
    const modal = document.getElementById('modal');
    const modalContenido = document.getElementById('modal-contenido-dinamico');
    const closeBtn = document.querySelector('.close');
    const cajas = document.querySelectorAll('.box');

    // SEGURIDAD: Verificamos la fecha REAL del dispositivo
    const hoy = new Date();
    const diaActual = hoy.getDate();
    const mesActual = hoy.getMonth()+1; // 12 = Diciembre

    // RECORREMOS LAS CAJAS
    cajas.forEach(caja => {
        const diaCaja = parseInt(caja.getAttribute('data-dia'));

        if (mesActual !== 12 || diaCaja > diaActual) {
            caja.classList.add('locked');
            
            caja.addEventListener('click', () => {
                modalContenido.innerHTML = `
                    <div style="font-size:3rem; margin-bottom:10px;">🎅</div>
                    <h2 style="color:#c0392b; font-family:'Mountains of Christmas', cursive;">¡Tramposilla!</h2>
                    <p>Aún no es día ${diaCaja}. Toca esperar un poquito más... 😉</p>
                `;
                const media = modalContenido.querySelector('img, video');
                if(media) media.remove();
                
                modal.style.display = "flex";
            });
        } else {
            caja.addEventListener('click', () => {
                
                if (!caja.classList.contains('opened')) {
                    caja.classList.add('opened');
                    caja.querySelector('span').style.display = 'none';
                }
                
                const contenido = caja.querySelector('.contenido-oculto').innerHTML;
                modalContenido.innerHTML = contenido;
                
                const media = modalContenido.querySelector('img, video');
                if (media) {
                    media.style.width = "100%";
                    media.style.maxHeight = "300px";
                    media.style.borderRadius = "12px";
                    media.style.objectFit = "cover";
                    media.style.marginTop = "15px";
                    media.style.display = "block";
                }
                
                modal.style.display = "flex";
            });
        }
    });

    // 3. CERRAR MODAL
    const cerrarModal = () => {
        modal.style.display = "none";
        const video = modalContenido.querySelector('video');
        if (video) {
            video.pause();
            video.currentTime = 0;
        }
    };

    closeBtn.onclick = cerrarModal;
    
    window.onclick = (event) => {
        if (event.target == modal) {
            cerrarModal();
        }
    }

    // 4. NIEVE
    function crearNieve() {
        const snowContainer = document.getElementById('snow-container');
        const numCopos = 30;
        
        snowContainer.innerHTML = '';

        for (let i = 0; i < numCopos; i++) {
            const copo = document.createElement('div');
            copo.classList.add('snowflake');
            copo.innerHTML = '❄';
            copo.style.left = Math.random() * 100 + 'vw';
            copo.style.animationDuration = (Math.random() * 3 + 2) + 's';
            copo.style.fontSize = (Math.random() * 1 + 0.5) + 'rem';
            copo.style.animationDelay = Math.random() * 5 + 's';
            snowContainer.appendChild(copo);
        }
    }
});