
document.addEventListener('DOMContentLoaded', () => {
    const artCards = document.querySelectorAll('.art-card');

    artCards.forEach(card => {
       
        card.addEventListener('click', () => {
            const caption = card.querySelector('.caption').textContent;
            alert(`You clicked on the art piece: "${caption}"`);
            
           
        });
    });
});