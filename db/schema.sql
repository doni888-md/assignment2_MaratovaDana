DROP TABLE IF EXISTS comments;
DROP TABLE IF EXISTS songs;

CREATE TABLE songs (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title        TEXT        NOT NULL CHECK (btrim(title) <> ''),
  artist       TEXT        NOT NULL CHECK (btrim(artist) <> ''),
  genre        TEXT        NOT NULL CHECK (btrim(genre) <> ''),
  duration_sec INTEGER     NOT NULL CHECK (duration_sec > 0),
  created_at   TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at   TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE comments (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  song_id    UUID        NOT NULL REFERENCES songs (id) ON DELETE CASCADE,
  author     TEXT        NOT NULL CHECK (btrim(author) <> ''),
  text       TEXT        NOT NULL CHECK (btrim(text) <> ''),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX comments_song_id_idx ON comments (song_id);
