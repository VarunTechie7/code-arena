import { supabase } from '@/lib/supabase';

export async function POST(request) {
  try {
    const data = await request.json();
    
    // Ensure basic data is captured
    const answerData = {
      'Team Name': data.teamName,
      'Member 1 Name': data.memberName,
      'Member 2 Name': data.member2Name,
      'Language': data.language,
      'Timestamp': data.timestamp
    };

    // Dynamically append answered questions based on the keys submitted
    if (data.answers && typeof data.answers === 'object') {
        Object.keys(data.answers).forEach(qNum => {
            answerData[`Answer ${qNum}`] = data.answers[qNum];
        });
    }

    const { error: supabaseError } = await supabase
      .from('submissions')
      .insert([
        {
          team_name: answerData['Team Name'],
          member1_name: answerData['Member 1 Name'],
          member2_name: answerData['Member 2 Name'],
          language: answerData['Language'],
          submission_time: answerData['Timestamp'],
          answers: data.answers // Store the whole JSON object
        }
      ]);

    if (supabaseError) {
        console.error('Supabase error:', supabaseError);
        throw new Error('Database error');
    }

    return Response.json({ success: true });
  } catch (error) {
    console.error('Error submitting answers:', error);
    return Response.json({ success: false, error: 'Failed to submit answers' }, { status: 500 });
  }
}
