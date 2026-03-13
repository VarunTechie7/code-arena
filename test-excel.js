import { saveQuestions, getQuestions } from './lib/excel.js';

let q = getQuestions();
console.log('Current amount:', q.length);
q.push({ 'Question No': 99, 'Language': 'Python', 'Question': 'print("atomic test")' });
saveQuestions(q);
console.log('Saved successfully!');
