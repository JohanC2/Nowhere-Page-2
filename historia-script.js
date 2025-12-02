// Base de datos de canciones por género musical (solo bandas británicas destacadas)
const songDatabase = {
    rockClasico: [
        "https://youtu.be/A_MjCqQoLLA?si=b31gQLqVkbI5afht", // The Beatles - Hey Jude
        "https://youtu.be/CGj85pVzRJs?si=tf63PT7wva_uzPN5", // The Beatles - Let It Be
        "https://youtu.be/nrIPxlFzDi0?si=zEsZiEAnRWWcBtfd", // The Rolling Stones - (I Can't Get No) Satisfaction
        "https://youtu.be/O4irXQhgMqg?si=ysATTi3zpaONxk9o", // The Rolling Stones - Paint It Black
        "https://youtu.be/QkF3oxziUI4?si=DKBxW2WqAbn5V5Ty", // Led Zeppelin - Stairway to Heaven
        "https://youtu.be/HQmmM_qwG4k?si=jcb1KBVujGxORa0n", // Led Zeppelin - Whole Lotta Love
        "https://youtu.be/fJ9rUzIMcZQ?si=1ZykYWjAY9yOxMvq", // Queen - Bohemian Rhapsody
        "https://youtu.be/rY0WxgSXdEE?si=01ZKroCygL86h38S"  // Queen - Another one bites the dust
    ],
    punk: [
        "https://youtu.be/q31WY0Aobro?si=AnIu9ifcptEAYMpD", // Sex Pistols - Anarchy in the UK
        "https://youtu.be/yqrAPOZxgzU?si=QJDkoTGRlFmbpfih", // Sex Pistols - God Save the Queen
        "https://youtu.be/EfK-WX2pa8c?si=rnbpOII6S42t7zYv", // The Clash - London Calling
        "https://youtu.be/xMaE6toi4mk?si=hBClBDje-b6FRzKJ", // The Clash - Should I Stay or Should I Go
        "https://youtu.be/TUxFQ5QBiYk?si=oSoWcWS2EfxwZT59", // The Damned - New Rose
        "https://youtu.be/-FFx68qSAuY?si=SCVIdeXjvXQv2dbK", // The Damned - Smash It Up
        "https://youtu.be/0Af7ayYIJ9w?si=JTfZG-0MhBjzW5JI", // Buzzcocks - Ever Fallen in Love
        "https://youtu.be/iMXR7w76VZU?si=FzY-Nc8kwg_6EvEb"  // Buzzcocks - What Do I Get?
    ],
    britpop: [
        "https://youtu.be/6hzrDeceEKc?si=_NEvmzgGB8Sxg_RH", // Oasis - Wonderwall
        "https://youtu.be/cmpRLQZkTb8?si=fOqN8oYoPATTxmqj", // Oasis - Don't Look Back in Anger
        "https://youtu.be/SSbBvKaM6sk?si=YvgR4QNwuVejmEQp", // Blur - Song 2
        "https://youtu.be/YSuHrTfcikU?si=xqSmZb6_PZgpMhaO", // Blur - Parklife
        "https://youtu.be/yuTMWgOduFM?si=XdBCPZi6yk1tZ-wy", // Pulp - Common People
        "https://youtu.be/qJS3xnD7Mus?si=IG9EaJ2YiP8nfkN-", // Pulp - Disco 2000
        "https://youtu.be/i7mEB2wnDLQ?si=kDs5q5KkUl4rnsOJ", // Suede - Animal Nitrate
        "https://youtu.be/xqovGKdgAXY?si=CFpNEiAhWlxcMzFn"  // Suede - Beautiful Ones
    ],
    indie: [
        "https://youtu.be/gGdGFtwCNBE?si=oltFCaNvC7rjHKaj", // The Killers -  Mr. Brightside
        "https://youtu.be/RIZdjT1472Y?si=1xv7Qa4SqVgOdNhE", // The Killers - Human
        "https://youtu.be/Ijk4j-r7qPA?si=8Smya_ZaJNH4XnXZ", // Franz Ferdinand - Take Me Out
        "https://youtu.be/haW_ruZ_Be8?si=FlTZfo_uklxy-ntH", // Franz Ferdinand - This Fire
        "https://youtu.be/CqM11bt9QvI?si=BJvPTNTD-jAhEWDS", // The Libertines - Can't Stand Me Now
        "https://youtu.be/HAusT_Yl1gE?si=ZzJo0x9xDZE5oOfT", // The Libertines - Time for Heroes
        "https://youtu.be/3r-qDvD3F3c?si=is1S2Ryd4b8zkhuT", // The Smiths - There Is a Light That Never Goes Out
        "https://youtu.be/TjPhzgxe3L0?si=_O4aBSHRpl3DhsTQ"  // The Smiths - Heaven Knows I'm Miserable Now
    ]
};

