import { useState } from 'react';

export default function App() {
  const [clips, setClips] = useState([
    'Hook moment detected at 0:05',
    'Best reaction at 0:32',
    'Strong ending at 0:58',
  ]);
  const [youtubeUrl, setYoutubeUrl] = useState('');
  const [videoTitle, setVideoTitle] = useState(
    'This Moment Changed Everything 😱'
  );
  const [hashtags, setHashtags] = useState('#viral #shorts #fyp #trending');
  const [loading, setLoading] = useState(false);

  // PASTE YOUR YOUTUBE API KEY INSIDE THE QUOTES BELOW
  const YOUTUBE_API_KEY = 'AIzaSyC4OqBSBYOC2ZZlShS10_fVpZfKkghtpJ8';

  const fetchVideoTitle = async (videoId) => {
    try {
      console.log('1. Fetching title for video ID:', videoId);
      console.log(
        '2. Using API key starting with:',
        YOUTUBE_API_KEY.slice(0, 10) + '...'
      );

      const response = await fetch(
        `https://www.googleapis.com/youtube/v3/videos?part=snippet&id=${videoId}&key=${YOUTUBE_API_KEY}`
      );

      console.log('3. Response status:', response.status);

      const data = await response.json();
      console.log('4. API Response:', data);

      if (data.items && data.items[0]) {
        console.log('5. Found title:', data.items[0].snippet.title);
        return data.items[0].snippet.title;
      } else {
        console.log('5. No items found in response');
        return null;
      }
    } catch (error) {
      console.error('6. Error:', error);
      return null;
    }
  };

  const generateHashtags = (title) => {
    const words = title.split(' ').slice(0, 3);
    const titleHashtags = words
      .map((word) => `#${word.replace(/[^a-zA-Z0-9]/g, '')}`)
      .join(' ');
    return `${titleHashtags} #viral #shorts #fyp`;
  };

  const handleGenerate = async () => {
    console.log('=== GENERATE CLICKED ===');

    if (!youtubeUrl) {
      console.log('No URL provided');
      setClips([
        '❌ Please paste a YouTube link',
        'Try: https://youtu.be/dQw4w9WgXcQ',
        'Then click Generate again',
      ]);
      return;
    }

    setLoading(true);
    console.log('URL entered:', youtubeUrl);

    // Extract video ID
    let videoId = '';

    if (youtubeUrl.includes('youtu.be/')) {
      videoId = youtubeUrl.split('youtu.be/')[1]?.split('?')[0];
    } else if (youtubeUrl.includes('v=')) {
      videoId = youtubeUrl.split('v=')[1]?.split('&')[0];
    } else if (youtubeUrl.includes('shorts/')) {
      videoId = youtubeUrl.split('shorts/')[1]?.split('?')[0];
    }

    videoId = videoId || 'unknown';
    console.log('Extracted video ID:', videoId);

    if (videoId === 'unknown') {
      console.log('Could not extract video ID');
      setVideoTitle('Invalid YouTube link');
      setHashtags('#viral #shorts #fyp');
      setClips([
        '❌ Could not extract video ID',
        'Make sure you paste a valid YouTube link',
        'Example: https://youtu.be/dQw4w9WgXcQ',
      ]);
      setLoading(false);
      return;
    }

    // Fetch real title
    const realTitle = await fetchVideoTitle(videoId);

    if (realTitle) {
      console.log('SUCCESS! Setting title to:', realTitle);
      setVideoTitle(realTitle);
      setHashtags(generateHashtags(realTitle));
      setClips([
        `🎬 Hook from "${realTitle.slice(0, 40)}" at 0:05`,
        `🔥 Best reaction at 0:32`,
        `💥 Strong ending at 0:58`,
      ]);
    } else {
      console.log('FAILED: Using fallback');
      setVideoTitle('⚠️ API Error - Check console');
      setHashtags('#viral #shorts #fyp');
      setClips([
        `🎬 Video ID: ${videoId} - Hook at 0:05`,
        `🔥 Best reaction at 0:32`,
        `💥 Strong ending at 0:58`,
      ]);
    }

    setLoading(false);
    console.log('=== DONE ===');
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-12">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">
            ClipForge AI
          </h1>
          <button className="px-4 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700">
            Get Started
          </button>
        </div>

        <section className="py-16 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-5xl font-bold leading-tight">
              Turn any YouTube video into viral shorts in minutes
            </h2>
            <p className="text-zinc-400 mt-6 text-lg">
              Paste a link. AI finds hooks, clips highlights, adds captions, and
              prepares posting to Shorts, Reels, and TikTok.
            </p>
            <div className="mt-8 flex gap-3">
              <input
                className="flex-1 p-3 rounded-xl bg-zinc-900 border border-zinc-700 text-white"
                placeholder="Paste YouTube URL..."
                value={youtubeUrl}
                onChange={(e) => setYoutubeUrl(e.target.value)}
              />
              <button
                className="px-5 py-3 rounded-xl bg-indigo-500 font-semibold hover:bg-indigo-600 disabled:opacity-50"
                onClick={handleGenerate}
                disabled={loading}
              >
                {loading ? 'Loading...' : 'Generate'}
              </button>
            </div>
          </div>
          <div className="bg-zinc-900 rounded-3xl p-6 border border-zinc-800 shadow-2xl">
            <div className="aspect-[9/16] rounded-2xl bg-black flex items-center justify-center text-zinc-500">
              Preview Clip
            </div>
          </div>
        </section>

        <section className="grid md:grid-cols-3 gap-6 py-8">
          {[
            ['AI Clip Detection', 'Find viral moments'],
            ['Auto Captions', 'Styled subtitles'],
            ['Auto Publish', 'Post everywhere'],
          ].map(([title, desc]) => (
            <div
              key={title}
              className="bg-zinc-900 p-6 rounded-3xl border border-zinc-800"
            >
              <h3 className="text-xl font-semibold">{title}</h3>
              <p className="text-zinc-400 mt-2">{desc}</p>
            </div>
          ))}
        </section>

        <section className="py-12">
          <h2 className="text-3xl font-bold mb-6">Generated Clips</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {clips.map((clip, i) => (
              <div
                key={i}
                className="bg-zinc-900 p-5 rounded-2xl border border-zinc-800 shadow-lg"
              >
                <div className="aspect-[9/16] bg-black rounded-xl mb-4 flex items-center justify-center text-zinc-500 overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=400"
                    alt="preview"
                    className="w-full h-full object-cover rounded-xl"
                  />
                </div>
                <h3 className="font-semibold mb-2">Viral Clip #{i + 1}</h3>
                <p className="text-sm text-zinc-400 mb-4">{clip}</p>
                <p className="text-xs text-indigo-300 mb-1">
                  Title: {loading ? 'Loading...' : videoTitle}
                </p>
                <p className="text-xs text-zinc-500 mb-4">
                  {loading ? 'Loading...' : hashtags}
                </p>
                <div className="flex gap-2">
                  <button className="flex-1 bg-indigo-500 py-2 rounded-lg hover:bg-indigo-600">
                    Download
                  </button>
                  <button className="flex-1 bg-zinc-700 py-2 rounded-lg hover:bg-zinc-600">
                    Post
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
