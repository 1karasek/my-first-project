// Переменные для хранения состояния
let clickCount = 0;

// Функция для показа модального окна
function showNameModal() {
    // Создаем модальное окно для ввода имени
    const modalHTML = `
        <div id="nameModal" class="modal-overlay" style="display: flex;">
            <div class="modal-content">
                <h3>Как вас зовут?</h3>
                <input type="text" id="userNameInput" class="modal-input" placeholder="Введите ваше имя">
                <button id="submitName" class="modal-button">Продолжить</button>
            </div>
        </div>
    `;

    document.body.insertAdjacentHTML('beforeend', modalHTML);

    // Фокусируемся на поле ввода
    const nameInput = document.getElementById('userNameInput');
    nameInput.focus();

    // Обработчик для кнопки отправки
    document.getElementById('submitName').addEventListener('click', submitName);

    // Обработчик для клавиши Enter
    nameInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            submitName();
        }
    });
}

// Функция для обработки ввода имени
function submitName() {
    const userName = document.getElementById('userNameInput').value.trim();

    if (userName) {
        // Удаляем модальное окно ввода имени
        const nameModal = document.getElementById('nameModal');
        if (nameModal) {
            nameModal.remove();
        }

        // Показываем приветствие
        showGreeting(userName);
    } else {
        alert('Пожалуйста, введите ваше имя');
    }
}

// Функция для показа приветствия
function showGreeting(userName) {
    const greetingHTML = `
        <div id="greetingModal" class="modal-overlay" style="display: flex;">
            <div class="modal-content">
                <h3>Доброго времени суток, ${userName}!</h3>
                <p>Рады видеть вас на нашем сайте!</p>
                <button id="closeGreeting" class="modal-button">Закрыть</button>
            </div>
        </div>
    `;

    document.body.insertAdjacentHTML('beforeend', greetingHTML);

    // Обработчик для закрытия приветствия
    document.getElementById('closeGreeting').addEventListener('click', function() {
        const greetingModal = document.getElementById('greetingModal');
        if (greetingModal) {
            greetingModal.remove();
        }
    });
}

// Функция для инициализации интерактивной кнопки
function initInteractiveButton() {
    const interactiveBtn = document.getElementById('interactiveBtn');
    const clickCounter = document.getElementById('clickCounter');

    if (interactiveBtn && clickCounter) {
        interactiveBtn.addEventListener('click', function() {
            clickCount++;
            clickCounter.textContent = clickCount;

            // Анимация счетчика
            clickCounter.style.transform = 'scale(1.2)';
            setTimeout(() => {
                clickCounter.style.transform = 'scale(1)';
            }, 200);

            // Изменение цвета счетчика
            updateCounterColor(clickCount, clickCounter);
        });
    }
}

// Функция для обновления цвета счетчика
function updateCounterColor(count, counterElement) {
    counterElement.style.transition = 'all 0.3s ease';

    if (count >= 10) {
        counterElement.style.backgroundColor = '#e74c3c';
        counterElement.style.color = 'white';
        counterElement.style.borderColor = '#c0392b';
    } else if (count >= 5) {
        counterElement.style.backgroundColor = '#f39c12';
        counterElement.style.color = 'white';
        counterElement.style.borderColor = '#e67e22';
    } else {
        counterElement.style.backgroundColor = 'white';
        counterElement.style.color = '#2c3e50';
        counterElement.style.borderColor = '#3498db';
    }
}

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    // Показываем модальное окно с задержкой
    setTimeout(showNameModal, 1000);

    // Инициализируем интерактивную кнопку
    initInteractiveButton();

    console.log('Страница загружена, скрипт работает');
});

