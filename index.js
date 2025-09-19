(function () {
    const countEl = document.getElementById('cart-count');
    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    let count = 0;

    function updateCount() {
        countEl.textContent = String(count);
    }

    function addToCart(name) {
        count += 1;
        updateCount();
        // Feedback simples; em um app real, você integraria com um carrinho de compras
        console.log(`Adicionado ao carrinho: ${name}`);
    }

    document.addEventListener('click', (e) => {
        const target = e.target;
        if (target && target.matches('.btn[data-product]')) {
            const name = target.getAttribute('data-product') || 'Produto';
            addToCart(name);
        }
    });
})();