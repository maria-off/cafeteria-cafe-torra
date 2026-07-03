function openModal(product, type = 'normal') {
    if (!modal) return;
    currentProduct = { ...product, qty: 1, type: type };
    if (modalImg) modalImg.src = product.img;
    if (modalName) modalName.textContent = product.name;
    if (modalPrice) modalPrice.textContent = type === 'subscription' 
        ? `R$ ${product.price.toFixed(2)}/mês` 
        : `R$ ${product.price.toFixed(2)}`;
    if (modalQty) modalQty.value = 1;
    
    // Muda o título do modal conforme o tipo
    const modalTitle = document.querySelector('#product-modal h3');
    if (modalTitle) modalTitle.textContent = type === 'subscription' ? 'Assinar plano' : 'Adicionar produto';
    
    modal.style.display = 'flex';
    if (modalOverlay) modalOverlay.classList.add('active');
}

// ... e no evento dos botões
document.querySelectorAll('.btn-add-cart').forEach(btn => {
    btn.addEventListener('click', function(e) {
        const card = this.closest('.product-card');
        if (!card) return;
        const id = card.dataset.id;
        const name = card.dataset.name;
        const price = parseFloat(card.dataset.price.replace(',', '.'));
        const img = card.dataset.img;
        const type = this.dataset.type || 'normal';
        openModal({ id, name, price, img }, type);
    });
});