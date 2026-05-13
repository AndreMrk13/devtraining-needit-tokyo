const KEY = 'panini-wc2026';

export const loadCards = () => {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

export const saveCards = (cards) => {
  try {
    localStorage.setItem(KEY, JSON.stringify(cards));
  } catch {
    console.warn('localStorage write failed');
  }
};
