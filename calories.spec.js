const {calculateCalories} = require('./calories.js');

describe('Расчет калорий', () => {
    test('Добавить тренировку (бег 30 минут)', () => {
        const time = 30;
        const vid = 'run';
        const result = calculateCalories(time, vid);
        expect(result).toEqual(300);
    });
    test('Добавить тренировку (плавание 30 минут)', () => {
        const time = 20;
        const vid = 'swim';
        const result = calculateCalories(time, vid);
        expect(result).toEqual(400);
    });
    test('Добавить тренировку (прыжки 10 минут)', () => {
        const time = 10;
        const vid = 'jump';
        const result = calculateCalories(time, vid);
        expect(result).toEqual(150);
    });
    test('Ошибка - числа должны быть положитльные', () => {
        expect(() => calculateCalories().toThrow());
    })
});