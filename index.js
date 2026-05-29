// Получаем элементы полей и кнопку
const anyTextInput = document.getElementById('anyText');
const onlyNumbersInput = document.getElementById('onlyNumbers');
const phoneInput = document.getElementById('phone');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const submitBtn = document.getElementById('submitBtn');
const showPasswordCheckbox = document.getElementById('showPassword');

// Устанавливает классы валидации только если поле не пустое
function setFieldValidity(field, isValid, isEmpty) {
    if (isEmpty) {
        field.classList.remove('valid', 'invalid');
    } else if (isValid) {
        field.classList.add('valid');
        field.classList.remove('invalid');
    } else {
        field.classList.add('invalid');
        field.classList.remove('valid');
    }
}

// --- Новая валидация: любой непустой текст ---
function validateAnyText(value) {
    return value.trim() !== ''; // достаточно, что не пусто
}

// Только числа
function validateOnlyNumbers(value) {
    if (value.trim() === '') return false;
    const num = Number(value);
    return !isNaN(num) && isFinite(num);
}

// Маска для телефона
function formatPhone(value) {
    let cleaned = value.replace(/[^\d+]/g, '');
    if (!cleaned.startsWith('+')) {
        cleaned = '+' + cleaned.replace(/\D/g, '');
    } else {
        cleaned = '+' + cleaned.slice(1).replace(/\D/g, '');
    }
    if (cleaned.length > 16) cleaned = cleaned.slice(0, 16);
    return cleaned;
}

function validatePhone(value) {
    if (value.trim() === '') return false;
    const regex = /^\+\d{9,15}$/;
    return regex.test(value);
}

// Email
function validateEmail(value) {
    if (value.trim() === '') return false;
    const regex = /^[^\s@]+@([^\s@]+\.)+[^\s@]+$/;
    return regex.test(value);
}

// Пароль
function validatePassword(value) {
    if (value.trim() === '') return false;
    const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!\"№;%:?*()_\-+=@#$%^&{}[\]~`|\\/]).+$/;
    return regex.test(value);
}

// Общая проверка
function validateAll() {
    const anyTextValue = anyTextInput.value;
    const onlyNumbersValue = onlyNumbersInput.value;
    const phoneValue = phoneInput.value;
    const emailValue = emailInput.value;
    const passwordValue = passwordInput.value;

    const isAnyTextValid = validateAnyText(anyTextValue);
    const isOnlyNumbersValid = validateOnlyNumbers(onlyNumbersValue);
    const isPhoneValid = validatePhone(phoneValue);
    const isEmailValid = validateEmail(emailValue);
    const isPasswordValid = validatePassword(passwordValue);

    const isAnyTextEmpty = anyTextValue.trim() === '';
    const isOnlyNumbersEmpty = onlyNumbersValue.trim() === '';
    const isPhoneEmpty = phoneValue.trim() === '';
    const isEmailEmpty = emailValue.trim() === '';
    const isPasswordEmpty = passwordValue.trim() === '';

    setFieldValidity(anyTextInput, isAnyTextValid, isAnyTextEmpty);
    setFieldValidity(onlyNumbersInput, isOnlyNumbersValid, isOnlyNumbersEmpty);
    setFieldValidity(phoneInput, isPhoneValid, isPhoneEmpty);
    setFieldValidity(emailInput, isEmailValid, isEmailEmpty);
    setFieldValidity(passwordInput, isPasswordValid, isPasswordEmpty);

    const allValid = !isAnyTextEmpty && !isOnlyNumbersEmpty && !isPhoneEmpty && !isEmailEmpty && !isPasswordEmpty &&
                     isAnyTextValid && isOnlyNumbersValid && isPhoneValid && isEmailValid && isPasswordValid;
    submitBtn.disabled = !allValid;
}

// Обработчики
anyTextInput.addEventListener('input', validateAll);
onlyNumbersInput.addEventListener('input', validateAll);
phoneInput.addEventListener('input', function(e) {
    let formatted = formatPhone(e.target.value);
    if (formatted !== e.target.value) e.target.value = formatted;
    validateAll();
});
emailInput.addEventListener('input', validateAll);
passwordInput.addEventListener('input', validateAll);

// Показать пароль
showPasswordCheckbox.addEventListener('change', function(e) {
    passwordInput.type = e.target.checked ? 'text' : 'password';
});

// Старт
validateAll();

// Обработка отправки формы
const form = document.querySelector('.practice form');
const submitButton = document.getElementById('submitBtn');

function handleSubmit(event) {
    // Если кнопка активна (валидация пройдена)
    if (!submitButton.disabled) {
        event.preventDefault(); // предотвращаем реальную отправку (нет сервера)
        window.location.href = 'thank.html'; // редирект
    }
}

// Добавляем обработчик на форму (на случай, если пользователь нажмёт Enter)
if (form) {
    form.addEventListener('submit', handleSubmit);
}
// Также на саму кнопку (на случай прямого клика)
submitButton.addEventListener('click', handleSubmit);