function calculate() {
    let calculator = document.querySelector(".calculator");
    let weightInput = document.querySelector(".weight");
    let heightInput = document.querySelector(".height");
    let bmiDiv = document.querySelector(".bmi");
    let categoryDiv = document.querySelector(".category");

    let weight = parseFloat(weightInput.value);
    let height = parseFloat(heightInput.value);

    if (isNaN(weight)) {
        bmiDiv.innerHTML = "Введите ваш вес!";
        categoryDiv.innerHTML = "";
        weightInput.focus();
        return;
    }

    if (isNaN(height)) {
        bmiDiv.innerHTML = "Введите ваш рост!"
        categoryDiv.innerHTML = "";
        heightInput.focus();
        return;
    }

    let bmi = weight / ((height / 100) ** 2);
    let category = "";

    if (bmi < 18.5) {
        category = "Недостаточный вес";
        calculator.style.backgroundColor = "#dd7979"
    } else if (bmi < 25) {
        category = "Нормальный вес";
        calculator.style.backgroundColor = "#6ecf66"
    } else if (bmi < 30) {
        category = "Избыточный вес";
        calculator.style.backgroundColor = "#da5050"
    } else {
        category = "Ожирение";
        calculator.style.backgroundColor = "#d31c1c"
    }

    bmiDiv.innerHTML = "Ваш ИМТ: " + bmi.toFixed(2);
    categoryDiv.innerHTML = category;
}
function getUserData() {
    let weightInput = document.querySelector(".weight");
    let heightInput = document.querySelector(".height");
    let bmiDiv = document.querySelector(".bmi");
    let categoryDiv = document.querySelector(".category");

    let weight = parseFloat(weightInput.value);
    let height = parseFloat(heightInput.value);

    if (isNaN(weight)) {
        bmiDiv.innerHTML = "Введите ваш вес!";
        categoryDiv.innerHTML = "";
        weightInput.focus();
        return null;
    }

    if (isNaN(height)) {
        bmiDiv.innerHTML = "Введите ваш рост!";
        categoryDiv.innerHTML = "";
        heightInput.focus();
        return null;
    }

    return { weight, height };
}

// Вычисляем ИМТ по формуле: вес / (рост в метрах)^2
function calculateBMI(weight, height) {
    return weight / ((height / 100) ** 2);
}

// Определяем категорию по значению ИМТ и цвет фона
function getCategory(bmi) {
    if (bmi < 18.5) {
        return { category: "Недостаточный вес", color: "#dd7979" };
    } else if (bmi < 25) {
        return { category: "Нормальный вес", color: "#6ecf66" };
    } else if (bmi < 30) {
        return { category: "Избыточный вес", color: "#da5050" };
    } else {
        return { category: "Ожирение", color: "#d31c1c" };
    }
}

// Основная функция: запускает расчёт и выводит результат
function calculate() {
    const calculator = document.querySelector(".calculator");
    const bmiDiv = document.querySelector(".bmi");
    const categoryDiv = document.querySelector(".category");

    const userData = getUserData();
    if (!userData) return;

    const bmi = calculateBMI(userData.weight, userData.height);
    const result = getCategory(bmi);

    calculator.style.backgroundColor = result.color;
    bmiDiv.innerHTML = "Ваш ИМТ: " + bmi.toFixed(2);
    categoryDiv.innerHTML = result.category;
}