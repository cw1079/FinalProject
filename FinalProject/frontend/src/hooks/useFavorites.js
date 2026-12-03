import { useState, useEffect, useCallback } from 'react';
import { api } from '../api.js';
import { useAuth } from '../context/AuthContext.jsx';

export function useFavorites() {
  const { user } = useAuth();
  const [favoriteIds, setFavoriteIds] = useState(new Set());
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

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

  useEffect(() => {
    fetchFavorites();
  }, [fetchFavorites]);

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
      // Re-fetch to be safe
      fetchFavorites();
    }
  };

  const isFavorite = (activityId) => favoriteIds.has(activityId);

  return { favoriteIds, toggleFavorite, isFavorite, loading, error, refresh: fetchFavorites };
}
