-- Database schema definition for GameMatch.
-- Includes tables for users, activity categories, activities, favorites, and sessions.
-- Defines constraints and relationships to ensure data integrity.

-- users: registered accounts. Passwords are stored ONLY AND ALWAYS as hashes to prevent them from being brute-forced.
CREATE TABLE IF NOT EXISTS users (
  user_id       INT           NOT NULL AUTO_INCREMENT,
  username      VARCHAR(50)   NOT NULL,
  email         VARCHAR(255)  NOT NULL,
  password_hash VARCHAR(255)  NOT NULL,
  created_at    TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (user_id),
  CONSTRAINT uq_users_username UNIQUE (username),
  CONSTRAINT uq_users_email    UNIQUE (email),
  CONSTRAINT chk_users_username_len CHECK (CHAR_LENGTH(username) >= 3)
);


-- categories: lookup table of activity categories
CREATE TABLE IF NOT EXISTS categories (
  category_id   INT           NOT NULL AUTO_INCREMENT,
  category_name VARCHAR(100)  NOT NULL,
  PRIMARY KEY (category_id),
  CONSTRAINT uq_categories_name UNIQUE (category_name)
);

-- activities: each activity belongs to exactly one category
-- (many-to-one). ENUM values match the frontend's preference options.
CREATE TABLE IF NOT EXISTS activities (
  activity_id       INT           NOT NULL AUTO_INCREMENT,
  name              VARCHAR(100)  NOT NULL,
  description       VARCHAR(500)  NOT NULL,
  category_id       INT           NOT NULL,
  setting           ENUM('indoor','outdoor','either') NOT NULL,
  social_type       ENUM('solo','social','either')    NOT NULL,
  energy_level      ENUM('low','medium','high')       NOT NULL,
  min_duration_mins SMALLINT      NOT NULL,
  max_duration_mins SMALLINT      NOT NULL,
  PRIMARY KEY (activity_id),
  CONSTRAINT uq_activities_name UNIQUE (name),
  -- A category cannot be deleted while activities still use it.
  CONSTRAINT fk_activities_category FOREIGN KEY (category_id)
    REFERENCES categories (category_id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  -- Durations must be sensible: positive, ordered, at most one day.
  CONSTRAINT chk_activities_duration CHECK (
    min_duration_mins > 0
    AND max_duration_mins >= min_duration_mins
    AND max_duration_mins <= 1440
  )
);

-- favorites: associative (junction) table for the many-to-many
-- relationship between users and activities.
-- Composite PK prevents saving the same activity twice.

CREATE TABLE IF NOT EXISTS favorites (
  user_id     INT       NOT NULL,
  activity_id INT       NOT NULL,
  saved_at    TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (user_id, activity_id),
  -- Deleting a user or activity removes the related favorites.
  CONSTRAINT fk_favorites_user FOREIGN KEY (user_id)
    REFERENCES users (user_id) ON DELETE CASCADE,
  CONSTRAINT fk_favorites_activity FOREIGN KEY (activity_id)
    REFERENCES activities (activity_id) ON DELETE CASCADE
);

-- Server-side session storage used by express-mysql-session.
CREATE TABLE IF NOT EXISTS sessions (
  session_id VARCHAR(128) COLLATE utf8mb4_bin NOT NULL,
  expires INT UNSIGNED NOT NULL,
  data MEDIUMTEXT COLLATE utf8mb4_bin,
  PRIMARY KEY (session_id)
) DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_bin;
