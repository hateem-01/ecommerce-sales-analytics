import { useEffect } from 'react';

export const DarkModeToggle = () => {
  const toggleDarkMode = () => {
    document.documentElement.classList.toggle('dark');
  };

  return <button onClick={toggleDarkMode}>Toggle Dark Mode</button>;
};