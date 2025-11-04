const fs = require('fs').promises;

async function readHealthData(filePath) {
    try {
        const data = await fs.readFile(filePath, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        throw new Error(`Error reading health data: ${error.message}`);
    }
}

async function countHealthEntries(filePath) {
    const healthData = await readHealthData(filePath);
    return Array.isArray(healthData) ? healthData.length : 0;
}

module.exports = { readHealthData, countHealthEntries };


