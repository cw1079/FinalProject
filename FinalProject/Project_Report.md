# GameMatch - Final Project Report

## Project Overview
**Course:** CS340 - Introduction to Databases  
**Author:** Luis  
**Submission Date:** 2026-12-03  

GameMatch is a leisure activity recommendation system designed to help users find activities that match their current preferences for setting, social style, energy level, and time availability.

## Database Design
The database uses a normalized schema with the following relations:
- `users`: Account information and secure password hashes.
- `categories`: Activity classifications (e.g., Board Games, Sports).
- `activities`: The core data, including setting, energy, and duration constraints.
- `favorites`: A junction table for the many-to-many relationship between users and activities.

### EER Diagram & Relational Model
(See separate `EER_Relational_Model.pdf` or placeholder below)
- `users` (user_id PK, username UQ, email UQ, password_hash)
- `categories` (category_id PK, category_name UQ)
- `activities` (activity_id PK, name UQ, category_id FK, setting, social_type, energy_level, min_duration, max_duration)
- `favorites` (user_id FK, activity_id FK, PK(user_id, activity_id))

## Implemented SQL Operations
1. **SELECT**: Fetching activities, categories, and user profiles.
2. **INSERT**: User registration and adding favorites.
3. **UPDATE**: Profile updates (email/password).
4. **DELETE**: Removing favorites.
5. **JOIN/AGGREGATION**: The recommendation engine and administrative report.

## Ranking Algorithm
The recommendation engine uses a weighted scoring system:
- Setting Match: 3 points
- Social Style Match: 3 points
- Energy Level Proximity: Up to 3 points
- Time Window Match: 1 point
- Category Match: 1 point bonus

## Project Functionalities
- **User Authentication**: Secure registration and login using sessions.
- **Dynamic Recommendations**: Real-time ranking based on user input.
- **Persistent Favorites**: Save activities to your account.
- **Admin Report**: Category-based activity metrics.
- **Responsive UI**: Built with React and CSS flex/grid.
