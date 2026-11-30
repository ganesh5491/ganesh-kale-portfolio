import React from 'react';

export function TechIcon({ name = '', size = 32, className = '' }) {
  const n = (name || '').toLowerCase();

  // Languages
  if (n.includes('react')) {
    return (
      <svg width={size} height={size} viewBox="-11.5 -10.23174 23 20.46348" className={className}>
        <circle cx="0" cy="0" r="2.05" fill="#61dafb"/>
        <g stroke="#61dafb" strokeWidth="1" fill="none">
          <ellipse rx="11" ry="4.2"/>
          <ellipse rx="11" ry="4.2" transform="rotate(60)"/>
          <ellipse rx="11" ry="4.2" transform="rotate(120)"/>
        </g>
      </svg>
    );
  }

  if (n.includes('python')) {
    return (
      <svg width={size} height={size} viewBox="0 0 128 128" className={className}>
        <path fill="#387EB8" d="M63.4 6.7c-5.4 0-10.4.5-14.7 1.3-12.7 2.4-15 7.4-15 16.5v12.2h30.1v3.8H23.5c-9.1 0-17.1 5.5-19.6 16-2.9 12-2.8 19.5 0 31.8 2.2 9.5 7.7 16 16.8 16h10.9v-15.1c0-10.4 8.9-19.5 19.5-19.5h30.1c8.6 0 15.3-7 15.3-15.5V24.5c0-8.2-7-14.4-15.3-16.1-5.6-1.1-11.8-1.7-17.8-1.7zm-8.6 9.4c3.1 0 5.7 2.6 5.7 5.7 0 3.1-2.6 5.7-5.7 5.7-3.1 0-5.7-2.6-5.7-5.7s2.6-5.7 5.7-5.7z"/>
        <path fill="#FFE052" d="M64.6 121.3c5.4 0 10.4-.5 14.7-1.3 12.7-2.4 15-7.4 15-16.5V91.3H64.2v-3.8h40.3c9.1 0 17.1-5.5 19.6-16 2.9-12 2.8-19.5 0-31.8-2.2-9.5-7.7-16-16.8-16H96.4v15.1c0 10.4-8.9 19.5-19.5 19.5H46.8c-8.6 0-15.3 7-15.3 15.5v44.2c0 8.2 7 14.4 15.3 16.1 5.6 1.1 11.8 1.7 17.8 1.7zm8.6-9.4c-3.1 0-5.7-2.6-5.7-5.7 0-3.1 2.6-5.7 5.7-5.7 3.1 0 5.7 2.6 5.7 5.7 0 3.1-2.6 5.7-5.7 5.7z"/>
      </svg>
    );
  }

  if (n.includes('javascript') || n === 'js') {
    return (
      <svg width={size} height={size} viewBox="0 0 630 630" className={className}>
        <rect width="630" height="630" fill="#f7df1e" rx="60"/>
        <path d="m423.2 492.19c12.69 20.72 29.2 35.95 58.4 35.95 24.53 0 40.2-12.26 40.2-29.2 0-20.3-16.1-27.49-43.1-39.3l-14.8-6.35c-42.72-18.2-71.1-41-71.1-89.2 0-44.4 33.83-78.2 86.7-78.2 37.64 0 64.7 13.1 84.2 47.4l-46.1 29.6c-10.15-18.2-21.1-25.4-38.1-25.4-17.34 0-28.33 11-28.33 25.4 0 17.7 11 24.9 36.4 35.9l14.8 6.3c50.3 21.6 78.7 43.6 78.7 93 0 53.3-41.9 82.5-98.1 82.5-54.99 0-90.5-26.2-105.7-58.8zm-209.98 5.5c8.9 15.2 16.9 28.3 36.4 28.3 18.6 0 30.5-7.6 30.5-37.2v-201.2h59.2v202c0 62.1-36.4 89.2-88.4 89.2-47.4 0-74.9-24.5-88.8-54.1z"/>
      </svg>
    );
  }

  if (n.includes('java') && !n.includes('script')) {
    return (
      <svg width={size} height={size} viewBox="0 0 32 32" className={className}>
        <path fill="#5382A1" d="M11.5 24.2s-1.8.2-2.5.4c-1.1.3-1.2.7-.3.9 2.5.7 6.8.8 11.1.2 1.3-.2 2.6-.5 2.6-.5s-.9.3-1.6.4c-3.6.9-9.5.9-12.7-.2-1.3-.4-.5-1.1.9-1.2h2.5zm-.9 3.2s-2.3.4-3.3.7c-1.5.4-1.6 1-.4 1.2 3.3.7 9.1.9 14.8.2 1.8-.2 3.5-.7 3.5-.7s-1.2.4-2.1.6c-4.8 1.1-12.7 1.2-16.9-.2-1.8-.6-.6-1.5 1.2-1.8h3.2z"/>
        <path fill="#E76F00" d="M17.4 6.8c1.3 1.5 1.5 2.9.4 4.5-1.1 1.6-1.5 2.4-1.5 3.6 0 1.9 1.9 3.4 3.4 5.3 1.2 1.5.9 2.9-.6 4.3 1.4-1.2 1.7-2.3 1.1-3.4-.9-1.6-2.5-2.7-2.5-4.5 0-1.5.8-2.6 1.8-3.7 1-1.3 1-2.9-.1-4.3-.9-1.1-1-1.8-2-1.8z"/>
      </svg>
    );
  }

  // Frameworks
  if (n.includes('spring')) {
    return (
      <svg width={size} height={size} viewBox="0 0 32 32" className={className}>
        <path fill="#6DB33F" d="M16 2.6c-7.4 0-13.4 6-13.4 13.4 0 7.4 6 13.4 13.4 13.4 7.4 0 13.4-6 13.4-13.4 0-7.4-6-13.4-13.4-13.4zm-1.8 19.8l-5.6-5.6 1.8-1.8 3.8 3.8 8.8-8.8 1.8 1.8-12.6 10.6z"/>
      </svg>
    );
  }

  if (n.includes('express')) {
    return (
      <svg width={size} height={size} viewBox="0 0 128 128" className={className}>
        <circle cx="64" cy="64" r="60" fill="#222"/>
        <text x="50%" y="54%" dominantBaseline="middle" textAnchor="middle" fill="#ffffff" fontSize="42" fontWeight="bold" fontFamily="monospace">ex</text>
      </svg>
    );
  }

  if (n.includes('node')) {
    return (
      <svg width={size} height={size} viewBox="0 0 32 32" className={className}>
        <path fill="#539E43" d="M16 2.5l12.5 7.2v14.6L16 31.5 3.5 24.3V9.7z"/>
        <path fill="#ffffff" d="M16 7.5L8.2 12v9l7.8 4.5 7.8-4.5v-9z"/>
        <path fill="#539E43" d="M16 11.5l5.2 3v6l-5.2 3-5.2-3v-6z"/>
      </svg>
    );
  }

  // Databases
  if (n.includes('mysql')) {
    return (
      <svg width={size} height={size} viewBox="0 0 128 128" className={className}>
        <path fill="#00758F" d="M118 70c-2-8-8-15-16-19-12-6-26-4-37 3-5 3-10 7-15 12-4-7-10-13-17-17-10-5-22-6-33-2 3 5 8 9 13 12 7 4 15 6 23 5-4 5-8 11-10 17-3 8-3 17 0 25 3-4 6-8 10-11 5-4 12-7 19-6-5 6-9 13-10 21 7-4 14-8 19-14 6-7 10-16 13-25 5 8 13 15 22 18 10 3 21 1 29-5-7 0-14-3-19-8-4-4-7-10-8-16 6 3 13 4 20 2 6-1 12-5 15-10z"/>
        <path fill="#F29111" d="M96 65c-4-4-9-7-15-7-7 0-13 4-17 9 5 2 11 3 16 1 6-2 11-1 16-3z"/>
      </svg>
    );
  }

  if (n.includes('postgres')) {
    return (
      <svg width={size} height={size} viewBox="0 0 128 128" className={className}>
        <circle cx="64" cy="64" r="58" fill="#336791" />
        <path fill="#ffffff" d="M64 25c-15 0-27 10-29 24-2 12 4 22 12 28v22c0 2 2 4 4 4h26c2 0 4-2 4-4V77c8-6 14-16 12-28-2-14-14-24-29-24zm0 10c10 0 18 7 19 16 1 10-5 18-14 20v22H59V71c-9-2-15-10-14-20 1-9 9-16 19-16z"/>
      </svg>
    );
  }

  if (n.includes('sql server') || n.includes('microsoft sql')) {
    return (
      <svg width={size} height={size} viewBox="0 0 128 128" className={className}>
        <rect width="128" height="128" rx="28" fill="#C41C13" />
        <path fill="#FFFFFF" d="M64 24C41.9 24 24 30.3 24 38v52c0 7.7 17.9 14 40 14s40-6.3 40-14V38c0-7.7-17.9-14-40-14zm26 50.8c-5.7 4.5-15.1 7.2-26 7.2s-20.3-2.7-26-7.2V63.5c6.5 4.5 16 6.5 26 6.5s19.5-2 26-6.5v11.3zm0-18.7c-5.7 4.5-15.1 7.2-26 7.2s-20.3-2.7-26-7.2V44.8c6.5 4.5 16 6.5 26 6.5s19.5-2 26-6.5v11.3zM64 36c14.4 0 26 3.6 26 8s-11.6 8-26 8-26-3.6-26-8 11.6-8 26-8z"/>
      </svg>
    );
  }

  if (n.includes('mongo')) {
    return (
      <svg width={size} height={size} viewBox="0 0 32 32" className={className}>
        <path fill="#13AA52" d="M16 2.5C14.8 6.5 7 14.5 7 20.5c0 5 4 9 9 9s9-4 9-9c0-6-7.8-14-9-18z"/>
        <path fill="#116149" d="M16 2.5v27c5 0 9-4 9-9 0-6-7.8-14-9-18z"/>
      </svg>
    );
  }

  if (n.includes('redis')) {
    return (
      <svg width={size} height={size} viewBox="0 0 128 128" className={className}>
        <rect width="128" height="128" rx="28" fill="#D82C20"/>
        <path fill="#FFFFFF" d="M34 50l30-18 30 18-30 18-30-18zm0 28l30 18 30-18v-8l-30 18-30-18v8z"/>
      </svg>
    );
  }

  // DevOps & Cloud
  if (n.includes('docker')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="#0db7ed" className={className}>
        <path d="M13.983 11.078h2.119a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.119a.185.185 0 00-.185.185v1.888c0 .102.083.185.185.185m-2.954-5.43h2.118a.186.186 0 00.186-.186V3.574a.186.186 0 00-.186-.185h-2.118a.185.185 0 00-.185.185v1.888c0 .102.082.186.185.186m0 2.715h2.118a.186.186 0 00.186-.186V6.29a.186.186 0 00-.186-.186h-2.118a.185.185 0 00-.185.186v1.887c0 .102.082.186.185.186m-2.955 0h2.119a.186.186 0 00.186-.186V6.29a.186.186 0 00-.186-.186H8.074a.185.185 0 00-.185.186v1.887c0 .102.083.186.185.186m-2.954 0h2.119a.186.186 0 00.186-.186V6.29a.186.186 0 00-.186-.186H5.12a.185.185 0 00-.185.186v1.887c0 .102.083.186.185.186m11.808 2.715h2.118a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.118a.185.185 0 00-.185.185v1.888c0 .102.082.185.185.185m-8.854 0h2.119a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186H8.074a.185.185 0 00-.185.185v1.888c0 .102.083.185.185.185m-2.954 0h2.119a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186H5.12a.185.185 0 00-.185.185v1.888c0 .102.083.185.185.185m-2.955 0h2.119a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186H2.165a.185.185 0 00-.185.185v1.888c0 .102.083.185.185.185m21.758 1.408a6.37 6.37 0 00-2.42-3.414c-.114-.078-.237-.15-.367-.216l-.317-.16-.273.23a4.912 4.912 0 01-3.238 1.22H.68a.678.678 0 00-.68.678c0 3.14 1.13 6.07 3.36 8.3C5.58 23.95 8.71 24 12 24c6.64 0 11.53-4.06 11.92-10.749.03-.5.03-.98 0-1.46z"/>
      </svg>
    );
  }

  if (n === 'git') {
    return (
      <svg width={size} height={size} viewBox="0 0 32 32" className={className}>
        <path fill="#F05032" d="M30.4 14.5L17.5 1.6c-.8-.8-2.1-.8-2.9 0l-2.7 2.7 3.7 3.7c.9-.3 1.9-.1 2.6.6.7.7.9 1.7.6 2.6l3.6 3.6c.9-.3 1.9-.1 2.6.6 1.1 1.1 1.1 3 0 4.1s-3 1.1-4.1 0c-.8-.8-.9-1.9-.5-2.8l-3.3-3.3v7.3c.3.2.5.5.7.8 1.1 1.1 1.1 3 0 4.1s-3 1.1-4.1 0-1.1-3 0-4.1c.3-.3.7-.6 1.1-.7v-7.4c-.4-.2-.8-.4-1.1-.7-.8-.8-.9-1.9-.5-2.8l-3.6-3.6-7.8 7.8c-.8.8-.8 2.1 0 2.9l12.9 12.9c.8.8 2.1.8 2.9 0l12.8-12.8c.8-.9.8-2.2 0-3z"/>
      </svg>
    );
  }

  if (n.includes('github')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
        <path d="M9 18c-4.51 2-5-2-7-2" />
      </svg>
    );
  }

  if (n.includes('aws')) {
    return (
      <svg width={size} height={size} viewBox="0 0 128 128" className={className}>
        <path fill="#232F3E" d="M64 12C35.3 12 12 35.3 12 64s23.3 52 52 52 52-23.3 52-52S92.7 12 64 12z"/>
        <path fill="#FF9900" d="M38 72c14 10 38 10 52 0 1.2-.9 2.5 1 1.4 2-16 12-41 12-55 0-1.2-1.1.2-2.8 1.6-2z"/>
        <path fill="#FF9900" d="M89 71c1.5 1 4 4 4.5 6-.5 0-4-1-6-1.5-1.5-.5-1.5-2 1.5-4.5z"/>
        <text x="50%" y="48%" dominantBaseline="middle" textAnchor="middle" fill="#FFFFFF" fontSize="24" fontWeight="900" fontFamily="sans-serif">AWS</text>
      </svg>
    );
  }

  if (n.includes('cpanel')) {
    return (
      <svg width={size} height={size} viewBox="0 0 128 128" className={className}>
        <rect width="128" height="128" rx="28" fill="#FF6C2C"/>
        <text x="50%" y="54%" dominantBaseline="middle" textAnchor="middle" fill="#ffffff" fontSize="32" fontWeight="bold" fontFamily="sans-serif">cP</text>
      </svg>
    );
  }

  if (n.includes('ci/cd') || n.includes('cicd')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#3B82F6" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <circle cx="12" cy="12" r="10" />
        <path d="M12 6v6l4 2" />
        <path d="M16 8l4-4-4-4" />
      </svg>
    );
  }

  // Tools
  if (n.includes('postman')) {
    return (
      <svg width={size} height={size} viewBox="0 0 128 128" className={className}>
        <circle cx="64" cy="64" r="56" fill="#FF6C37"/>
        <path fill="#FFFFFF" d="M86 42c-2-2-5-2-7 0L57 64l-8-8c-2-2-5-2-7 0s-2 5 0 7l11 11c2 2 5 2 7 0l26-25c2-2 2-5 0-7z"/>
      </svg>
    );
  }

  if (n.includes('swagger')) {
    return (
      <svg width={size} height={size} viewBox="0 0 128 128" className={className}>
        <circle cx="64" cy="64" r="58" fill="#85EA2D"/>
        <text x="50%" y="54%" dominantBaseline="middle" textAnchor="middle" fill="#173647" fontSize="24" fontWeight="bold" fontFamily="monospace">{'{}'}</text>
      </svg>
    );
  }

  if (n.includes('vs code') || n.includes('vscode')) {
    return (
      <svg width={size} height={size} viewBox="0 0 128 128" className={className}>
        <path fill="#007ACC" d="M96 16l-36 34L38 34 16 46l20 18-20 18 22 12 22-16 36 34 16-8V24z"/>
      </svg>
    );
  }

  if (n.includes('android')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="#3DDC84" className={className}>
        <path d="M17.523 15.3414c-.5511 0-.9993-.4486-.9993-.9997s.4482-.9993.9993-.9993c.551 0 .9993.4482.9993.9993.0001.5511-.4483.9997-.9993.9997m-11.046 0c-.5511 0-.9993-.4486-.9993-.9997s.4482-.9993.9993-.9993c.5511 0 .9993.4482.9993.9993 0 .5511-.4482.9997-.9993.9997m11.4045-6.02l1.996-3.4572c.1147-.1989.0465-.4535-.1524-.5682-.199-.1147-.4536-.0465-.5683.1524l-2.0223 3.503c-1.4423-.659-3.0722-1.0264-4.8087-1.0264-1.7365 0-3.3664.3674-4.8087 1.0264L5.4952 5.4484c-.1147-.1989-.3693-.2671-.5683-.1524-.1989.1147-.2671.3693-.1524.5682l1.996 3.4572C3.1257 11.2327 1 15.1585 1 19.673h22c0-4.5145-2.1257-8.4403-5.7185-10.3516"/>
      </svg>
    );
  }

  if (n.includes('antigravity')) {
    return (
      <svg width={size} height={size} viewBox="0 0 128 128" className={className}>
        <rect width="128" height="128" rx="28" fill="url(#agyGrad)" />
        <defs>
          <linearGradient id="agyGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#4F46E5"/>
            <stop offset="100%" stopColor="#06B6D4"/>
          </linearGradient>
        </defs>
        <path fill="#ffffff" d="M64 28l24 48H40z" />
        <circle cx="64" cy="92" r="8" fill="#ffffff"/>
      </svg>
    );
  }

  if (n.includes('openai') || n.includes('codex')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#10A37F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M12 2a10 10 0 0 1 10 10v4a6 6 0 0 1-6 6h-8a6 6 0 0 1-6-6v-4a10 10 0 0 1 10-10z" />
        <path d="M12 6v6l4 2" />
      </svg>
    );
  }

  // Security & APIs
  if (n.includes('jwt')) {
    return (
      <svg width={size} height={size} viewBox="0 0 128 128" className={className}>
        <circle cx="64" cy="64" r="58" fill="#FB015B" />
        <text x="50%" y="54%" dominantBaseline="middle" textAnchor="middle" fill="#ffffff" fontSize="30" fontWeight="900" fontFamily="sans-serif">JWT</text>
      </svg>
    );
  }

  if (n.includes('oauth')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#4F46E5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
        <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
      </svg>
    );
  }

  if (n.includes('rbac') || n.includes('security') || n.includes('exception')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#10B981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
        <path d="M9 12l2 2 4-4"/>
      </svg>
    );
  }

  if (n.includes('api')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M16 18l6-6-6-6"/>
        <path d="M8 6l-6 6 6 6"/>
        <line x1="12" y1="2" x2="12" y2="22"/>
      </svg>
    );
  }

  // Core Concepts
  if (n.includes('system design') || n.includes('architecture')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#8B5CF6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <rect x="2" y="2" width="8" height="8" rx="2"/>
        <rect x="14" y="2" width="8" height="8" rx="2"/>
        <rect x="8" y="14" width="8" height="8" rx="2"/>
        <line x1="6" y1="10" x2="6" y2="12"/>
        <line x1="18" y1="10" x2="18" y2="12"/>
        <line x1="6" y1="12" x2="18" y2="12"/>
        <line x1="12" y1="12" x2="12" y2="14"/>
      </svg>
    );
  }

  if (n.includes('data structures') || n.includes('algorithm') || n.includes('dsa')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#EC4899" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <circle cx="12" cy="5" r="3"/>
        <circle cx="6" cy="19" r="3"/>
        <circle cx="18" cy="19" r="3"/>
        <line x1="12" y1="8" x2="6" y2="16"/>
        <line x1="12" y1="8" x2="18" y2="16"/>
      </svg>
    );
  }

  if (n.includes('oop')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <polygon points="12 2 2 7 12 12 22 7 12 2"/>
        <polyline points="2 17 12 22 22 17"/>
        <polyline points="2 12 12 17 22 12"/>
      </svg>
    );
  }

  if (n.includes('dbms')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#06B6D4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <ellipse cx="12" cy="5" rx="9" ry="3"/>
        <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/>
        <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>
      </svg>
    );
  }

  if (n.includes('agile')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#10B981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67"/>
      </svg>
    );
  }

  // Elegant Monogram Fallback
  const initials = name
    .split(' ')
    .filter(Boolean)
    .map(w => w[0])
    .join('')
    .slice(0, 3)
    .toUpperCase() || 'DEV';

  return (
    <div 
      style={{ width: size, height: size }}
      className={`rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 flex items-center justify-center font-bold font-mono text-[11px] select-none ${className}`}
    >
      {initials}
    </div>
  );
}
