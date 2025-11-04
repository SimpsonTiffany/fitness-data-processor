const path = require('path');
const { readHealthData, countHealthEntries } = require('../src/healthReader');

const filePath = path.join(__dirname, '../data/health-metrics.json');

test('reads health data correctly', async () => {
    const data = await readHealthData(filePath);
    expect(Array.isArray(data)).toBe(true);
    expect(data.length).toBeGreaterThan(0);
});

test('counts health entries correctly', async () => {
    const count = await countHealthEntries(filePath);
    expect(count).toBeGreaterThan(0);
});


