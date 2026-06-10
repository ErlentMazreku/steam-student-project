// Selektimi i elementeve nga DOM
const gameForm = document.getElementById('game-form');
const titleInput = document.getElementById('title');
const genreInput = document.getElementById('genre');
const platformInput = document.getElementById('platform');
const yearInput = document.getElementById('year');
const gamesContainer = document.getElementById('games-container');
const searchInput = document.getElementById('search-input');

// Merr lojërat nga Local Storage (nëse ka, përndryshe kthe varg bosh)
let games = JSON.parse(localStorage.getItem('games')) || [];

// Funksioni për të shfaqur lojërat në ekran (DOM Manipulation)
function displayGames(gamesToDisplay) {
    gamesContainer.innerHTML = ''; // Pastro hapësirën
    
    if (gamesToDisplay.length === 0) {
        gamesContainer.innerHTML = '<p style="color: #a3b1bc;">Nuk u gjet asnjë lojë.</p>';
        return;
    }

    gamesToDisplay.forEach((game, index) => {
        const gameCard = document.createElement('div');
        gameCard.className = 'game-card';
        
        gameCard.innerHTML = `
            <div>
                <h3>${game.title}</h3>
                <p><strong>Zhanri:</strong> ${game.genre}</p>
                <p><strong>Viti:</strong> ${game.year}</p>
                <span class="tag">${game.platform}</span>
            </div>
            <button class="delete-btn" onclick="deleteGame(${index})">Fshij Lojën</button>
        `;
        gamesContainer.appendChild(gameCard);
    });
}

// Funksioni për validimin e formes dhe shtimin e lojes
gameForm.addEventListener('submit', function(e) {
    e.preventDefault(); // Parandalo reload-in e faqes
    
    let isValid = true;
    
    // Pastro gabimet e kaluara
    document.querySelectorAll('.error').forEach(err => err.innerText = '');

    // Validimi i titullit
    if (titleInput.value.trim() === '') {
        document.getElementById('title-error').innerText = 'Titulli është i detyrueshëm!';
        isValid = false;
    }
    
    // Validimi i zhanrit
    if (genreInput.value.trim() === '') {
        document.getElementById('genre-error').innerText = 'Zhanri është i detyrueshëm!';
        isValid = false;
    }
    
    // Validimi i platformes
    if (platformInput.value === '') {
        document.getElementById('platform-error').innerText = 'Zgjidhni një platformë!';
        isValid = false;
    }
    
    // Validimi i vitit
    const currentYear = new Date().getFullYear();
    if (yearInput.value === '' || yearInput.value < 1950 || yearInput.value > currentYear) {
        document.getElementById('year-error').innerText = `Viti duhet të jetë midis 1950 dhe ${currentYear}!`;
        isValid = false;
    }

    // Nese gjithçka eshte ne rregull (Valid)
    if (isValid) {
        const newGame = {
            title: titleInput.value.trim(),
            genre: genreInput.value.trim(),
            platform: platformInput.value,
            year: yearInput.value
        };

        games.push(newGame); // Shto lojen në varg
        localStorage.setItem('games', JSON.stringify(games)); // Ruaj në Local Storage
        
        displayGames(games); // Perditeso ekranin
        gameForm.reset(); // Pastro fushat e formes
    }
});

// Funksioni per me fshi lojen
window.deleteGame = function(index) {
    games.splice(index, 1); // Hiq lojen nga vargu sipas indeksit
    localStorage.setItem('games', JSON.stringify(games)); // Perditeso Local Storage
    displayGames(games); // Perditeso ekranin
};

// Event Listener për kerkimin live (Search / Filter)
searchInput.addEventListener('input', function(e) {
    const searchTerm = e.target.value.toLowerCase();
    
    const filteredGames = games.filter(game => {
        return game.title.toLowerCase().includes(searchTerm) || 
               game.genre.toLowerCase().includes(searchTerm) || 
               game.platform.toLowerCase().includes(searchTerm) ||
               game.year.toString().includes(searchTerm);
    });
    
    displayGames(filteredGames);
});

// Shfaq lojrat menjehere kur hapet faqja për here te pare
displayGames(games);