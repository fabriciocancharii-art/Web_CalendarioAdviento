
alert("JavaScript está funcionando");

/* =====================================
   CALENDARIO DE ADVIENTO - TODAS
===================================== */

// Lista de los 24 obsequios

const gifts = [
    {
        title: "Válido por un desayuno",
        description: "Una mañana bonita para empezar el día juntos. Hoy quiero consentirte desde temprano.",
        icon: "☕"
    },
    {
        title: "Válido por un chocolate",
        description: "Porque la vida es más dulce con pequeños detalles. Este chocolate es solo para ti.",
        icon: "🍫"
    },
    {
        title: "Válido por un postre",
        description: "Un dulce momento para alguien que merece cosas bonitas. ¡Hoy toca consentirte!",
        icon: "🧁"
    },
    {
        title: "Válido por un labial",
        description: "Porque mereces sentirte bonita todos los días. Hoy tienes un regalito pendiente conmigo.",
        icon: "💄"
    },
    {
        title: "Válido por una salida juntos",
        description: "Una cita para disfrutar, conversar, reír y crear otro recuerdo bonito.",
        icon: "💕"
    },
    {
        title: "Válido por un ramo de flores",
        description: "No necesitas una fecha especial para recibir flores. Hoy quiero recordarte lo especial que eres.",
        icon: "💐"
    },
    {
        title: "Válido por una tarde de películas",
        description: "Tú eliges la película, yo preparo el ambiente y disfrutamos de una tarde bonita.",
        icon: "🎬"
    },
    {
        title: "Válido por un helado",
        description: "Una excusa perfecta para salir, caminar y compartir algo rico contigo.",
        icon: "🍦"
    },
    {
        title: "Válido por un abrazo de 5 minutos",
        description: "Sin apuros, sin preocupaciones. Solo un abrazo largo para recordarte cuánto te quiero.",
        icon: "🤗"
    },
    {
        title: "Válido por una cena especial",
        description: "Una noche preparada con cariño, buena comida y una compañía aún mejor.",
        icon: "🍽️"
    },
    {
        title: "Válido por un perfume",
        description: "Un detalle para que tengas algo bonito que te recuerde cuánto pienso en ti.",
        icon: "🌷"
    },
    {
        title: "Válido por una carta escrita a mano",
        description: "Unas palabras que podrás guardar y leer cada vez que quieras recordar este momento.",
        icon: "💌"
    },
    {
        title: "Válido por una cita sorpresa",
        description: "No preguntes a dónde iremos. Solo prepárate para pasar un momento especial.",
        icon: "✨"
    },
    {
        title: "Válido por un día de consentimientos",
        description: "Hoy tú eres la prioridad. Quiero hacerte sentir querida y especial.",
        icon: "👑"
    },
    {
        title: "Válido por tu snack favorito",
        description: "Ese antojito que tanto te gusta. ¡Hoy corre por mi cuenta!",
        icon: "🍓"
    },
    {
        title: "Válido por una sesión de fotografías",
        description: "Quiero guardar más recuerdos contigo y tener fotografías de nuestros momentos bonitos.",
        icon: "📸"
    },
    {
        title: "Válido por un accesorio",
        description: "Un pequeño detalle elegido pensando en ti y en lo mucho que mereces.",
        icon: "🎀"
    },
    {
        title: "Válido por un masaje relajante",
        description: "Un momento para descansar, olvidarte del estrés y dejarte consentir.",
        icon: "🕯️"
    },
    {
        title: "Válido por una tarde de compras",
        description: "Un paseo para elegir algo que te guste. Hoy tienes un gustito pendiente.",
        icon: "🛍️"
    },
    {
        title: "Válido por una sorpresa misteriosa",
        description: "No puedo contarte qué es todavía. Solo puedo decirte que lo preparé con mucho cariño.",
        icon: "🎁"
    },
    {
        title: "Válido por una salida a tu lugar favorito",
        description: "Tú eliges el destino y yo me encargo de acompañarte. Lo importante es compartirlo contigo.",
        icon: "🌹"
    },
    {
        title: "Válido por una noche especial",
        description: "Una noche diferente, con detalles bonitos y momentos que podamos recordar.",
        icon: "🌙"
    },
    {
        title: "Válido por un regalo sorpresa",
        description: "Porque todavía quedan detalles por descubrir. Este regalo es una pequeña muestra de cariño.",
        icon: "🎀"
    },
    {
        title: "Válido por un regalo navideño especial",
        description: "Llegamos al último día, pero no al final de las sorpresas. Feliz Navidad. Espero que siempre tengas motivos para sonreír.",
        icon: "🎄"
    }
];


