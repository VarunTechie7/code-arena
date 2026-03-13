import { saveAnswer } from './lib/excel.js';
import fs from 'fs';

try {
    saveAnswer({
        'Team Name': 'Test Team',
        'Member 1 Name': 'Alice',
        'Member 2 Name': 'Bob',
        'Language': 'Python',
        'Answer 1': 'print(1)',
        'Timestamp': new Date().toISOString()
    });
    console.log("SUCCESS!");
} catch (e) {
    fs.writeFileSync('true-error.txt', e.stack);
}
