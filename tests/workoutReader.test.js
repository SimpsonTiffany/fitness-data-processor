const path = require('path');
const { readWorkoutData, countWorkouts, calculateTotalMinutes } = require('../src/workoutReader');

const filePath = path.join(__dirname, '../data/workouts.csv');

test('reads workout data correctly', async () => {
    const data = await readWorkoutData(filePath);
    expect(Array.isArray(data)).toBe(true);
    expect(data.length).toBeGreaterThan(0);
});

test('counts workouts and calculates total minutes correctly', async () => {
    const count = await countWorkouts(filePath);
    const total = await calculateTotalMinutes(filePath);
    expect(count).toBeGreaterThan(0);
    expect(total).toBeGreaterThan(0);
});

