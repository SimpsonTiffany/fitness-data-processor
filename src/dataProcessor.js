require("dotenv").config();
const { countHealthEntries } = require("./healthReader");
const { countWorkouts, calculateTotalMinutes } = require("./workoutReader");

async function processFiles() {
    try {
        const user = process.env.USER_NAME;
        const goal = Number(process.env.WEEKLY_GOAL);

        console.log(`Processing data for: ${user}`);
        console.log("📁 Reading workout data...");

        const workouts = await countWorkouts("./data/workouts.csv");
        const totalMinutes = await calculateTotalMinutes("./data/workouts.csv");

        console.log("📁 Reading health data...");
        const healthEntries = await countHealthEntries("./data/health-metrics.json");

        console.log("\n=== SUMMARY ===");
        console.log(`Workouts found: ${workouts}`);
        console.log(`Total workout minutes: ${totalMinutes}`);
        console.log(`Health entries found: ${healthEntries}`);
        console.log(`Weekly goal: ${goal} minutes`);

        if (totalMinutes >= goal) {
            console.log(`🎉 Congratulations ${user}! You have exceeded your weekly goal!`);
        } else {
            console.log(`💪 Keep going ${user}, you’re ${goal - totalMinutes} minutes away!`);
        }
    } catch (err) {
        console.error("Error processing files:", err.message);
    }
}

processFiles();
