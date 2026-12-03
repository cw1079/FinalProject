/**
 * Custom hook for managing user favorites.
 * Syncs the local favorite state with the backend and provides methods to toggle favorites.
 */
import { useState, useEffect, useCallback } from 'react';
import { api } from '../api.js';
import { useAuth } from '../context/AuthContext.jsx';

export function useFavorites() {
  const { user } = useAuth();
  const [favoriteIds, setFavoriteIds] = useState(new Set());
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  /**
   * Fetches the user's favorite activity IDs from the backend.
   */
  const fetchFavorites = useCallback(async () => {
    if (!user) {
      setFavoriteIds(new Set());
      return;
    }
    setLoading(true);
    try {
      const data = await api.favorites();
      const ids = new Set(data.favorites.map(f => f.activity_id));
      setFavoriteIds(ids);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [user]);

  // Automatically fetch favorites whenever the user logs in or out.
  useEffect(() => {
    fetchFavorites();
  }, [fetchFavorites]);

  /**
   * Toggles the favorite status of a specific activity.
   * Updates local state immediately and rolls back/refetches on error.
   */
  const toggleFavorite = async (activityId) => {
    if (!user) return;
    
    const isFav = favoriteIds.has(activityId);
    try {
      if (isFav) {
        await api.removeFavorite(activityId);
        setFavoriteIds(prev => {
          const next = new Set(prev);
          next.delete(activityId);
          return next;
        });
      } else {
        await api.addFavorite(activityId);
        setFavoriteIds(prev => {
          const next = new Set(prev);
          next.add(activityId);
          return next;
        });
      }
    } catch (err) {
      setError(err.message);
      // In case of error, re-fetch favorites from server to ensure data integrity
      fetchFavorites();
    }
  };

  /**
   * Helper function to check if a specific activity is favorited.
   */
  const isFavorite = (activityId) => favoriteIds.has(activityId);

  return { favoriteIds, toggleFavorite, isFavorite, loading, error, refresh: fetchFavorites };
}
