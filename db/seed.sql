INSERT INTO songs (id, title, artist, genre, duration_sec, created_at, updated_at) VALUES
  ('11111111-1111-4111-8111-111111111111', 'Bohemian Rhapsody', 'Queen', 'Rock', 354, '2026-12-20T10:00:00Z', '2026-12-20T10:00:00Z'),
  ('22222222-2222-4222-8222-222222222222', 'Don''t Stop Me Now', 'Queen', 'Rock', 209, '2026-12-20T10:01:00Z', '2026-12-20T10:01:00Z'),
  ('33333333-3333-4333-8333-333333333333', 'Blinding Lights', 'The Weeknd', 'Synth-pop', 200, '2026-12-20T10:02:00Z', '2026-12-20T10:02:00Z'),
  ('44444444-4444-4444-8444-444444444444', 'Shape of You', 'Ed Sheeran', 'Pop', 234, '2026-12-20T10:03:00Z', '2026-12-20T10:03:00Z'),
  ('55555555-5555-4555-8555-555555555555', 'Smells Like Teen Spirit', 'Nirvana', 'Grunge', 301, '2026-12-20T10:04:00Z', '2026-12-20T10:04:00Z');

INSERT INTO comments (song_id, author, text) VALUES
  ('11111111-1111-4111-8111-111111111111', 'Aigerim', 'The opera part is amazing'),
  ('11111111-1111-4111-8111-111111111111', 'Nurlan', 'A true classic'),
  ('11111111-1111-4111-8111-111111111111', 'Madina', 'I know every second of it'),
  ('22222222-2222-4222-8222-222222222222', 'Timur', 'Best song for the gym'),
  ('22222222-2222-4222-8222-222222222222', 'Aliya', 'Always puts me in a good mood'),
  ('33333333-3333-4333-8333-333333333333', 'Dias', 'Great for night drives'),
  ('33333333-3333-4333-8333-333333333333', 'Kamila', 'The synths sound like the 80s'),
  ('44444444-4444-4444-8444-444444444444', 'Arman', 'Very catchy'),
  ('55555555-5555-4555-8555-555555555555', 'Sanzhar', 'That opening riff'),
  ('55555555-5555-4555-8555-555555555555', 'Zhanel', 'Defined the nineties');
