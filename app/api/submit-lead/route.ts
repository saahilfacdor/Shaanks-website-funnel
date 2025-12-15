import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const data = await req.json();

    const AIRTABLE_API_KEY = process.env.AIRTABLE_API_KEY;
    const AIRTABLE_BASE_ID = process.env.AIRTABLE_BASE_ID;

    // If no API credentials, log to console and return success (mock mode)
    if (!AIRTABLE_API_KEY || !AIRTABLE_BASE_ID) {
      console.log('[Airtable] No credentials configured - running in mock mode');
      console.log('[Airtable] Lead data:', {
        userUrl: data.userUrl,
        competitorUrl: data.competitorUrl,
        score: data.score,
        classification: data.classification,
        budget: data.budget,
        timestamp: new Date().toISOString(),
      });
      return NextResponse.json({ success: true, mock: true });
    }

    // If credentials exist, send to Airtable
    try {
      const response = await fetch(
        `https://api.airtable.com/v0/${AIRTABLE_BASE_ID}/Leads`,
        {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${AIRTABLE_API_KEY}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            fields: {
              'Website URL': data.userUrl,
              'Lead Score': data.score,
              Classification: data.classification,
              'Budget Tier': data.budget,
              'Quiz Data (JSON)': JSON.stringify(data.quizData),
              Status: 'New',
            },
          }),
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        console.error('[Airtable] API Error:', errorData);
        throw new Error('Airtable API error');
      }

      const result = await response.json();
      console.log('[Airtable] Lead submitted successfully:', result.id);

      return NextResponse.json({ success: true, id: result.id });
    } catch (error) {
      console.error('[Airtable] Error submitting to Airtable:', error);
      // Return success anyway - don't break the user flow
      return NextResponse.json({ success: true, mock: true, error: 'Airtable unavailable' });
    }
  } catch (error) {
    console.error('[API] Error in submit-lead:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}
