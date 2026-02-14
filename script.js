let input = "";
const correctDate = "10082024"; // Cambia esto por tu fecha especial (DDMMAAAA)

function addNumber(num) {
    if (input.length < 8) {
        input += num;
        document.getElementById("display").innerText = input;
    }
}

function clearDisplay() {
    input = "";
    document.getElementById("display").innerText = "DD / MM / AAAA";
}

function checkDate() {
    if (input === correctDate) {
        document.getElementById("login-screen").classList.add("hidden");
        document.getElementById("surprise-screen").classList.remove("hidden");
        lanzarCorazones();
    } else {
        const display = document.getElementById("display");
        
        // Mensaje con cara enojada
        display.innerText = "¡Queee! ¿No te acuerdas? 😤💢";
        display.classList.add("shake-error"); // Añadimos una animación de sacudida
        
        setTimeout(() => {
            clearDisplay();
            display.classList.remove("shake-error");
        }, 2000);
    }
}

function lanzarCorazones() {
    const cantidad = 50; // Cuántos corazones quieres
    for (let i = 0; i < cantidad; i++) {
        setTimeout(() => {
            const heart = document.createElement("div");
            heart.classList.add("heart-particle");
            heart.innerHTML = "❤️"; // Puedes usar 💖, 💗, 💕
            
            // Posición aleatoria
            heart.style.left = Math.random() * 100 + "vw";
            // Tamaño aleatorio
            heart.style.fontSize = (Math.random() * 20 + 10) + "px";
            // Duración de caída aleatoria (entre 3 y 6 segundos)
            heart.style.animationDuration = (Math.random() * 3 + 3) + "s";
            // Opacidad aleatoria
            heart.style.opacity = Math.random();

            document.body.appendChild(heart);

            // Limpiar el elemento después de que termine la animación
            setTimeout(() => { heart.remove(); }, 6000);
        }, i * 100); // Salen uno tras otro
    }
}

function escribirTexto(elemento, texto, velocidad) {
    let i = 0;
    elemento.innerHTML = ""; // Limpiamos el texto inicial
    let interval = setInterval(() => {
        if (i < texto.length) {
            elemento.innerHTML += texto.charAt(i);
            i++;
        } else {
            clearInterval(interval);
        }
    }, velocidad);
}

// Para activarlo, cámbialo dentro de tu función checkDate:
if (input === correctDate) {
    document.getElementById("login-screen").classList.add("hidden");
    const sorpresa = document.getElementById("surprise-screen");
    sorpresa.classList.remove("hidden");
    
    // Llamamos al efecto de escritura para tu mensaje
    const mensaje = document.querySelector(".romantic-title2");
    const miTexto = "Quiero que seas mi San Valentín hoy y siempre. Eres mi persona favorita... ❤️";
    escribirTexto(mensaje, miTexto, 100); // 100ms por letra
    
    lanzarCorazones();
}