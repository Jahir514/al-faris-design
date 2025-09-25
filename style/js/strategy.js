document.addEventListener('DOMContentLoaded', function() {
    const cards = document.querySelectorAll('.card-acordion');
    
    cards.forEach(card => {
        const header = card.querySelector('.card-header-acordion');
        
        header.addEventListener('click', function() {
            // Close all cards first
            cards.forEach(otherCard => {
                if (otherCard !== card) {
                    otherCard.classList.remove('active');
                }
            });
            
            // Toggle the clicked card
            card.classList.toggle('active');
        });
    });
});