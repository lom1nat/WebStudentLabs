'use strict';

/**
 * Лабораторная работа «Основы JavaScript: функции».
 * Проверка решения: команда  npm test
 */

/** Задание 1. Проверка на целое число. */
function isInteger(n) {
    return Number.isInteger(n);
}

/** Задание 2. Массив чётных чисел от 2 до 20 включительно. */
function even() {
    const result = [];
    for (let i = 2; i <= 20; i += 2) {
        result.push(i);
    }
    return result;
}

/** Задание 3. Сумма чисел от 1 до n с помощью цикла. */
function sumTo(n) {
    let sum = 0;
    for (let i = 1; i <= n; i++) {
        sum += i;
    }
    return sum;
}

/** Задание 4. Сумма чисел от 1 до n с помощью рекурсии. */
function recSumTo(n) {
    if (n <= 0) {
        return 0;
    }
    return n + recSumTo(n - 1);
}

/** Задание 5. Факториал числа n (0! = 1). */
function factorial(n) {
    let result = 1;
    for (let i = 2; i <= n; i++) {
        result *= i;
    }
    return result;
}

/** Задание 6. Является ли число степенью двойки. */
function isBinary(n) {
    if (!Number.isInteger(n) || n < 1) {
        return false;
    }
    while (n % 2 === 0) {
        n /= 2;
    }
    return n === 1;
}

/** Задание 7. n-е число Фибоначчи. */
function fibonacci(n) {
    let prev = 0;
    let curr = 1;
    for (let i = 0; i < n; i++) {
        [prev, curr] = [curr, prev + curr];
    }
    return prev;
}

/** Задание 8. Функция с накоплением результата. */
function getOperationFn(initialValue, operatorFn) {
    let current = initialValue;

    return function (newValue) {
        if (typeof operatorFn !== 'function') {
            return initialValue;
        }
        current = operatorFn(current, newValue);
        return current;
    };
}

/** Задание 9. Генератор арифметической прогрессии. */
function sequence(start = 0, step = 1) {
    let index = 0;

    return function () {
        return start + step * index++;
    };
}

/** Задание 10. Глубокое сравнение двух значений. */
function deepEqual(firstObject, secondObject) {
    if (firstObject === secondObject) {
        return true;
    }

    // NaN равен NaN
    if (typeof firstObject === 'number' && typeof secondObject === 'number') {
        return Number.isNaN(firstObject) && Number.isNaN(secondObject);
    }

    // Остальные примитивы, функции и null, не равные по ===, не равны
    if (
        typeof firstObject !== 'object' ||
        typeof secondObject !== 'object' ||
        firstObject === null ||
        secondObject === null
    ) {
        return false;
    }

    if (Array.isArray(firstObject) !== Array.isArray(secondObject)) {
        return false;
    }

    const keysA = Object.keys(firstObject);
    const keysB = Object.keys(secondObject);

    if (keysA.length !== keysB.length) {
        return false;
    }

    return keysA.every(
        (key) =>
            Object.prototype.hasOwnProperty.call(secondObject, key) &&
            deepEqual(firstObject[key], secondObject[key])
    );
}

module.exports = {
    isInteger,
    even,
    sumTo,
    recSumTo,
    factorial,
    isBinary,
    fibonacci,
    getOperationFn,
    sequence,
    deepEqual,
};
