import fs from 'fs';
import path from 'path';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const language = searchParams.get('language');

  try {
    if (!language) {
      return Response.json({ success: true, questions: [] });
    }

    const langDir = path.join(process.cwd(), 'data', 'questions', language);
    
    // Check if the directory exists for this language
    if (!fs.existsSync(langDir)) {
      return Response.json({ success: true, questions: [] });
    }

    // Read files in the directory
    const files = fs.readdirSync(langDir);
    
    const formattedQuestions = files
      .filter(file => file.endsWith('.txt') || file.endsWith('.py') || file.endsWith('.java') || file.endsWith('.c'))
      .map(file => {
        const filePath = path.join(langDir, file);
        const code = fs.readFileSync(filePath, 'utf-8');
        // Use filename (without extension) as the ID/Question No
        const idStr = file.split('.')[0];
        const id = parseInt(idStr) || idStr; 
        
        return {
          'Question No': id,
          'Language': language,
          'Question': code
        };
      })
      .sort((a, b) => {
         // Try to sort numerically if IDs are numbers
         if (typeof a['Question No'] === 'number' && typeof b['Question No'] === 'number') {
            return a['Question No'] - b['Question No'];
         }
         return 0;
      });

    return Response.json({ success: true, questions: formattedQuestions });

  } catch (error) {
    console.error('Error fetching questions:', error);
    return Response.json({ success: false, error: 'Failed to fetch questions' }, { status: 500 });
  }
}
