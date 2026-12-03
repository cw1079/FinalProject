-- GameMatch/sql/seed.sql
-- Project: GameMatch - CS340 Final Project
-- Author: Luis [Full Name Placeholder]
-- Date: 2026-12-03
-- Purpose: Sample data for categories and activities.

-- Run this after schema.sql to load the sample data.
START TRANSACTION;

-- Add categories first because activities refer to them.
INSERT INTO categories (category_name) VALUES
  ('Board Games'),
  ('Indoor Games'),
  ('Outdoor Games'),
  ('Card Games'),
  ('Video Games'),
  ('Sports'),
  ('Creative'),
  ('Puzzles')
ON DUPLICATE KEY UPDATE category_name = categories.category_name;

-- Add sample activities and use each category name to find its ID.
INSERT INTO activities
  (name, description, category_id, setting, social_type, energy_level, min_duration_mins, max_duration_mins)
VALUES
  ('Chess',            'Classic two-player strategy game.',                       (SELECT category_id FROM categories WHERE category_name = 'Board Games'), 'indoor',  'social', 'low',    15,  90),
  ('Catan',            'Trade and build settlements on a resource island.',       (SELECT category_id FROM categories WHERE category_name = 'Board Games'), 'indoor',  'social', 'medium', 60, 120),
  ('Ticket to Ride',   'Claim railway routes across the map.',                    (SELECT category_id FROM categories WHERE category_name = 'Board Games'), 'indoor',  'social', 'low',    45,  90),
  ('Charades',         'Act out words while your team guesses.',                  (SELECT category_id FROM categories WHERE category_name = 'Indoor Games'), 'indoor',  'social', 'high',   15,  60),
  ('Ping Pong',        'Fast-paced table tennis.',                                (SELECT category_id FROM categories WHERE category_name = 'Indoor Games'), 'indoor',  'social', 'high',   10,  60),
  ('Darts',            'Throw darts and aim for the bullseye.',                   (SELECT category_id FROM categories WHERE category_name = 'Indoor Games'), 'indoor',  'either', 'low',    10,  45),
  ('Frisbee',          'Toss a flying disc around the park.',                     (SELECT category_id FROM categories WHERE category_name = 'Outdoor Games'), 'outdoor', 'social', 'medium', 15,  60),
  ('Cornhole',         'Toss bean bags at a raised board.',                       (SELECT category_id FROM categories WHERE category_name = 'Outdoor Games'), 'outdoor', 'social', 'low',    20,  60),
  ('Hiking',           'Explore a nearby trail.',                                 (SELECT category_id FROM categories WHERE category_name = 'Outdoor Games'), 'outdoor', 'either', 'high',   60, 240),
  ('Poker',            'Bet and bluff with friends.',                             (SELECT category_id FROM categories WHERE category_name = 'Card Games'), 'indoor',  'social', 'low',    30, 180),
  ('Solitaire',        'Single-player card patience game.',                       (SELECT category_id FROM categories WHERE category_name = 'Card Games'), 'either',  'solo',   'low',     5,  30),
  ('Uno',              'Match colors and numbers; first to empty wins.',          (SELECT category_id FROM categories WHERE category_name = 'Card Games'), 'either',  'social', 'low',    15,  45),
  ('Minecraft',        'Build and explore a block world.',                        (SELECT category_id FROM categories WHERE category_name = 'Video Games'), 'indoor',  'either', 'low',    30, 240),
  ('Mario Kart',       'Chaotic kart racing with friends.',                       (SELECT category_id FROM categories WHERE category_name = 'Video Games'), 'indoor',  'social', 'medium', 15,  60),
  ('Basketball',       'Shoot hoops or play a pickup game.',                      (SELECT category_id FROM categories WHERE category_name = 'Sports'), 'outdoor', 'social', 'high',   30,  90),
  ('Running',          'Go for a jog around the neighborhood.',                   (SELECT category_id FROM categories WHERE category_name = 'Sports'), 'outdoor', 'solo',   'high',   20,  60),
  ('Yoga',             'Stretch and breathe at your own pace.',                   (SELECT category_id FROM categories WHERE category_name = 'Sports'), 'either',  'solo',   'low',    15,  60),
  ('Sketching',        'Draw whatever inspires you.',                             (SELECT category_id FROM categories WHERE category_name = 'Creative'), 'either',  'solo',   'low',    15, 120),
  ('Pictionary',       'Draw clues for your team to guess.',                      (SELECT category_id FROM categories WHERE category_name = 'Creative'), 'indoor',  'social', 'medium', 20,  60),
  ('Jigsaw Puzzle',    'Piece together a picture.',                               (SELECT category_id FROM categories WHERE category_name = 'Puzzles'), 'indoor',  'either', 'low',    30, 240),
  ('Sudoku',           'Fill the 9x9 grid with logic.',                           (SELECT category_id FROM categories WHERE category_name = 'Puzzles'), 'either',  'solo',   'low',    10,  45),
  ('Escape Room Kit',  'Solve clues together to escape in time.',                 (SELECT category_id FROM categories WHERE category_name = 'Puzzles'), 'indoor',  'social', 'medium', 60,  90)
ON DUPLICATE KEY UPDATE name = activities.name;

COMMIT;