// Función para seleccionar canciones aleatorias
function getRandomSongs(genre, count = 3) {
    const songs = songDatabase[genre];
    if (!songs || songs.length === 0) {
        console.error(`No songs found for genre: ${genre}`);
        return [];
    }
    
    const selectedSongs = [];
    const availableSongs = [...songs]; // Copia para no modificar el original
    
    // Seleccionar canciones aleatorias sin repetición
    for (let i = 0; i < Math.min(count, availableSongs.length); i++) {
        const randomIndex = Math.floor(Math.random() * availableSongs.length);
        selectedSongs.push(availableSongs[randomIndex]);
        availableSongs.splice(randomIndex, 1); // Remover para evitar repetición
    }
    
    return selectedSongs;
}

// Función para abrir canciones en nuevas pestañas
function discoverSongs(genre) {
    const songs = getRandomSongs(genre, 3); // Obtener 3 canciones aleatorias
    
    if (songs.length === 0) {
        alert('No hay canciones disponibles para este género.');
        return;
    }
    
    // Abrir cada canción en una nueva pestaña
    songs.forEach((songUrl, index) => {
        setTimeout(() => {
            window.open(songUrl, '_blank');
        }, index * 200); // Pequeño retraso entre cada apertura para evitar bloqueadores
    });
}

// Función para obtener canciones aleatorias de cualquier género
function discoverRandomSongs() {
    const genres = ['rockClasico', 'punk', 'britpop', 'indie'];
    const randomGenre = genres[Math.floor(Math.random() * genres.length)];
    discoverSongs(randomGenre);
}

// Función para inicializar los botones cuando el DOM esté cargado
document.addEventListener('DOMContentLoaded', function() {
    // Funcionalidad para menú móvil
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const mobileNav = document.querySelector('.mobile-nav');
    
    if (mobileMenuToggle && mobileNav) {
        mobileMenuToggle.addEventListener('click', function() {
            mobileNav.classList.toggle('show');
        });
    }
    
    // Botones de descubrir en Artistas.html
    const artistDiscoverButtons = document.querySelectorAll('.artist-discover-button');
    artistDiscoverButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const genre = this.getAttribute('data-genre');
            if (genre) {
                discoverSongs(genre);
            }
        });
    });
    
    // Botones de descubrir en Historia.html
    const discoverButtons = document.querySelectorAll('.discover-button');
    discoverButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const genre = this.getAttribute('data-genre');
            if (genre) {
                discoverSongs(genre);
            }
        });
    });
    
    // Botón principal de descubrir en Artistas.html
    const mainDiscoverButton = document.querySelector('#main-discover-button');
    if (mainDiscoverButton) {
        mainDiscoverButton.addEventListener('click', function(e) {
            e.preventDefault();
            discoverRandomSongs();
        });
    }
    
    // Botón de descubrir en el header (Index.html y Artistas.html)
    const headerDiscoverButton = document.querySelector('#header-discover-button');
    if (headerDiscoverButton) {
        headerDiscoverButton.addEventListener('click', function(e) {
            e.preventDefault();
            discoverRandomSongs();
        });
    }
    
    // Botón de descubrir en el menú móvil
    const mobileDiscoverButton = document.querySelector('#mobile-discover-button');
    if (mobileDiscoverButton) {
        mobileDiscoverButton.addEventListener('click', function(e) {
            e.preventDefault();
            discoverRandomSongs();
        });
    }
});

// Función para agregar nuevas canciones a la base de datos (para uso futuro)
function addSongsToGenre(genre, songs) {
    if (!songDatabase[genre]) {
        songDatabase[genre] = [];
    }
    songDatabase[genre].push(...songs);
}

// Función para obtener todas las canciones de un género
function getSongsByGenre(genre) {
    return songDatabase[genre] || [];
}