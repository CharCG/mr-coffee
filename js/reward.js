document.addEventListener('DOMContentLoaded', function() {
    const claimButtons = document.querySelectorAll('.claim-btn');
    const popup = document.getElementById('popup-claim');
    const closePopupButton = document.getElementById('closePopup');
    
    claimButtons.forEach(button => {
        button.addEventListener('click', function() {
            popup.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    });
    
    closePopupButton.addEventListener('click', function() {
        popup.classList.remove('active');
        document.body.style.overflow = 'auto';
    });
    
    popup.addEventListener('click', function(event) {
        if (event.target === popup) {
            popup.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });
    
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape' && popup.classList.contains('active')) {
            popup.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });
});