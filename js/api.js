document.addEventListener('DOMContentLoaded', function() {
    const cartsBody = document.getElementById('carts-body');
    const loadingText = document.getElementById('loading');
    const cartsTable = document.getElementById('carts-table');

    // Funksioni asinkron për marrjen e te dhenave (Fetch API)
    async function fetchCarts() {
        try {
            const response = await fetch('https://dummyjson.com/carts?limit=10');
            
            if (!response.ok) {
                throw new Error('Gabim gjatë marrjes së të dhënave!');
            }
            
            const data = await response.json();
            displayCarts(data.carts); // Dergo te dhenat për shfaqje
        } catch (error) {
            loadingText.innerText = 'Ndodhi një gabim: ' + error.message;
            loadingText.style.color = '#e35353';
        }
    }

    // Funksioni per me i shtu te dhenat në tabelën HTML (DOM Manipulation)
    function displayCarts(carts) {
        loadingText.style.display = 'none'; // Hiq tekstin "Loading..."
        cartsTable.style.display = 'table'; // Shfaq tabelen

        cartsBody.innerHTML = ''; // Pastro tabelen për siguri

        carts.forEach(cart => {
            const row = document.createElement('tr');
            
            row.innerHTML = `
                <td><strong>#${cart.id}</strong></td>
                <td>Përdoruesi ${cart.userId}</td>
                <td>${cart.totalProducts} produkte</td>
                <td>$${cart.total.toFixed(2)}</td>
                <td>$${cart.discountedTotal.toFixed(2)}</td>
            `;
            
            cartsBody.appendChild(row);
        });
    }

    // Thirr funksionin per te marre te dhenat
    fetchCarts();
});