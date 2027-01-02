const { HttpError } = require('../errors');

const SEARCH_URL = 'https://itunes.apple.com/search';
const TIMEOUT_MS = 5000;

async function search(term) {
  const url = `${SEARCH_URL}?${new URLSearchParams({ term, entity: 'song', limit: '25' })}`;
  try {
    // The signal covers both waiting for the answer and reading its body
    const response = await fetch(url, { signal: AbortSignal.timeout(TIMEOUT_MS) });
    if (!response.ok) throw new Error(`iTunes answered with status ${response.status}`);
    const body = await response.json();
    if (!Array.isArray(body.results)) throw new Error('iTunes answer has no results array');
    return body.results;
  } catch (err) {
    if (err.name === 'TimeoutError') {
      throw new HttpError(504, 'iTunes service did not answer in time');
    }
    // The original error is only logged, the client never sees it
    console.error('iTunes request failed:', err.message);
    throw new HttpError(502, 'iTunes service is unavailable');
  }
}

const normalize = (value) => String(value ?? '').toLowerCase();

// iTunes search is fuzzy, so keep only a result with the same artist and title
async function findSongDetails(title, artist) {
  const results = await search(`${artist} ${title}`);
  const match = results.find(
    (item) =>
      normalize(item.artistName).includes(normalize(artist)) &&
      normalize(item.trackName).includes(normalize(title)),
  );
  if (!match) return null;

  return {
    album: match.collectionName ?? null,
    releaseDate: match.releaseDate?.slice(0, 10) ?? null,
    previewUrl: match.previewUrl ?? null,
  };
}

module.exports = { findSongDetails };
