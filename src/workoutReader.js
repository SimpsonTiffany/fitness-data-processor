const fs = require('fs');
const csv = require('csv-parser');

async function readWorkoutData(filePath) {
    return new Promise((resolve, reject) => {
        const results = [];
        fs.createReadStream(filePath)
            .pipe(csv())
            .on('data', (data) => results.push(data))
            .on('end', () => resolve(results))
            .on('error', (err) => reject(err));
    });
}

async function countWorkouts(filePath) {
    const workouts = await readWorkoutData(filePath);
    return workouts.length;
}

async function calculateTotalMinutes(filePath) {
    const workouts = await readWorkoutData(filePath);
    let total = 0;

    for (const workout of workouts) {
        // Convert duration to a number safely
        const minutes = parseFloat(workout.duration);
        if (!isNaN(minutes)) {
            total += minutes;
        }
    }

    return total;
}

module.exports = { readWorkoutData, countWorkouts, calculateTotalMinutes };

