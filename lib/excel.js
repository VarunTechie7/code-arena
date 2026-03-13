import path from 'path';
import fs from 'fs';

const dataDir = path.join(process.cwd(), 'data');
const answersPath = path.join(dataDir, 'Answers.csv');

function handleExcelError(err) {
  if ((err.message && err.message.includes('Cannot access file')) || err.code === 'EBUSY' || err.code === 'EPERM') {
    throw new Error('EXCEL_LOCKED');
  }
  throw err;
}

// Helper to escape CSV values
function escapeCSV(val) {
  if (val === null || val === undefined) return '';
  let str = String(val);
  // If value contains comma, newline, or quotes, wrap in quotes and escape internal quotes
  if (str.includes(',') || str.includes('\n') || str.includes('\r') || str.includes('"')) {
    str = '"' + str.replace(/"/g, '""') + '"';
  }
  return str;
}

export async function saveAnswer(answerData) {
  try {
    const fileExists = fs.existsSync(answersPath);
    
    // Define the static headers
    const staticHeaders = ['Team Name', 'Member 1 Name', 'Member 2 Name', 'Language', 'Timestamp'];
    
    // Find all answer keys (Answer 1, Answer 2, etc.)
    const answerKeys = Object.keys(answerData)
      .filter(key => key.startsWith('Answer '))
      .sort((a, b) => {
        const numA = parseInt(a.replace('Answer ', ''));
        const numB = parseInt(b.replace('Answer ', ''));
        return numA - numB;
      });
      
    const allHeaders = [...staticHeaders, ...answerKeys];

    // If file doesn't exist, we write headers first. 
    // NOTE: In a more complex scenario where different submissions have different numbers of questions, 
    // CSV appending is tricky because headers might change. 
    // However, for this contest, we can assume the first submission defines the header structure, 
    // or just use a sufficiently large set of headers.
    
    if (!fileExists) {
      const headerRow = allHeaders.map(escapeCSV).join(',') + '\n';
      fs.writeFileSync(answersPath, headerRow, 'utf8');
    }

    // Map data to the header order
    const row = allHeaders.map(header => escapeCSV(answerData[header])).join(',') + '\n';
    
    // Append the row
    fs.appendFileSync(answersPath, row, 'utf8');

  } catch (err) {
    handleExcelError(err);
  }
}
