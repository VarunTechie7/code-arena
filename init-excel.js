const XLSX = require('xlsx');
const fs = require('fs');
const path = require('path');

// Ensure data directory exists
const dataDir = path.join(process.cwd(), 'data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const questionsPath = path.join(dataDir, 'Questions.xlsx');
const answersPath = path.join(dataDir, 'Answers.xlsx');

// Initialize Questions
if (!fs.existsSync(questionsPath)) {
  const ws = XLSX.utils.json_to_sheet([
    { 'Question No': 1, 'Language': 'Python', 'Question': 'def add(a,b)\nprint(a+b)' },
    { 'Question No': 2, 'Language': 'Java', 'Question': 'public class Main {\n  public static void main(String[] args) {\n    System.out.println("Hello World"\n  }\n}' },
    { 'Question No': 3, 'Language': 'C', 'Question': '#include <stdio.h>\nint main() {\n    printf("Hello World")\n    return 0;\n}' },
  ]);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'Questions');
  XLSX.writeFile(wb, questionsPath);
  console.log('Created Questions.xlsx');
}

// Initialize Answers
if (!fs.existsSync(answersPath)) {
  const ws = XLSX.utils.json_to_sheet([]);
  XLSX.utils.sheet_add_aoa(ws, [['Team Name', 'Member Name', 'Language', 'Answer 1', 'Answer 2', 'Answer 3', 'Answer 4', 'Answer 5', 'Timestamp']], { origin: 'A1' });
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'Answers');
  XLSX.writeFile(wb, answersPath);
  console.log('Created Answers.xlsx');
}
