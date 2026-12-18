// ============================================================
// DATOS DE PRODUCTOS (separados de la presentación)
// Para agregar un juego nuevo, solo añade un objeto a este array.
// ============================================================
const productos = [
  { id: 1,  nombre: "Minecraft", genero: "Aventura", plataforma: "PC",
    descripcion: "Construye, explora y sobrevive en un mundo infinito de bloques. Juega solo o con amigos.",
    precio: 29.99, precioAnterior: 34.99, popular: true,
    imagen: "img/minecraft.jpg" },

  { id: 2,  nombre: "Resident Evil 4", genero: "Terror", plataforma: "PlayStation 5",
    descripcion: "Survival horror de acción. Leon debe rescatar a la hija del presidente en un pueblo aterrador.",
    precio: 39.99, precioAnterior: 59.99, popular: true,
    imagen: "img/resident-evil-4.jpg" },

  { id: 3,  nombre: "Free Fire - Pack de Diamantes", genero: "Acción", plataforma: "Móvil",
    descripcion: "Battle royale de 50 jugadores. Recarga diamantes para skins, personajes y pases de temporada.",
    precio: 9.99, popular: true,
    imagen: "img/free-fire.jpg" },

  { id: 4,  nombre: "Grand Theft Auto V", genero: "Acción", plataforma: "Xbox Series X",
    descripcion: "Mundo abierto con tres protagonistas, atracos épicos y el modo online más popular.",
    precio: 29.99, precioAnterior: 39.99, popular: true,
    imagen: "img/gta-v.jpg" },

  { id: 5,  nombre: "EA Sports FC 26", genero: "Deportes", plataforma: "PlayStation 5",
    descripcion: "El simulador de fútbol con ligas y clubes oficiales, modo carrera y Ultimate Team.",
    precio: 69.99,
    imagen: "img/fc-26.jpg" },

  { id: 6,  nombre: "Fortnite - Pack V-Bucks", genero: "Acción", plataforma: "PC",
    descripcion: "Moneda del juego para comprar skins, emotes y el Pase de Batalla de la temporada.",
    precio: 8.99, popular: true,
    imagen: "img/fortnite.jpg" },

  { id: 7,  nombre: "Elden Ring", genero: "RPG", plataforma: "PC",
    descripcion: "RPG de acción y mundo abierto creado por FromSoftware y George R. R. Martin.",
    precio: 49.99, precioAnterior: 59.99,
    imagen: "img/elden-ring.jpg" },

  { id: 8,  nombre: "Zelda: Tears of the Kingdom", genero: "Aventura", plataforma: "Nintendo Switch",
    descripcion: "Link explora los cielos y las profundidades de Hyrule con nuevos poderes de construcción.",
    precio: 69.99,
    imagen: "img/zelda-totk.jpg" },

  { id: 9,  nombre: "Call of Duty: Black Ops 6", genero: "Acción", plataforma: "Xbox Series X",
    descripcion: "Shooter en primera persona con campaña de espionaje, multijugador y Zombis.",
    precio: 59.99,
    imagen: "img/call-of-duty.jpg" },

  { id: 10, nombre: "Hollow Knight: Silksong", genero: "Aventura", plataforma: "Nintendo Switch",
    descripcion: "Aventura metroidvania 2D. Hornet recorre un reino de insectos lleno de secretos y jefes.",
    precio: 19.99,
    imagen: "img/silksong.jpg" },

  { id: 11, nombre: "Mortal Kombat 1", genero: "Lucha", plataforma: "PlayStation 5",
    descripcion: "El clásico juego de lucha renace con nuevos kombatientes, fatalities y modo historia.",
    precio: 44.99, precioAnterior: 69.99,
    imagen: "img/mortal-kombat.jpg" },

  { id: 12, nombre: "Stardew Valley", genero: "Simulación", plataforma: "Nintendo Switch",
    descripcion: "Hereda una granja, cultiva, pesca y haz amigos en este relajante simulador.",
    precio: 14.99,
    imagen: "img/stardew.jpg" },

  { id: 13, nombre: "New Super Mario Bros. U Deluxe", genero: "Aventura", plataforma: "Nintendo Switch",
    descripcion: "Mario, Luigi y Peach corren y saltan por mundos de plataformas, solos o hasta con 4 jugadores.",
    precio: 49.99, precioAnterior: 59.99, popular: true,
    imagen: "img/mario.jpg" },

  { id: 14, nombre: "Tortugas Ninja: Splintered Fate", genero: "Acción", plataforma: "Nintendo Switch",
    descripcion: "Las cuatro tortugas ninja luchan en niveles que cambian en cada partida. Juega solo o en cooperativo.",
    precio: 24.99, popular: true,
    imagen: "img/tmnt.jpg" },

  { id: 15, nombre: "Serpientes y Escaleras", genero: "Casual", plataforma: "Móvil",
    descripcion: "El juego de mesa de toda la vida, con dados y tableros coloridos para jugar en familia.",
    precio: 2.99,
    imagen: "img/serpientes-escaleras.jpg" },

  { id: 16, nombre: "Block Puzzle Gems", genero: "Puzzle", plataforma: "Móvil",
    descripcion: "Acomoda los bloques, completa líneas y consigue gemas en este relajante juego de lógica.",
    precio: 1.99,
    imagen: "img/block-puzzle.jpg" },

  { id: 17, nombre: "Roblox - Pack de Robux", genero: "Aventura", plataforma: "PC",
    descripcion: "Moneda para comprar accesorios y mejoras en millones de mundos creados por la comunidad.",
    precio: 9.99, popular: true,
    imagen: "img/roblox.jpg" },

  { id: 18, nombre: "Stumble Guys - Pack de Gemas", genero: "Acción", plataforma: "Móvil",
    descripcion: "Carreras locas de hasta 32 jugadores. Compra gemas para desbloquear skins y emotes.",
    precio: 4.99, popular: true,
    imagen: "img/stumble-guys.jpg" },

  { id: 19, nombre: "Monopoly GO - Pack de Dados", genero: "Casual", plataforma: "Móvil",
    descripcion: "El clásico Monopoly en versión móvil: lanza los dados, construye y compite con tus amigos.",
    precio: 4.99, popular: true,
    imagen: "img/monopoly-go.jpg" },

  { id: 20, nombre: "Marvel Snap - Pase de Temporada", genero: "Estrategia", plataforma: "Móvil",
    descripcion: "Juego de cartas rápido con héroes y villanos de Marvel. Partidas de solo 3 minutos.",
    precio: 9.99,
    imagen: "img/marvel-snap.jpg" },

  { id: 21, nombre: "Geometry Dash", genero: "Arcade", plataforma: "Móvil",
    descripcion: "Salta, vuela y esquiva obstáculos al ritmo de la música en niveles muy difíciles.",
    precio: 1.99,
    imagen: "img/geometry-dash.jpg" },

  { id: 22, nombre: "Royal Match - Pack de Monedas", genero: "Puzzle", plataforma: "Móvil",
    descripcion: "Combina fichas, supera niveles y ayuda al rey a reconstruir su castillo.",
    precio: 4.99,
    imagen: "img/royal-match.jpg" },

  { id: 23, nombre: "LALIGA Fantasy - Premium", genero: "Deportes", plataforma: "Móvil",
    descripcion: "Arma tu equipo con jugadores de LALIGA, compite con amigos y gana puntos cada jornada.",
    precio: 3.99,
    imagen: "img/laliga-fantasy.jpg" },

  { id: 24, nombre: "Bluey: Let's Play!", genero: "Casual", plataforma: "Móvil",
    descripcion: "Juegos divertidos con Bluey y su familia, ideales para los más pequeños de la casa.",
    precio: 3.99,
    imagen: "img/bluey.jpg" },

  { id: 25, nombre: "Xbox Game Pass - 1 mes", genero: "Suscripción", plataforma: "Xbox Series X",
    descripcion: "Acceso durante un mes a un catálogo de cientos de juegos para consola y PC.",
    precio: 19.99,
    imagen: "img/game-pass.jpg" }
];