// Colores de las cajas

const colors = [
    "red",
    "cream",
    "green",
    "red",
    "blue",
    "green",
    "burgundy",
    "cream",
    "red",
    "green",
    "gold",
    "cream"
];


// Elementos HTML

const welcomeScreen = document.getElementById("welcomeScreen");
const calendarScreen = document.getElementById("calendarScreen");
const calendarGrid = document.getElementById("calendarGrid");

const enterButton = document.getElementById("enterButton");
const door = document.querySelector(".door");

const giftModal = document.getElementById("giftModal");
const closeModal = document.getElementById("closeModal");
const returnButton = document.getElementById("returnButton");

const music = document.getElementById("backgroundMusic");


// Elementos del contenido del regalo

const giftDay = document.getElementById("giftDay");
const giftTitle = document.getElementById("giftTitle");
const giftDescription = document.getElementById("giftDescription");
const giftIcon = document.getElementById("giftIcon");


// =====================================
// CALCULAR DIA ACTUAL
// =====================================

function getAvailableDay() {

    const now = new Date();

    const month = now.getMonth();
    const day = now.getDate();

    if (month === 11) {
        return Math.min(day, 24);
    }

    if (month > 11) {
        return 24;
    }

    return 0;
}


// =====================================
// GENERAR CALENDARIO
// =====================================

function createCalendar() {

    calendarGrid.innerHTML = "";

    const availableDay = getAvailableDay();

    for (let i = 1; i <= 24; i++) {

        const gift = document.createElement("div");

        const color = colors[(i - 1) % colors.length];

        const isAvailable = i <= availableDay;
        const isToday = i === availableDay;

        gift.className = `gift-box ${color}`;

        if (isAvailable) {
            gift.classList.add("available");
        } else {
            gift.classList.add("locked");
        }

        if (isToday) {
            gift.classList.add("today");
        }

        const bow = document.createElement("span");
        bow.className = "ribbon-bow";
        bow.textContent = "🎀";

        const number = document.createElement("span");
        number.className = "gift-number";
        number.textContent = i;

        const lock = document.createElement("span");
        lock.className = "gift-lock";
        lock.textContent = isAvailable ? "✦" : "🔒";

        gift.appendChild(bow);
        gift.appendChild(lock);
        gift.appendChild(number);

        if (isAvailable) {

            gift.addEventListener("click", () => {
                openGift(i);
            });

        } else {

            gift.title = `Este regalo estará disponible el ${i} de diciembre`;

        }

        calendarGrid.appendChild(gift);
    }

    updateProgress(availableDay);
}


// =====================================
// ACTUALIZAR PROGRESO
// =====================================

function updateProgress(availableDay) {

    const percentage = (availableDay / 24) * 100;

    document.getElementById("progressFill").style.width =
        percentage + "%";

    document.getElementById("progressText").textContent =
        `${availableDay} / 24 disponibles`;
}


// =====================================
// ABRIR UN REGALO
// =====================================

function openGift(day) {

    const gift = gifts[day - 1];

    if (day > getAvailableDay()) {
        return;
    }

    giftDay.textContent = `${day} DE DICIEMBRE`;

    giftTitle.textContent = gift.title;

    giftDescription.textContent = gift.description;

    giftIcon.textContent = gift.icon;

    giftModal.classList.add("active");

    document.body.style.overflow = "hidden";
}


// =====================================
// CERRAR VENTANA
// =====================================

function closeGift() {

    giftModal.classList.remove("active");

    document.body.style.overflow = "";
}

closeModal.addEventListener("click", closeGift);

returnButton.addEventListener("click", closeGift);


// Cerrar al pulsar fuera del sobre

giftModal.addEventListener("click", (event) => {

    if (event.target === giftModal) {
        closeGift();
    }

});


// =====================================
// ABRIR CALENDARIO Y REPRODUCIR MUSICA
// =====================================

enterButton.addEventListener("click", () => {

    // Evitar que se pulse varias veces
    enterButton.disabled = true;

    console.log("Abriendo calendario...");

    // Abrir la puerta
    door.classList.add("open");

    // Reproducir música al hacer clic
    if (music) {

        music.volume = 0.5;

        music.play().catch(error => {
            console.error("No se pudo reproducir la música:", error);
        });

    }

    // Mostrar el calendario después de la animación
    setTimeout(() => {

        welcomeScreen.classList.add("hidden");
        calendarScreen.classList.remove("hidden");

        createCalendar();

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }, 850);

});


// =====================================
// INICIAR CALENDARIO
// =====================================

createCalendar();
