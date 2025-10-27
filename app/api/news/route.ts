import { NextRequest, NextResponse } from 'next/server';
import { NewsResponse } from '@/types/news';

const NEWS_API_KEY = process.env.NEWS_API_KEY;
const NEWS_API_BASE_URL = 'https://newsapi.org/v2';

// Major news sources
const NEWS_SOURCES = [
  'the-wall-street-journal',
  'the-new-york-times',
  'bloomberg',
  'reuters',
  'associated-press',
  'cnn',
  'bbc-news',
  'the-washington-post',
  'financial-times',
  'cnbc'
].join(',');

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const category = searchParams.get('category') || '';
    const query = searchParams.get('query') || '';
    const sources = searchParams.get('sources') || NEWS_SOURCES;

    if (!NEWS_API_KEY) {
      return NextResponse.json(
        { error: 'NEWS_API_KEY is not configured. Please add it to your .env file.' },
        { status: 500 }
      );
    }

    let url = `${NEWS_API_BASE_URL}/top-headlines?`;

    if (query) {
      url = `${NEWS_API_BASE_URL}/everything?q=${encodeURIComponent(query)}&`;
    }

    url += `sources=${sources}&pageSize=100&apiKey=${NEWS_API_KEY}`;

    if (category && !query) {
      url += `&category=${category}`;
    }

    const response = await fetch(url, {
      next: { revalidate: 300 } // Cache for 5 minutes
    });

    if (!response.ok) {
      const errorData = await response.json();
      return NextResponse.json(
        { error: errorData.message || 'Failed to fetch news' },
        { status: response.status }
      );
    }

    const data: NewsResponse = await response.json();

    // Filter out removed articles and add unique IDs
    const articles = data.articles
      .filter(article => article.title !== '[Removed]')
      .map((article, index) => ({
        ...article,
        id: `${article.source.name}-${index}-${Date.now()}`
      }));

    return NextResponse.json({
      ...data,
      articles
    });
  } catch (error) {
    console.error('Error fetching news:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
