import { useState, useEffect } from 'react';

export function useGuidelines() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('/data/guidelines.json')
      .then(response => {
        if (!response.ok) {
          throw new Error('Failed to load guidelines');
        }
        return response.json();
      })
      .then(data => {
        setData(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  return { data, loading, error };
}

export function useBabyProfile() {
  const [profile, setProfile] = useState(() => {
    const saved = localStorage.getItem('babyProfile');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return null;
      }
    }
    return null;
  });

  const saveProfile = (newProfile) => {
    setProfile(newProfile);
    localStorage.setItem('babyProfile', JSON.stringify(newProfile));
  };

  const clearProfile = () => {
    setProfile(null);
    localStorage.removeItem('babyProfile');
  };

  return { profile, saveProfile, clearProfile };
}
