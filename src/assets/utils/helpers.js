// src/utils/helpers.js

// This file contains helper functions used across the application
// These are pure functions - they take input and return output without side effects

// Format a date to a readable string
// Example: formatDate('2024-12-25') → 'December 25, 2024'
export const formatDate = (dateString) => {
  if (!dateString) return 'N/A';
  
  try {
    const date = new Date(dateString);
    // Check if the date is valid
    if (isNaN(date.getTime())) {
      return 'Invalid Date';
    }
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  } catch {
    return 'Invalid Date';
  }
};

// Format runtime from minutes to hours and minutes
// Example: formatRuntime(130) → '2h 10m'
export const formatRuntime = (minutes) => {
  if (!minutes) return 'N/A';
  
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  
  if (hours === 0) {
    return `${mins}m`;
  }
  if (mins === 0) {
    return `${hours}h`;
  }
  return `${hours}h ${mins}m`;
};

// Truncate text to a maximum length with ellipsis
// Example: truncateText('This is a very long text', 10) → 'This is a...'
export const truncateText = (text, maxLength = 100) => {
  if (!text) return '';
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
};

// Format a number with commas for thousands
// Example: formatNumber(1000000) → '1,000,000'
export const formatNumber = (number) => {
  if (!number) return '0';
  return number.toLocaleString('en-US');
};

// Get the year from a date string
// Example: getYear('2024-12-25') → '2024'
export const getYear = (dateString) => {
  if (!dateString) return '';
  const date = new Date(dateString);
  if (isNaN(date.getTime())) {
    return '';
  }
  return date.getFullYear().toString();
};

// Generate a random key for list items (only when needed)
// Example: generateKey() → 'abc123'
export const generateKey = () => {
  return Math.random().toString(36).substring(2, 8);
};

// Check if a value is empty (null, undefined, empty string, empty array)
// Example: isEmpty(null) → true, isEmpty([1,2]) → false
export const isEmpty = (value) => {
  if (value === null || value === undefined) return true;
  if (typeof value === 'string') return value.trim().length === 0;
  if (Array.isArray(value)) return value.length === 0;
  if (typeof value === 'object') return Object.keys(value).length === 0;
  return false;
};