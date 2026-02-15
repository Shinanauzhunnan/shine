
document.addEventListener('DOMContentLoaded', () => {
    const visitBtn = document.querySelector('.visit-btn');


    visitBtn.addEventListener('click', () => {
        alert('Welcome to Shine Boutique! Redirecting to our latest collection...');
      
    });

  
    const products = document.querySelectorAll('.product-card');
    products.forEach(card => {
        card.addEventListener('mouseover', () => {
            card.style.transform = 'scale(1.02)';
            card.style.transition = '0.3s';
        });
        card.addEventListener('mouseout', () => {
            card.style.transform = 'scale(1)';
        });
    });
});