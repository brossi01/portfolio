# News Aggregator

A modern, real-time news aggregator that screens multiple premium news sources including Wall Street Journal, New York Times, Bloomberg, Reuters, and more to provide you with daily news updates.

## Features

- **Multi-Source Aggregation**: Fetch news from 10+ premium sources including:
  - Wall Street Journal
  - New York Times
  - Bloomberg
  - Reuters
  - Associated Press
  - CNN
  - BBC News
  - Washington Post
  - Financial Times
  - CNBC

- **Real-time Updates**: Automatically refreshes every 5 minutes to bring you the latest news
- **Source Filtering**: Toggle individual news sources on/off to customize your feed
- **Responsive Design**: Beautiful, modern UI that works on desktop, tablet, and mobile
- **Smart Time Display**: Shows relative time (e.g., "2h ago") for recent articles
- **Image Preview**: Article thumbnails for visual browsing
- **Direct Links**: Click any article to read the full story on the original source

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **News API**: NewsAPI.org
- **Deployment**: Ready for Vercel, Netlify, or any Node.js hosting

## Getting Started

### Prerequisites

- Node.js 18+ installed
- A free NewsAPI key from [newsapi.org](https://newsapi.org/)

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**

   Create a `.env` file in the root directory:
   ```bash
   cp .env.example .env
   ```

   Edit `.env` and add your NewsAPI key:
   ```
   NEWS_API_KEY=your_actual_api_key_here
   ```

   To get a free API key:
   - Visit [newsapi.org](https://newsapi.org/)
   - Click "Get API Key"
   - Sign up for a free account
   - Copy your API key to the `.env` file

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**

   Navigate to [http://localhost:3000](http://localhost:3000)

## Usage

### Filtering Sources

Use the source filter buttons at the top of the page to:
- Click individual sources to toggle them on/off
- Use "Select All" to enable all sources
- Use "Clear" to deselect all sources

### Refreshing News

The app automatically refreshes every 5 minutes, or you can click the "Refresh News" button at the bottom for immediate updates.

### Reading Articles

Click on any news card to open the full article on the original publisher's website.

## Project Structure

```
portfolio/
├── app/
│   ├── api/
│   │   └── news/
│   │       └── route.ts          # API endpoint for fetching news
│   ├── layout.tsx                # Root layout
│   ├── page.tsx                  # Home page
│   └── globals.css               # Global styles
├── components/
│   ├── NewsCard.tsx              # Individual news article card
│   ├── NewsGrid.tsx              # Main news grid with state management
│   └── SourceFilter.tsx          # Source selection component
├── types/
│   └── news.ts                   # TypeScript interfaces
├── .env.example                  # Environment variables template
├── next.config.js                # Next.js configuration
├── tailwind.config.ts            # Tailwind CSS configuration
└── package.json                  # Dependencies
```

## API Limits

The free NewsAPI tier includes:
- 100 requests per day
- Articles from the past month
- Top headlines and keyword search

For production use with higher limits, consider upgrading to a paid plan.

## Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Import your repository on [Vercel](https://vercel.com)
3. Add your `NEWS_API_KEY` in the Environment Variables section
4. Deploy

### Deploy to Netlify

1. Push your code to GitHub
2. Import your repository on [Netlify](https://netlify.com)
3. Set build command: `npm run build`
4. Set publish directory: `.next`
5. Add `NEWS_API_KEY` in Environment Variables
6. Deploy

## Customization

### Adding More News Sources

Edit `app/api/news/route.ts` and `components/SourceFilter.tsx` to add more sources from the [NewsAPI sources list](https://newsapi.org/sources).

### Changing Update Frequency

In `components/NewsGrid.tsx`, modify the interval:
```typescript
const interval = setInterval(fetchNews, 5 * 60 * 1000); // 5 minutes
```

### Styling

Modify `tailwind.config.ts` for theme customization or edit component styles directly.

## Troubleshooting

### "NEWS_API_KEY is not configured" error

Make sure you've created a `.env` file with your API key and restarted the development server.

### No articles appearing

- Check that you've selected at least one news source
- Verify your API key is valid
- Check the browser console for errors
- Ensure you haven't exceeded your daily API limit

### Images not loading

Some news sources may have strict CORS policies. The app gracefully handles missing images.

## License

MIT

## Support

For issues or questions, please open an issue on GitHub.
