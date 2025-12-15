// Плавная прокрутка к якорям
document.querySelectorAll('nav a, .back-to-top').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
                
        if(this.getAttribute('href') === '#') {
            // Прокрутка наверх
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        } else {
            // Прокрутка к секции
            const targetId = this.getAttribute('href');
            document.querySelector(targetId).scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});