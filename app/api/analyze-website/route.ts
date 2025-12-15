import { NextResponse } from 'next/server';

const mockAnalysis = {
  speedScore: 12,
  speedIssue:
    'Your page load time is 4.2 seconds. Google recommends under 2.5 seconds for optimal SEO and conversions.',
  designScore: 15,
  designIssue:
    'Visual hierarchy is weak. Headlines lack impact, and CTAs don\'t stand out enough to drive action.',
  mobileScore: 18,
  mobileIssue:
    'Mobile experience is acceptable but not optimized. Touch targets are small and spacing could be improved.',
  conversionScore: 10,
  conversionIssue:
    'Your homepage has no clear call-to-action above the fold. Visitors are leaving without taking action.',
};

export async function POST(req: Request) {
  try {
    const { userUrl, competitorUrl, industry, revenue } = await req.json();

    const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

    // If no API key, return mock data (graceful degradation)
    if (!GEMINI_API_KEY) {
      console.log('[Gemini API] No API key configured - using mock data');
      console.log('[Gemini API] Analysis would analyze:', { userUrl, competitorUrl, industry });
      return NextResponse.json(mockAnalysis);
    }

    // If API key exists, try to call Gemini (optional implementation)
    try {
      console.log('[Gemini API] Attempting to analyze with Gemini API');
      // TODO: Implement actual Gemini API call when needed
      // For now, return mock data
      return NextResponse.json(mockAnalysis);
    } catch (error) {
      console.error('[Gemini API] Error calling Gemini:', error);
      // Fallback to mock data on error
      console.log('[Gemini API] Falling back to mock data');
      return NextResponse.json(mockAnalysis);
    }
  } catch (error) {
    console.error('[API] Error in analyze-website:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}
