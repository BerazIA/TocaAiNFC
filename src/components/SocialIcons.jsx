import React from 'react';

export function InstagramIcon({ className = "w-4 h-4" }) {
  return (
    <svg 
      className={className} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export function TikTokIcon({ className = "w-4 h-4" }) {
  return (
    <svg 
      className={className} 
      viewBox="0 0 24 24" 
      fill="currentColor"
    >
      <path d="M19.589 6.686a4.793 4.793 0 0 1-3.77-4.245V2h-3.445v13.672a2.896 2.896 0 0 1-2.9 2.83 2.895 2.895 0 0 1-2.894-2.896 2.895 2.895 0 0 1 2.894-2.895c.348 0 .68.064.987.18V9.378a6.326 6.326 0 0 0-.987-.078A6.34 6.34 0 0 0 3 15.639 6.34 6.34 0 0 0 9.34 22a6.34 6.34 0 0 0 6.34-6.339V8.675a8.217 8.217 0 0 0 4.887 1.587V6.817a4.83 4.83 0 0 1-.978-.131z" />
    </svg>
  );
}
