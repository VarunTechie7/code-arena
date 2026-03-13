import { supabase } from '@/lib/supabase';

export async function GET(request) {
  try {
    const { data, error } = await supabase
      .from('submissions')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;

    return Response.json({ success: true, submissions: data });
  } catch (error) {
    console.error('Error fetching submissions:', error);
    return Response.json({ success: false, error: 'Failed to fetch submissions' }, { status: 500 });
  }
}
