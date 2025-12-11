// Функция для копирования всех ссылок
document.getElementById('copyAllBtn').addEventListener('click', function(e) {
    e.preventDefault();
    
    // Собираем все ссылки с страницы
    const links = document.querySelectorAll('.link-card[href]');
    let allLinksText = 'Ссылки от DropsRus:\n\n';
    
    links.forEach((link, index) => {
        const title = link.querySelector('h3').textContent;
        const url = link.getAttribute('href');
        allLinksText += `${index + 1}. ${title}: ${url}\n`;
    });
    
    // Копируем в буфер обмена
    navigator.clipboard.writeText(allLinksText).then(() => {
        const status = document.getElementById('copyStatus');
        status.textContent = '✓ Все ссылки скопированы!';
        status.style.opacity = '1';
        
        setTimeout(() => {
            status.style.opacity = '0';
        }, 3000);
    }).catch(err => {
        console.error('Ошибка копирования: ', err);
        alert('Не удалось скопировать ссылки. Попробуйте вручную.');
    });
});

// Анимация при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    // Плавное появление элементов
    const cards = document.querySelectorAll('.link-card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, 100 + index * 100);
    });
    
    // Подсветка текущей даты в футере
    const yearSpan = document.querySelector('footer p:first-child');
    const currentYear = new Date().getFullYear();
    yearSpan.innerHTML = `© ${currentYear} DropsRus. Все ссылки актуальны.`;
});
