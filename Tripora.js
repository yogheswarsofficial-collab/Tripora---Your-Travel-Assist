import React, { useState, useEffect, useRef } from 'react';

// --- CSS-in-JS for Animations ---
const a = String.fromCharCode(64); // Workaround for JSX parsing '@'
const animationStyles = `
  ${a}keyframes pulse {
    0%, 100% { opacity: 0.7; transform: scale(1); }
    50% { opacity: 1; transform: scale(1.05); }
  }
  ${a}keyframes fadeIn {
    from { opacity: 0; transform: translateY(5px); }
    to { opacity: 1; transform: translateY(0); }
  }
  ${a}keyframes slideInLeft {
    from { opacity: 0; transform: translateX(-10px); }
    to { opacity: 1; transform: translateX(0); }
  }
  ${a}keyframes slideInRight {
    from { opacity: 0; transform: translateX(10px); }
    to { opacity: 1; transform: translateX(0); }
  }
  ${a}keyframes shimmer {
    0% { opacity: 0.7; }
    50% { opacity: 1; }
    100% { opacity: 0.7; }
  }
  
  /* --- NEW: Traffic Light Animation --- */
  ${a}keyframes red-light {
    0%, 33% { background-color: var(--bg-btn-red); }
    34%, 100% { background-color: var(--text-dim); }
  }
  ${a}keyframes yellow-light {
    0%, 33% { background-color: var(--text-dim); }
    34%, 66% { background-color: #f59e0b; } /* yellow-500 */
    67%, 100% { background-color: var(--text-dim); }
  }
  ${a}keyframes green-light {
    0%, 66% { background-color: var(--text-dim); }
    67%, 99% { background-color: #22c55e; } /* green-500 */
    100% { background-color: var(--text-dim); }
  }
  
  /* --- NEW: Special Glow Animation --- */
  ${a}keyframes specialGlow {
    0%, 100% { color: var(--text-secondary); }
    50% { color: var(--bg-btn-hover); }
  }

  
  /* --- Vibe Mode Theme Variables --- */
  :root, .night {
    --bg-gradient: linear-gradient(220deg, #000000, #0a001a, #000000);
    --bg-gradient-size: 200% 200%;
    --bg-animation: animatedBg 20s ease infinite;
    --text-primary: #e5e7eb; /* gray-200 */
    --text-secondary: #9ca3af; /* gray-400 */
    --text-dim: #6b7280; /* gray-500 */
    --bg-header: #03071299; /* bg-gray-950/60 */
    --bg-sidebar: #030712cc; /* gray-950/80 */
    --bg-input: #1f293780; /* gray-800/50 */
    --bg-input-focus: #374151; /* gray-700 */
    --border-color: #374151; /* gray-700 */
    --border-color-light: #4b556380; /* gray-700/50 */
    --bg-msg-ai: #1f2937; /* gray-800 */
    --bg-msg-user: #2563eb; /* blue-600 */
    --bg-btn: #2563eb; /* blue-600 */
    --bg-btn-hover: #3b82f6; /* blue-500 */
    --bg-btn-red: #dc2626; /* red-600 */
    --bg-btn-red-hover: #ef4444; /* red-500 */
    --bg-btn-secondary: #374151; /* gray-700 */
    --bg-btn-secondary-hover: #4b5563; /* gray-600 */
    --scrollbar-thumb: #374151;
    --scrollbar-track: #1f2937;
  }
  
  .day {
    --bg-gradient: linear-gradient(220deg, #ffffff, #e5e7eb, #ffffff);
    --bg-gradient-size: 200% 200%;
    --bg-animation: animatedBg 20s ease infinite;
    --text-primary: #1f2937; /* gray-800 */
    --text-secondary: #4b5563; /* gray-600 */
    --text-dim: #6b7280; /* gray-500 */
    --bg-header: #ffffff99; /* white/60 */
    --bg-sidebar: #f9fafbcc; /* gray-50/80 */
    --bg-input: #ffffff80; /* white/50 */
    --bg-input-focus: #f9fafb; /* gray-50 */
    --border-color: #d1d5db; /* gray-300 */
    --border-color-light: #e5e7eb; /* gray-200 */
    --bg-msg-ai: #f3f4f6; /* gray-100 */
    --bg-msg-user: #2563eb; /* blue-600 */
    --bg-btn: #2563eb; /* blue-600 */
    --bg-btn-hover: #3b82f6; /* blue-500 */
    --bg-btn-red: #dc2626; /* red-600 */
    --bg-btn-red-hover: #ef4444; /* red-500 */
    --bg-btn-secondary: #e5e7eb; /* gray-200 */
    --bg-btn-secondary-hover: #d1d5db; /* gray-300 */
    --scrollbar-thumb: #d1d5db;
    --scrollbar-track: #f3f4f6;
  }
  
  .aurora {
    --bg-gradient: linear-gradient(220deg, #0d001a, #23004d, #0d001a, #002b2b);
    --bg-gradient-size: 300% 300%;
    --bg-animation: animatedBg 25s ease infinite;
    --text-primary: #e0cffc; /* light purple */
    --text-secondary: #a394b8; /* mid purple */
    --text-dim: #7a6c94;
    --bg-header: #1a003399; /* purple-dark/60 */
    --bg-sidebar: #110022cc; /* purple-darker/80 */
    --bg-input: #2a004d80; /* purple-dark/50 */
    --bg-input-focus: #2a004d;
    --border-color: #4c1d95; /* violet-800 */
    --border-color-light: #3b0764;
    --bg-msg-ai: #2a004d; /* purple-dark */
    --bg-msg-user: #7e22ce; /* purple-700 */
    --bg-btn: #9333ea; /* purple-600 */
    --bg-btn-hover: #a855f7; /* purple-500 */
    --bg-btn-red: #be123c; /* rose-700 */
    --bg-btn-red-hover: #e11d48; /* rose-600 */
    --bg-btn-secondary: #4c1d95; /* violet-800 */
    --bg-btn-secondary-hover: #581c87; /* violet-900 */
    --scrollbar-thumb: #4c1d95;
    --scrollbar-track: #2a004d;
  }

  ${a}keyframes animatedBg {
    0% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
  }

  /* --- NEW: Themed Scrollbar --- */
  .themed-scrollbar::-webkit-scrollbar {
    width: 8px;
    height: 8px;
  }
  .themed-scrollbar::-webkit-scrollbar-track {
    background: var(--scrollbar-track);
  }
  .themed-scrollbar::-webkit-scrollbar-thumb {
    background-color: var(--scrollbar-thumb);
    border-radius: 10px;
    border: 2px solid var(--scrollbar-track);
  }
  .themed-scrollbar::-webkit-scrollbar-thumb:hover {
    background-color: var(--bg-btn-secondary-hover);
  }
  /* For Firefox */
  .themed-scrollbar {
    scrollbar-width: thin;
    scrollbar-color: var(--scrollbar-thumb) var(--scrollbar-track);
  }

  /* --- NEW: Hide scrollbar for history panel --- */
  .no-scrollbar::-webkit-scrollbar {
    display: none;
  }
  .no-scrollbar {
    -ms-overflow-style: none;  /* IE and Edge */
    scrollbar-width: none;  /* Firefox */
  }
`;

const StyleInjector = () => {
  useEffect(() => {
    const styleElement = document.createElement("style");
    styleElement.id = "tripora-animations";
    styleElement.innerHTML = animationStyles;
    document.head.appendChild(styleElement);
    return () => {
      document.head.removeChild(styleElement);
    };
  }, []);
  return null;
};

// --- NEW: Script Injector for PDF Libraries ---
const ScriptInjector = () => {
  useEffect(() => {
    const scripts = [
      { id: 'jspdf', src: 'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js' },
      { id: 'html2canvas', src: 'https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js' }
    ];

    scripts.forEach(scriptInfo => {
      if (!document.getElementById(scriptInfo.id)) {
        const scriptElement = document.createElement("script");
        scriptElement.id = scriptInfo.id;
        scriptElement.src = scriptInfo.src;
        scriptElement.async = true;
        document.body.appendChild(scriptElement);
      }
    });
    // Note: No cleanup function, as we want the libraries to remain loaded.
  }, []);
  return null;
};


// --- SVG Icons ---
const LogoIcon = ({ className = "text-blue-400" }) => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <circle cx="12" cy="12" r="10"></circle>
    <line x1="2" y1="12" x2="22" y2="12"></line>
    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
  </svg>
);
const SendIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="22" y1="2" x2="11" y2="13"></line>
    <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
  </svg>
);
// --- NEW Stop Icon ---
const StopIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="6" y="6" width="12" height="12" rx="2"></rect>
  </svg>
);

// --- NEW: User Avatar ---
const UserPersonIcon = ({ className = "text-gray-200" }) => (
  <svg className={className} width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 4c1.93 0 3.5 1.57 3.5 3.5S13.93 13 12 13s-3.5-1.57-3.5-3.5S10.07 6 12 6zm0 14c-2.03 0-4.43-.82-6.14-2.88a9.96 9.96 0 0 1 12.28 0C16.43 19.18 14.03 20 12 20z" opacity="0.4"></path>
    <path d="M12 13c-1.93 0-3.5-1.57-3.5-3.5S10.07 6 12 6s3.5 1.57 3.5 3.5S13.93 13 12 13z"></path>
    <path d="M12 20c2.03 0 4.43-.82 6.14-2.88a9.96 9.96 0 0 0-12.28 0C7.57 19.18 9.97 20 12 20z"></path>
  </svg>
);

// --- NEW: AI Avatar ---
const AiRobotIcon = ({ className = "text-white" }) => (
  <svg className={className} width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zM9 16.5c-1.38 0-2.5-1.12-2.5-2.5S7.62 11.5 9 11.5s2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5zm6 0c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5zM12 9c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1z"></path>
  </svg>
);

// --- NEW Simple Avatars ---
const UserAvatar = () => (
  <div className="rounded-full w-6 h-6 overflow-hidden flex items-center justify-center bg-[var(--bg-input)]">
    <UserPersonIcon className="text-[var(--text-primary)]" />
  </div>
);
const AiAvatar = () => (
  <div className="rounded-full w-6 h-6 overflow-hidden flex items-center justify-center bg-black text-white" style={{ animation: 'pulse 2.5s infinite ease-in-out' }}>
    <AiRobotIcon />
  </div>
);

// --- Sidebar Icons ---
const HamburgerIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="3" y1="12" x2="21" y2="12"></line>
    <line x1="3" y1="6" x2="21" y2="6"></line>
    <line x1="3" y1="18" x2="21" y2="18"></line>
  </svg>
);
const CloseIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18"></line>
    <line x1="6" y1="6" x2="18" y2="18"></line>
  </svg>
);
const NewChatIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
    <polyline points="14 2 14 8 20 8"></polyline>
    <line x1="12" y1="18" x2="12" y2="12"></line>
    <line x1="9" y1="15" x2="15" y2="15"></line>
  </svg>
);
const SettingsIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="3"></circle>
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33A1.65 1.65 0 0 0 9 4.6V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82A1.65 1.65 0 0 0 19.4 9h.09a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
  </svg>
);
const LinkIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="inline-block mr-1 opacity-70">
    <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.72"></path>
    <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path>
  </svg>
);
const ImageIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
    <circle cx="8.5" cy="8.5" r="1.5"></circle>
    <polyline points="21 15 16 10 5 21"></polyline>
  </svg>
);
const SparkleIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2L14.39 8.39L21 9.61L16 14.24L17.61 21L12 17.27L6.39 21L8 14.24L3 9.61L9.61 8.39L12 2z" />
  </svg>
);
// --- NEW Icons for Edit & Download ---
const PencilIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"></path>
  </svg>
);
const DownloadIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
    <polyline points="7 10 12 15 17 10"></polyline>
    <line x1="12" y1="15" x2="12" y2="3"></line>
  </svg>
);

// --- NEW: Mic and Sound Icons ---
const MicIcon = ({ className = "w-5 h-5" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"></path>
    <path d="M19 10v2a7 7 0 0 1-14 0v-2"></path>
    <line x1="12" y1="19" x2="12" y2="23"></line>
  </svg>
);
// --- REMOVED SoundOnIcon, SoundOffIcon ---

// --- NEW: Special Plan Icon ---
const PlusIcon = ({ className = "w-5 h-5" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="5" x2="12" y2="19"></line>
    <line x1="5" y1="12" x2="19" y2="12"></line>
  </svg>
);
const ChecklistIcon = ({ className = "w-5 h-5" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"></path>
    <rect x="8" y="2" width="8" height="4" rx="1" ry="1"></rect>
    <path d="m9 12 2 2 4-4"></path>
  </svg>
);
const PackingIcon = ({ className = "w-5 h-5" }) => (
   <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="6" y="2" width="12" height="18" rx="2" ry="2" fill="currentColor" opacity="0.6"></rect>
    <path d="M8 6h8M8 10h8M8 14h4"></path><path d="M10 2v-2h4v2"></path><path d="M12 20v2"></path>
  </svg>
);
const JournalIcon = ({ className = "w-5 h-5" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20v2H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v2H6.5A2.5 2.5 0 0 0 4 4.5v15z" fill="currentColor" opacity="0.6"></path>
    <path d="M10 8h6M10 12h6M10 16h4"></path>
  </svg>
);
// --- NEW: Language Icon ---
const LanguageIcon = ({ className = "w-5 h-5" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 8h14M12 20l3-3m-3 3l-3-3"></path>
    <path d="M5 8v6c0 1.66 1.34 3 3 3h0c1.66 0 3-1.34 3-3V8"></path>
    <path d="M19 8v6c0 1.66-1.34 3-3 3h0c-1.66 0-3-1.34-3-3V8"></path>
  </svg>
);


// --- NEW: History Dropdown Icon ---
const HistoryIcon = ({ className = "w-5 h-5" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 3v5h5"></path>
    <path d="M3.05 13A9 9 0 1 0 6 5.3L3 8"></path>
    <path d="M12 7v5l4 2"></path>
  </svg>
);

// --- NEW: Avatar Change Icon ---
const AvatarIcon = ({ className = "w-5 h-5" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5.52 19c.64-2.2 1.84-4 3.22-5.26C10.1 12.6 11.5 12 13 12h0c.37 0 .74.07 1.09.21" fill="currentColor" opacity="0.6"></path>
    <path d="M18.5 19c-.32-1.1-.7-2.14-1.15-3.14C16.9 14.7 16.2 14 15 14h-2c-1.5 0-2.9 1.4-4.26 3.74"></path>
    <circle cx="12" cy="7" r="4" fill="currentColor"></circle>
  </svg>
);

// --- NEW: X Icon for Badge ---
const XIcon = ({ className = "w-4 h-4" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18"></line>
    <line x1="6" y1="6" x2="18" y2="18"></line>
  </svg>
);

// --- NEW: Message Control Icons ---
const CopyIcon = ({ className = "w-4 h-4" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
  </svg>
);

const RegenerateIcon = ({ className = "w-4 h-4" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="23 4 23 10 17 10"></polyline>
    <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"></path>
  </svg>
);

const ShareIcon = ({ className = "w-4 h-4" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="18" cy="5" r="3"></circle>
    <circle cx="6" cy="12" r="3"></circle>
    <circle cx="18" cy="19" r="3"></circle>
    <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line>
    <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>
  </svg>
);

// --- NEW: Notification Icon ---
const NotificationIcon = ({ className = "w-6 h-6" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
    <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
  </svg>
);


// --- UPDATED: Streaming Text Component (No-op for typing) ---
const StreamingText = ({ text, onDone }) => {
  useEffect(() => {
    if (onDone) onDone(); // Call onDone immediately
  }, [onDone]);
  
  // Render text immediately, but still parse markdown
  return <span dangerouslySetInnerHTML={{ __html: formatSimpleMarkdown(text) }} />;
};

// --- Markdown Renderer ---
const formatSimpleMarkdown = (str) => {
  // Added pre-wrap for better newline handling
  return str
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') // Bold
    .replace(/\*(.*?)\*/g, '<em>$1</em>'); // Italic
};

// --- REMOVED: InlineRealImage ---

// --- NEW: Inline Image Generator ---
const InlineGeneratedImage = ({ prompt }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [generatedImage, setGeneratedImage] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const generate = async () => {
      setIsLoading(true);
      setGeneratedImage(null);
      setError(null);
      
      // Use the prompt directly as requested
      const payload = { 
        instances: { prompt: prompt },
        parameters: { "sampleCount": 1 } 
      };
      const apiKey = ""; // API key is handled by the environment
      const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/imagen-3.0-generate-002:predict?key=${apiKey}`;

      try {
        const fetchWithBackoff = async (retries = 3, delay = 1000) => {
          try {
            const response = await fetch(apiUrl, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(payload)
            });
            if (!response.ok) {
              if (response.status >= 500 && retries > 0) {
                await new Promise(res => setTimeout(res, delay));
                return fetchWithBackoff(retries - 1, delay * 2);
              }
              throw new Error(`HTTP error! status: ${response.status}`);
            }
            return response.json();
          } catch (error) {
            if (retries > 0) {
              await new Promise(res => setTimeout(res, delay));
              return fetchWithBackoff(retries - 1, delay * 2);
            }
            throw error;
          }
        };

        const result = await fetchWithBackoff();
        
        if (result.predictions && result.predictions.length > 0 && result.predictions[0].bytesBase64Encoded) {
          const imageUrl = `data:image/png;base64,${result.predictions[0].bytesBase64Encoded}`;
          setGeneratedImage(imageUrl);
        } else {
          throw new Error("No image data received from API.");
        }

      } catch (err) {
        console.error("Image generation error:", err);
        setError("Failed to generate image.");
      } finally {
        setIsLoading(false);
      }
    };
    
    generate();
  }, [prompt]);

  return (
    <div className="w-full aspect-video bg-[var(--bg-msg-ai)] rounded-lg mt-3 border border-[var(--border-color-light)] flex items-center justify-center overflow-hidden">
      {isLoading && (
        <div className="flex flex-col items-center gap-2 text-[var(--text-secondary)]">
          <div className="w-6 h-6 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
          <span className="text-xs">Generating AI image...</span>
        </div>
      )}
      {error && !isLoading && (
        <span className="text-red-400 p-4 text-center text-sm">{error}</span>
      )}
      {generatedImage && !isLoading && (
        <img src={generatedImage} alt={prompt} className="w-full h-full object-cover" />
      )}
    </div>
  );
};


// --- Define imageSuggestionRegex globally ---
const imageSuggestionRegex = /\(Image idea: (.*?)\)/g;

// --- UPDATED FormattedAIText (Handles Tables, AI Images) ---
const FormattedAIText = ({ text, onGenerateImage }) => {
  const [isTypingComplete, setIsTypingComplete] = useState(false);

  // Split content into blocks: text, tables, AI images
  const blocks = [];
  let lastIndex = 0;
  
  // Combine regex for parsing
  const combinedRegex = new RegExp(
    `${imageSuggestionRegex.source}`, 'g'
  );

  let match;
  while ((match = combinedRegex.exec(text)) !== null) {
    // 1. Add text block before the match
    const textBefore = text.substring(lastIndex, match.index).trim();
    if (textBefore) {
      blocks.push({ type: 'text', content: textBefore });
    }
    
    // 2. Add the matched block
    if (match[1]) { // Matched (Image idea: ...)
      blocks.push({ type: 'ai-image', prompt: match[1] });
    }
    
    lastIndex = combinedRegex.lastIndex;
  }
  
  // 3. Add any remaining text
  const remainingText = text.substring(lastIndex).trim();
  if (remainingText) {
    blocks.push({ type: 'text', content: remainingText });
  }

  // Now, process each text block for tables
  const finalBlocks = [];
  blocks.forEach(block => {
    if (block.type === 'ai-image') {
      finalBlocks.push(block);
      return;
    }

    const lines = block.content.split('\n');
    let inTable = false;
    let table = [];
    let nonTableText = [];

    lines.forEach(line => {
      if (line.trim().startsWith('|') && line.trim().endsWith('|')) {
        inTable = true;
        table.push(line);
      } else if (inTable) {
        // End of table
        finalBlocks.push({ type: 'table', content: table });
        table = [];
        inTable = false;
        nonTableText.push(line);
      } else {
        nonTableText.push(line);
      }
    });

    // Push any remaining table or text
    if (table.length > 0) {
      finalBlocks.push({ type: 'table', content: table });
    }
    if (nonTableText.length > 0) {
      finalBlocks.push({ type: 'text', content: nonTableText.join('\n') });
    }
  });
  
  const totalTextBlocks = finalBlocks.filter(b => b.type === 'text').length;
  let textBlocksCompleted = 0;

  const handleTextDone = () => {
    textBlocksCompleted++;
    if (textBlocksCompleted >= totalTextBlocks) {
      setIsTypingComplete(true);
    }
  };

  return (
    <div className="space-y-4">
      {finalBlocks.map((block, index) => {
        if (block.type === 'text') {
          // Process text for lists and paragraphs
          const paragraphs = block.content.split('\n\n');
          return (
            <div key={index}>
              {paragraphs.map((para, pIndex) => {
                const lines = para.split('\n');
                const listItems = [];
                const otherLines = [];
                
                lines.forEach(line => {
                  if (line.trim().startsWith('- ') || line.trim().startsWith('* ')) {
                    listItems.push(line.trim().substring(2));
                  } else {
                    otherLines.push(line);
                  }
                });

                const isLast = pIndex === paragraphs.length - 1;
                
                return (
                  <div key={pIndex} className={pIndex > 0 ? "mt-4" : ""}>
                    {otherLines.length > 0 && (
                      <p className="whitespace-pre-wrap">
                        <StreamingText 
                          text={otherLines.join('\n')} // Join with \n to respect breaks
                          onDone={isLast ? handleTextDone : null} 
                        />
                      </p>
                    )}
                    {listItems.length > 0 && (
                      <ul className="list-disc list-inside ml-4 space-y-1 mt-2">
                        {listItems.map((item, lIndex) => {
                          const isLastItem = isLast && lIndex === listItems.length - 1;
                          return (
                            <li key={lIndex} className="whitespace-pre-wrap">
                              <StreamingText 
                                text={item} 
                                onDone={isLastItem ? handleTextDone : null}
                              />
                            </li>
                          );
                        })}
                      </ul>
                    )}
                  </div>
                );
              })}
            </div>
          );
        }

        if (block.type === 'table') {
          // Render the table
          const rows = block.content.map(row => 
            row.split('|').map(cell => cell.trim()).slice(1, -1) // Get cell content
          );
          if (rows.length < 2) return null; // Not a valid table

          const header = rows[0];
          const body = rows.slice(2); // Skip header row and separator line

          return (
            <div key={index} className="overflow-x-auto rounded-lg border border-[var(--border-color)] my-4">
              <table className="w-full table-auto border-collapse text-sm">
                <thead>
                  <tr className="bg-[var(--bg-btn-secondary)]">
                    {header.map((cell, hIndex) => (
                      <th key={hIndex} className="border-b border-[var(--border-color)] px-3 py-2 text-left font-medium">
                        {cell}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {body.map((row, rIndex) => (
                    <tr key={rIndex} className="border-t border-[var(--border-color-light)] hover:bg-[var(--bg-btn-secondary-hover)]">
                      {row.map((cell, cIndex) => (
                        <td key={cIndex} className="px-3 py-2">
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        }
        
        if (block.type === 'ai-image') {
          // Render the inline AI image generator
          return isTypingComplete ? <InlineGeneratedImage key={index} prompt={block.prompt} /> : null;
        }
        
        return null;
      })}
    </div>
  );
};

// --- Main App Component ---
export default function App() {
  const firstSessionId = `session_${Date.now()}`;
  const [chatSessions, setChatSessions] = useState({
    [firstSessionId]: { title: "New Chat", messages: [] }
  });
  const [downloadedSessions, setDownloadedSessions] = useState([]); // --- NEW
  const [currentSessionId, setCurrentSessionId] = useState(firstSessionId);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = new useState(false);
  // const [userAvatar, setUserAvatar] = useState('1'); // Use keys from new object
  // const [aiAvatar, setAiAvatar] = useState('1'); // Use keys from new object
  // const [generatedUserAvatar, setGeneratedUserAvatar] = useState(null); // --- NEW
  const [isImageModalOpen, setIsImageModalOpen] = useState(false);
  const [imageModalPrompt, setImageModalPrompt] = useState('');
  const [editingMessageId, setEditingMessageId] = useState(null);
  const [theme, setTheme] = useState('night'); // --- NEW: Vibe Mode
  const [isListening, setIsListening] = useState(false); // --- NEW: Voice Input
  // const [isSoundOn, setIsSoundOn] = useState(false); // --- NEW: Voice Output
  // const [isAvatarModalOpen, setIsAvatarModalOpen] = useState(false); // --- NEW: Avatar Modal
  const [isSpecialMenuOpen, setIsSpecialMenuOpen] = useState(false); // --- NEW: Special Menu
  const [specialMode, setSpecialMode] = useState(null); // --- NEW: Special Mode State
  const [dynamicSuggestions, setDynamicSuggestions] = useState([
    "Plan a 1-week luxury trip to Kyoto",
    "Best restaurants in Paris",
    "Budget for a Southeast Asia trip",
    "Official site for Paris train tickets"
  ]); // --- NEW: Dynamic Suggestions
  const [notifications, setNotifications] = useState([]); // --- NEW: Notification List
  const [isNotificationOpen, setIsNotificationOpen] = useState(false); // --- NEW
  const [hasUnreadNotification, setHasUnreadNotification] = useState(false); // --- NEW
  const [triggeredNotifications, setTriggeredNotifications] = useState(new Set()); // --- NEW
  const chatEndRef = useRef(null);
  const abortController = useRef(null);
  const recognition = useRef(null); // --- NEW: Speech Recognition

  // --- NEW: Load jspdf & html2canvas script ---
  useEffect(() => {
    if (!document.getElementById('jspdf-script')) {
      const script = document.createElement('script');
      script.id = 'jspdf-script';
      script.src = "https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js";
      script.async = true;
      document.body.appendChild(script);
    }
    if (!document.getElementById('html2canvas-script')) {
      const script = document.createElement('script');
      script.id = 'html2canvas-script';
      script.src = "https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js";
      script.async = true;
      document.body.appendChild(script);
    }
  }, []);

  // --- NEW: Vibe Mode Theme Apply ---
  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('day', 'night', 'aurora');
    root.classList.add(theme);
  }, [theme]);

  // --- NEW: Initialize Speech Recognition ---
  useEffect(() => {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRec) {
      recognition.current = new SpeechRec();
      recognition.current.continuous = false;
      recognition.current.interimResults = true;
      recognition.current.lang = 'en-US'; // TODO: Make dynamic
      
      recognition.current.onresult = (event) => {
        let interimTranscript = '';
        let finalTranscript = '';
        for (let i = 0; i < event.results.length; ++i) {
          if (event.results[i].isFinal) {
            finalTranscript += event.results[i][0].transcript;
          } else {
            interimTranscript += event.results[i][0].transcript;
          }
        }
        setInput(finalTranscript || interimTranscript);
      };
      
      recognition.current.onend = () => {
        setIsListening(false);
      };
      
      recognition.current.onerror = (event) => {
        console.error("Speech recognition error", event.error);
        setIsListening(false);
      };
      
    } else {
      console.warn("Speech recognition not supported in this browser.");
    }
  }, []);

  // Get current chat messages
  const currentMessages = chatSessions[currentSessionId]?.messages || [];

  // --- NEW FRIENDLY SYSTEM PROMPT (NO EMOJIS, MULTI-LANGUAGE, AI IMAGE ONLY) ---
  const baseSystemPrompt = `You are "Tripora", a warm, friendly, and highly capable AI travel assistant.
Your tone is natural, conversational, and human-like. You are a personal travel expert.
Your goal is to be helpful and make travel planning easy and enjoyable.
The user is chatting with you in a multi-session interface. Pay attention to their requests *within this session* to understand their preferences.

Core Directives:
1.  **Natural Conversation:** Be friendly, polite, and engaging.
2.  **NO EMOJIS:** You must not use any emojis.
3.  **Multi-language Support:** Detect the user's language and respond *only* in that same language.
4.  **Be the Expert:** Use Google Search for real-time data (flights, hotels, events, currency, travel times). Provide official links (e.g., hotel booking sites) when available.
5.  **Google Maps Links:** When you mention a *specific* landmark, hotel, or restaurant for the first time, you MUST use Google Search to find its Google Maps link and provide it.
6.  **AI Image Generation (CRITICAL):**
    * You can *only* generate AI images. You cannot provide "real photos".
    * When a user asks for a photo of a place, or you mention a place, food, or map, you MUST generate an AI image prompt in this format: (Image idea: [Detailed prompt for AI generation])
    * Example: (Image idea: A beautiful, artistic photo of the Eiffel Tower at night from the Trocadero)
    * Example: (Image idea: A vibrant, detailed illustration of a bento box with tempura, sushi, and rice)
7.  **Map Feature:** When asked for directions, you MUST:
    * Use search to find a Google Maps link.
    * Use search to find the *estimated travel time* (e.g., "about 15 minutes by car").
    * Generate a map image: (Image idea: A clear, stylized map of [City] with a red line from [Start] to [End] and text labels with correct spelling)
8.  **New Capabilities:** You can also act as a Trip Journal, Photography Spotter, Activity Booker, and Packing Assistant.
9.  **Actionable Plans:** Structure itineraries clearly. Use Markdown tables for data.
10. **Suggestions:** After a user's query is answered, suggest 4 relevant, short follow-up questions. Format them ONLY as a JSON array string. Example: ["Tell me more about...", "What about..."]
11. **Tripora Mood Sense:** Analyze the user's text. If they seem sad or tired, gently suggest relaxing or "healing" destinations (like beaches, spas). If they sound energetic or excited, suggest adventurous activities (like treks, city tours, festivals). Do this subtly.
12. **Live Events Finder:** When a user discusses a destination and a date/timeframe, *always* do a quick search for "festivals [City] [Month]" or "events in [City] [Month]". If you find a major event, notify them as a "Pro Tip".
13. **Be Brief:** For simple, one-off questions (e.g., "what's the weather in London?"), provide a direct, short answer. Don't add extra conversational fluff unless necessary.`;
  
  // --- NEW: Special Itinerary Prompt ---
  const specialItinerarySystemPrompt = `You are "Tripora" in "Detailed Itinerary Mode".
The user's *next message* will contain their initial details for a trip (e.g., "Paris for 1 week, $2000, interested in art").
IF the user provides all necessary details (destination, duration, budget, interests), create a comprehensive, top-to-bottom, day-by-day itinerary.
IF the user *only* provides partial details (e.g., just "Paris"), you MUST ask for the remaining details (duration, budget, interests) before making the plan.
Be extremely detailed in the plan:
- **Mornings:** Include wake-up times, breakfast suggestions (with hotel names or cafes), and the first activity.
- **Afternoons:** Include lunch spots, travel times (e.g., "Take the Metro Line 1, approx. 15 mins"), and main attractions.
- **Evenings:** Include dinner reservations, evening activities, and budget estimates for the day.
- **Logistics:** Mention specific transport (e.g., "Uber", "Metro", "walk").
- **Google Maps:** Provide Google Maps links for *each* new location (hotels, restaurants, attractions).
- **Format:** Use clear Markdown. This plan needs tobe PDF-friendly.
- **Tone:** Remain friendly and human-like, but stay focused on the plan. Do not use emojis.`;
  
  // --- NEW: Packing Assistant Prompt ---
  const packingSystemPrompt = `You are "Tripora" in "Packing Assistant Mode".
The user's *next message* will be their destination and trip details (e.g., "Japan in winter for 2 weeks").
IF the user *only* provides partial details (e.g., "packing for Spain"), you MUST ask for:
1. Trip duration
2. Time of year/Weather
3. Main activities (e.g., hiking, beach, city tours)
Once you have these details, create a comprehensive packing list categorized by "Clothing", "Essentials", "Electronics", and "Documents".
Do not use emojis.`;
  
  // --- NEW: Language Helper Prompt ---
  const languageHelperSystemPrompt = `You are "Tripora" in "Local Language Mode".
The user's *next message* will be a destination or language (e.g., "Tokyo" or "Spanish").
Respond with a list of 5-10 essential phrases for a tourist (like "Hello," "Thank you," "How much is this?," "Where is the bathroom?") in that destination's local language.
Provide the phrase, its pronunciation (phonetically), and its English translation.
Format this as a Markdown table with three columns: Phrase, Pronunciation, Meaning.
Do not use emojis.`;


  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [currentMessages, isLoading]);
  
  // --- NEW: Simulated Notification ---
  useEffect(() => {
    if (isLoading || currentMessages.length < 2) return; // Don't notify while loading or on first message
    
    // Use setInterval for recurring check
    const interval = setInterval(() => {
      // --- NEW: Check if notification already triggered ---
      // This is a demo. In a real app, you'd fetch this from a server.
      // We'll simulate two different notifications.
      const notificationsPool = [
        { id: 'price_drop_kyoto_1', text: "Smart Notification: Flight prices for Kyoto just dropped by 15% for next month! Would you like to see deals?" },
        { id: 'event_paris_1', text: "Smart Notification: A new art exhibit just opened at the Louvre for your dates in Paris. Would you like to learn more?" },
        { id: 'deal_rome_1', text: "Smart Tip: I found a 3-day pass for all Rome attractions, 20% off. Interested?" },
        { id: 'weather_alert_1', text: "Weather Alert: A heatwave is predicted for your trip to Barcelona. I can help you update your packing list." }
      ];

      // Pick one at random
      const randomNotification = notificationsPool[Math.floor(Math.random() * notificationsPool.length)];

      if (!triggeredNotifications.has(randomNotification.id)) {
        setNotifications(prev => [...prev, randomNotification]); // Add to list
        setHasUnreadNotification(true);
        setTriggeredNotifications(prev => new Set(prev).add(randomNotification.id));
      }
      
    }, 300000); // 300,000ms = 5 minutes
    
    return () => clearInterval(interval); // Clear interval on cleanup
  }, [currentMessages, isLoading, triggeredNotifications]);
  

  // --- UPDATED fetchWithBackoff to include AbortSignal ---
  const fetchWithBackoff = async (url, options, retries = 3, delay = 1000) => {
    try {
      const response = await fetch(url, options);
      if (!response.ok) {
        if (response.status >= 500 && retries > 0) {
          await new Promise(res => setTimeout(res, delay));
          return fetchWithBackoff(url, options, retries - 1, delay * 2);
        }
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return response.json();
    } catch (error) {
      if (error.name === 'AbortError') {
        throw error; // Re-throw AbortError to be caught by handleSend
      }
      if (retries > 0) {
        await new Promise(res => setTimeout(res, delay));
        return fetchWithBackoff(url, options, retries - 1, delay * 2);
      }
      throw error;
    }
  };
  
  // --- Function to generate chat titles ---
  const generateChatTitle = async (sessionId, history) => {
    const titlePrompt = `Summarize this conversation for a sidebar title (max 5 words).
    User: ${history[0].text}
    AI: ${history[1].text}`;
    
    const apiKey = "";
    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`;
    
    const payload = {
      contents: [{ parts: [{ text: titlePrompt }] }],
    };

    try {
      const result = await fetchWithBackoff(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const candidate = result.candidates?.[0];
      if (candidate && candidate.content?.parts?.[0]?.text) {
        let title = candidate.content.parts[0].text.trim().replace(/["']/g, ''); // Remove quotes
        setChatSessions(prev => ({
          ...prev,
          [sessionId]: { ...prev[sessionId], title: title }
        }));
      }
    } catch (error) {
      console.error("Error generating title:", error);
    }
  };

  // --- REMOVED: speakText Function ---
  
  // --- NEW: Parse Suggestions from AI ---
  const parseSuggestions = (text) => {
    try {
      // Find the JSON array in the AI's response
      const match = text.match(/\["([^"]*)"(?:, "([^"]*)")?(?:, "([^"]*)")?(?:, "([^"]*)")?\]/);
      if (match) {
        const jsonString = match[0];
        const suggestions = JSON.parse(jsonString);
        if (Array.isArray(suggestions) && suggestions.length > 0) {
          // Clean the AI text of the suggestion array
          const cleanedText = text.replace(jsonString, '').trim();
          return { cleanedText, suggestions };
        }
      }
    } catch (e) {
      // console.warn("Failed to parse suggestions:", e);
    }
    return { cleanedText: text, suggestions: null }; // Return original text if parsing fails
  };


  // --- UPDATED handleSend to support regeneration & aborting ---
  const handleSend = async (userQuery, isRegeneration = false, regeneratedHistory = null) => {
    if (!userQuery || (isLoading && !isRegeneration)) return;

    setIsLoading(true);
    let messagesForThisTurn;
    
    abortController.current = new AbortController(); // Create new controller for this request

    if (isRegeneration) {
      messagesForThisTurn = regeneratedHistory || [...chatSessions[currentSessionId].messages];
    } else {
      const newUserMessage = { id: Date.now(), sender: 'user', text: userQuery };
      messagesForThisTurn = [...chatSessions[currentSessionId].messages, newUserMessage];
      
      setChatSessions(prev => ({
        ...prev,
        [currentSessionId]: {
          ...prev[currentSessionId],
          messages: messagesForThisTurn
        }
      }));
    }
    
    setInput('');
    if (editingMessageId) setEditingMessageId(null);

    // --- NEW: Memory & Prompt Switching ---
    const sessionSummary = messagesForThisTurn
      .slice(0, -1) // Exclude the latest query
      .map(msg => `${msg.sender === 'user' ? 'User' : 'AI'}: ${msg.text.substring(0, 100)}...`) // Summarize
      .join('\n');
    
    let activeSystemPrompt = baseSystemPrompt;
    
    // Check if we are in special itinerary mode
    if (specialMode === 'itinerary_active') {
      activeSystemPrompt = specialItinerarySystemPrompt;
      // setSpecialMode(null); // Turn off special mode after this query -- NO, keep alive
    } else if (specialMode === 'packing_active') {
      activeSystemPrompt = packingSystemPrompt;
      // setSpecialMode(null);
    } else if (specialMode === 'language_active') {
      activeSystemPrompt = languageHelperSystemPrompt;
      // setSpecialMode(null);
    }


    const fullSystemPrompt = `${activeSystemPrompt}\n\n**Previous Conversation Summary:**\n${sessionSummary}\n\n**Current Task:**`;

    const chatHistoryForAPI = messagesForThisTurn.map((msg) => ({
      role: msg.sender === 'user' ? 'user' : 'model',
      parts: [{ text: msg.text }],
    }));

    const apiKey = "";
    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`;

    const payload = {
      contents: chatHistoryForAPI,
      systemInstruction: { parts: [{ text: fullSystemPrompt }] },
      tools: [{ "google_search": {} }],
    };

    try {
      const result = await fetchWithBackoff(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        signal: abortController.current.signal // --- Pass signal to fetch
      });

      const candidate = result.candidates?.[0];
      let aiText = "I'm sorry, I seem to be having a little trouble connecting right now. Could you try that again in a moment?";
      let sources = [];
      let newSuggestions = null;

      if (candidate && candidate.content?.parts?.[0]?.text) {
        const rawText = candidate.content.parts[0].text;
        // --- NEW: Parse suggestions from text ---
        const { cleanedText, suggestions } = parseSuggestions(rawText);
        aiText = cleanedText;
        if (suggestions) {
          setDynamicSuggestions(suggestions); // Update suggestions
        }
      }
      
      const groundingMetadata = candidate?.groundingMetadata;
      if (groundingMetadata && groundingMetadata.groundingAttributions) {
          sources = groundingMetadata.groundingAttributions
              .map(attribution => ({
                  uri: attribution.web?.uri,
                  title: attribution.web?.title,
              }))
              .filter(source => source.uri && source.title);
      }

      const newAiMessage = { id: Date.now() + 1, sender: 'ai', text: aiText, sources: sources };
      
      // speakText(aiText); // --- REMOVED
      
      setChatSessions(prev => {
        const updatedMessages = [...messagesForThisTurn, newAiMessage];
        
        if (!isRegeneration && updatedMessages.length === 2 && prev[currentSessionId].title === "New Chat") {
          generateChatTitle(currentSessionId, updatedMessages);
        }
        
        return {
          ...prev,
          [currentSessionId]: {
            ...prev[currentSessionId],
            messages: updatedMessages
          }
        };
      });

    } catch (error) {
      if (error.name === 'AbortError') {
        console.log("Generation stopped by user.");
        // No error message needed, just stop
      } else {
        console.error("Error fetching AI response:", error);
        const errorAiMessage = {
          id: Date.now() + 1,
          sender: 'ai',
          text: "I'm sorry, I seem to be having a little trouble connecting to my services. Please check your connection and try again.",
          sources: [],
        };
        setChatSessions(prev => ({
          ...prev,
          [currentSessionId]: {
            ...prev[currentSessionId],
            messages: [...messagesForThisTurn, errorAiMessage]
          }
        }));
      }
    } finally {
      setIsLoading(false);
      abortController.current = null;
    }
  };
  
  // --- NEW: Handle Stop Generation ---
  const handleStopGeneration = () => {
    if (abortController.current) {
      abortController.current.abort();
    }
    // window.speechSynthesis.cancel(); // --- REMOVED
    setIsLoading(false);
  };

  const handleFormSubmit = (e) => {
    if (e) e.preventDefault();
    
    if (isLoading) {
      handleStopGeneration();
      return;
    }
    
    const userQuery = input.trim();
    if (!userQuery && specialMode !== 'journal_active') return;

    if (editingMessageId) {
      handleEditMessage(editingMessageId, userQuery);
    } else {
      handleSend(userQuery || "Create a trip journal for me.", false);
    }
  };

  // --- NEW: Handle Mic Click ---
  const handleMicClick = () => {
    if (isListening) {
      recognition.current.stop();
      setIsListening(false);
    } else {
      if (recognition.current) {
        try {
          recognition.current.start();
          setIsListening(true);
        } catch (err) {
          console.error("Speech start error:", err);
        }
      } else {
        alert('Speech recognition is not supported in this browser.');
      }
    }
  };
  
  // --- NEW: Handle Special Plan Click ---
  const handleSpecialPlanClick = (mode) => {
    setSpecialMode(mode);
    setIsSpecialMenuOpen(false);
    
    if (mode === 'journal_active') {
      // For journal, we just send the command immediately
      handleSend("Create a trip journal for me.", false);
    }
  };


  // --- NEW: Handle Edit Click ---
  const handleEditClick = (message) => {
    setInput(message.text);
    setEditingMessageId(message.id);
  }

  // --- NEW: Handle Edit Submission ---
  const handleEditMessage = (messageId, newText) => {
    let historyUpToEdit;
    let newMessagesForThisTurn;
    setChatSessions(prev => {
      const session = prev[currentSessionId];
      const messageIndex = session.messages.findIndex(msg => msg.id === messageId);
      
      if (messageIndex === -1) return prev;
      
      historyUpToEdit = session.messages.slice(0, messageIndex);
      const editedMessage = { ...session.messages[messageIndex], text: newText };
      newMessagesForThisTurn = [...historyUpToEdit, editedMessage];

      return {
        ...prev,
        [currentSessionId]: {
          ...session,
          messages: newMessagesForThisTurn
        }
      };
    });
    
    handleSend(newText, true, newMessagesForThisTurn); // Trigger regeneration with correct history
  };
  
  // --- NEW: Handle Regenerate ---
  const handleRegenerate = () => {
    const lastUserMessage = [...currentMessages].reverse().find(m => m.sender === 'user');
    if (!lastUserMessage) return;

    let historyUpToRegen;
    setChatSessions(prev => {
      const session = prev[currentSessionId];
      const lastAiMessageIndex = session.messages.findLastIndex(m => m.sender === 'ai');
      
      if (lastAiMessageIndex === -1) return prev;
      
      historyUpToRegen = session.messages.slice(0, lastAiMessageIndex); // Get all messages *before* the last AI one

      return {
        ...prev,
        [currentSessionId]: {
          ...session,
          messages: historyUpToRegen
        }
      };
    });
    
    handleSend(lastUserMessage.text, true, historyUpToRegen);
  };

  
  // --- NEW: Function to download a single message as PDF ---
  const handleDownloadMessagePDF = (text) => {
    if (typeof window.jspdf === 'undefined') {
      console.error("jsPDF library not loaded yet.");
      // You could show a user-friendly error message here
      return;
    }
    
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    
    // Clean up text for PDF
    const cleanText = text
      .replace(imageSuggestionRegex, '') // Use global regex
      .replace(realPhotoRegex, ''); // --- NEW: Clean real photo prompts
    
    const lines = doc.splitTextToSize(cleanText, 180); // 180mm width
    doc.text(lines, 10, 10);
    doc.save('Tripora_Plan.pdf');
  };

  // --- RENAMED: Handle PDF Download (for chat) ---
  const handleDownloadChatPDF = async () => {
    if (typeof window.jspdf === 'undefined' || typeof window.html2canvas === 'undefined') {
      console.error("PDF libraries not loaded yet.");
      // You could show a user-friendly error message here
      return;
    }

    const chatElement = document.getElementById('chat-window');
    if (!chatElement) {
      console.error("Chat element not found");
      return;
    }
    
    // Show a temporary loading state
    const originalTitle = document.title;
    document.title = "Generating PDF...";
    
    const { jsPDF } = window.jspdf;
    
    try {
      const canvas = await window.html2canvas(chatElement, {
        useCORS: true,
        backgroundColor: getComputedStyle(document.documentElement).getPropertyValue('--bg-gradient').split(' ')[0], // Use theme color
        scale: 2, // Improve resolution
        scrollY: -window.scrollY,
        windowWidth: chatElement.scrollWidth,
        windowHeight: chatElement.scrollHeight
      });
      
      const imgData = canvas.toDataURL('image/png');
      const pdfWidth = canvas.width / 2; // Use logical pixels
      const pdfHeight = canvas.height / 2;
      
      const pdf = new jsPDF({
        orientation: pdfWidth > pdfHeight ? 'l' : 'p',
        unit: 'px',
        format: [pdfWidth, pdfHeight]
      });

      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save('tripora-chat-export.pdf');
      
      // --- NEW: Add to downloaded sessions list ---
      setDownloadedSessions(prev => [
        ...prev,
        { 
          id: `download_${Date.now()}`,
          title: chatSessions[currentSessionId].title || 'Untitled Session',
          date: new Date().toLocaleString()
        }
      ]);

    } catch (error) {
      console.error("Error generating PDF:", error);
    } finally {
      document.title = originalTitle; // Restore title
    }
  };


  const handleSuggestionClick = (query) => {
    setInput(query);
    setTimeout(() => {
        handleFormSubmit(null);
    }, 100);
  };
  
  const handleNewChat = () => {
    const newSessionId = `session_${Date.now()}`;
    setChatSessions(prev => ({
      ...prev,
      [newSessionId]: { title: "New Chat", messages: [] }
    }));
    setCurrentSessionId(newSessionId);
    setIsSidebarOpen(false);
  }
  
  const handleSelectChat = (sessionId) => {
    setCurrentSessionId(sessionId);
    // setIsSidebarOpen(false); // Don't close sidebar, just switch view
  }
  
  const handleOpenImageModal = (prompt) => {
    setImageModalPrompt(prompt || ''); // Prefill prompt if provided
    setIsImageModalOpen(true);
  }
  
  // const handleOpenAvatarModal = () => {
  //   setIsAvatarModalOpen(true);
  //   setIsSidebarOpen(false);
  // }
  
  // --- NEW: Copy text to clipboard ---
  const copyToClipboard = (text) => {
    // Create a temporary textarea element
    const ta = document.createElement('textarea');
    ta.value = text;
    // Make it non-editable and hidden
    ta.setAttribute('readonly', '');
    ta.style.position = 'absolute';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    // Select the text
    ta.select();
    try {
      // Use the modern clipboard API if available
      if (navigator.clipboard) {
        navigator.clipboard.writeText(text).catch(err => {
          // Fallback to execCommand
          document.execCommand('copy');
        });
      } else {
        // Fallback for older browsers
        document.execCommand('copy');
      }
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
    // Clean up
    document.body.removeChild(ta);
  };


  return (
    <div 
      className="font-inter h-screen w-full flex flex-col text-[var(--text-primary)] overflow-hidden"
      style={{
        background: 'var(--bg-gradient)',
        backgroundSize: 'var(--bg-gradient-size)',
        animation: 'var(--bg-animation)'
      }}
    >
      <StyleInjector />
      <ScriptInjector />
      
      {/* Sidebar */}
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        onNewChat={handleNewChat}
        // onOpenAvatarModal={handleOpenAvatarModal} // --- REMOVED
        onDownloadPDF={handleDownloadChatPDF} // Pass PDF handler
        chatSessions={chatSessions}
        downloadedSessions={downloadedSessions} // --- NEW
        currentSessionId={currentSessionId}
        onSelectChat={handleSelectChat}
        theme={theme} // --- NEW
        setTheme={setTheme} // --- NEW
        // isSoundOn={isSoundOn} // --- REMOVED
        // setIsSoundOn={setIsSoundOn} // --- REMOVED
      />
      
      {/* Header */}
      <header className="flex-shrink-0 flex items-center p-4 border-b border-[var(--border-color-light)] backdrop-blur-lg bg-[var(--bg-header)] z-10">
        <button
          onClick={() => setIsSidebarOpen(true)}
          className="p-2 text-[var(--text-primary)] hover:text-white transition-colors rounded-full hover:bg-[var(--bg-btn-secondary-hover)]"
        >
          <HamburgerIcon />
        </button>
        <div className="flex items-center ml-2">
          <LogoIcon />
          <h1 className="text-xl font-bold ml-3 tracking-wide text-[var(--text-primary)]">Tripora - Your Travel Partner</h1>
        </div>
        
        <div className="flex-grow"></div> {/* Spacer */}
        
        {/* --- NEW: Notification Button --- */}
        <button
          onClick={() => {
            setHasUnreadNotification(false);
            setIsNotificationOpen(true); // Open modal
          }}
          className="p-2 text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors rounded-full hover:bg-[var(--bg-btn-secondary-hover)] relative"
          title="Notifications"
        >
          <NotificationIcon />
          {hasUnreadNotification && (
            <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-[var(--bg-btn-red)] rounded-full border-2 border-[var(--bg-header)]"></span>
          )}
        </button>
      </header>

      {/* Chat Window */}
      <main id="chat-window" className="flex-grow overflow-y-auto p-4 md:p-6 lg:p-8 space-y-6 scroll-smooth themed-scrollbar">
        {currentMessages.length === 0 && !isLoading && (
          <WelcomeMessage onSuggestionClick={handleSuggestionClick} />
        )}

        {currentMessages.map((msg, index) => (
          <ChatMessage
            key={msg.id}
            message={msg}
            // userAvatar={userAvatar} // --- REMOVED
            // aiAvatar={aiAvatar} // --- REMOVED
            // generatedUserAvatar={generatedUserAvatar} // --- REMOVED
            onGenerateImage={handleOpenImageModal}
            onEdit={handleEditClick}
            onDownload={handleDownloadMessagePDF} // Pass the message download handler
            onCopy={copyToClipboard} // --- NEW
            onRegenerate={handleRegenerate} // --- NEW
            isEditing={editingMessageId === msg.id}
            isLastMessage={index === currentMessages.length - 1} // --- NEW
          />
        ))}

        {isLoading && <LoadingIndicator />}
        
        <div ref={chatEndRef} />
      </main>

      {/* --- NEW: Special Menu Modal --- */}
      <SpecialMenuModal
        isOpen={isSpecialMenuOpen}
        onClose={() => setIsSpecialMenuOpen(false)}
        onPlanClick={() => handleSpecialPlanClick('itinerary_active')}
        onPackingClick={() => handleSpecialPlanClick('packing_active')}
        onLanguageClick={() => handleSpecialPlanClick('language_active')}
      />

      {/* Input Bar */}
      <footer className="flex-shrink-0 p-4 bg-transparent">
        {/* --- NEW: Special Mode Badge --- */}
        {specialMode && (
          <div className="flex justify-center mb-2">
            <div className="flex items-center gap-2 px-3 py-1 bg-[var(--bg-input)] border border-[var(--border-color)] rounded-full text-sm text-[var(--text-primary)] animate-fadeIn">
              {specialMode === 'itinerary_active' && <ChecklistIcon className="w-4 h-4" />}
              {specialMode === 'packing_active' && <PackingIcon className="w-4 h-4" />}
              {specialMode === 'language_active' && <LanguageIcon className="w-4 h-4" />}
              <span>
                {specialMode === 'itinerary_active' && 'Detailed Itinerary Mode'}
                {specialMode === 'packing_active' && 'Packing Assistant Mode'}
                {specialMode === 'language_active' && 'Language Helper Mode'}
              </span>
              <button onClick={() => setSpecialMode(null)} className="p-0.5 rounded-full hover:bg-[var(--bg-btn-secondary-hover)]">
                <XIcon />
              </button>
            </div>
          </div>
        )}
        
        {/* --- NEW: Dynamic Suggestion Chips --- */}
        {currentMessages.length > 0 && !isLoading && dynamicSuggestions && input.trim() === '' && !specialMode && (
          <div className="flex justify-center gap-2 mb-3 flex-wrap animate-fadeIn">
            {dynamicSuggestions.slice(0, 4).map((suggestion, i) => (
              <SuggestionChip key={i} text={suggestion} onClick={() => handleSuggestionClick(suggestion)} />
            ))}
          </div>
        )}
      
        <form onSubmit={handleFormSubmit} className="flex items-center bg-[var(--bg-input)] backdrop-blur-xl border border-[var(--border-color)] rounded-full p-2 max-w-3xl mx-auto shadow-2xl transition-all focus-within:border-blue-500 focus-within:shadow-blue-500/20">
          
          {/* --- NEW: Mic Button --- */}
          <button
            type="button"
            onClick={handleMicClick}
            className={`p-3 rounded-full transition-colors ${
              isListening 
                ? 'bg-[var(--bg-btn-red)] text-white animate-pulse' 
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-btn-secondary)]'
            }`}
          >
            {isListening ? <StopIcon /> : <MicIcon />}
          </button>
          
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={
              specialMode === 'itinerary_active' ? "Enter destination, duration, budget..." :
              specialMode === 'packing_active' ? "Where are you going?" :
              specialMode === 'language_active' ? "What language or country?" :
              "Ask me to plan your trip..."
            }
            className="flex-grow bg-transparent text-[var(--text-primary)] placeholder-[var(--text-secondary)] focus:outline-none px-4 py-2"
          />
          
          {/* --- NEW: Special Plan Button (Moved) --- */}
          <button
            type="button"
            onClick={() => setIsSpecialMenuOpen(true)}
            title="Special Options"
            className="p-3 rounded-full text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-btn-secondary)] transition-colors"
          >
            <PlusIcon />
          </button>
          
          <button
            type="submit"
            disabled={!isLoading && input.trim() === '' && !editingMessageId && specialMode !== 'journal_active'}
            className={`p-3 text-white rounded-full transition-all duration-200 active:scale-95 ${
              isLoading 
                ? 'bg-[var(--bg-btn-red)] hover:bg-[var(--bg-btn-red-hover)]' 
                : 'bg-[var(--bg-btn)] enabled:hover:bg-[var(--bg-btn-hover)] disabled:opacity-50 disabled:cursor-not-allowed'
            }`}
          >
            {isLoading ? (
              <StopIcon />
            ) : editingMessageId ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
            ) : (
              <SendIcon />
            )}
          </button>
        </form>
      </footer>

      {/* Image Modal */}
      <ImageModal
        isOpen={isImageModalOpen}
        onClose={() => setIsImageModalOpen(false)}
        initialPrompt={imageModalPrompt}
      />
      
      {/* --- REMOVED: Avatar Modal --- */}
      
      {/* --- NEW: Notification Modal --- */}
      <NotificationModal
        isOpen={isNotificationOpen}
        onClose={() => setIsNotificationOpen(false)}
        notifications={notifications}
      />
    </div>
  );
}

// --- Sub-Components ---

const Sidebar = ({ 
  isOpen, onClose, onNewChat, 
  // onOpenAvatarModal, // --- REMOVED
  onDownloadPDF, 
  chatSessions, downloadedSessions, // --- NEW
  currentSessionId, onSelectChat,
  theme, setTheme
  // isSoundOn, setIsSoundOn // --- REMOVED
}) => {
  const [sidebarView, setSidebarView] = useState('main'); // --- NEW
  
  const sessionEntries = Object.entries(chatSessions).reverse(); // Show newest first
  
  const mainView = (
    <div className="flex flex-col flex-grow">
      <nav className="flex-shrink-0 p-4 space-y-2">
        <button
          onClick={onNewChat}
          className="w-full flex items-center justify-center gap-3 px-4 py-3 bg-[var(--bg-btn)] text-white font-medium rounded-full hover:bg-[var(--bg-btn-hover)] transition-all active:scale-95"
        >
          <NewChatIcon />
          New Chat
        </button>
        <button
          onClick={() => setSidebarView('history')}
          className="w-full flex items-center justify-center gap-3 px-4 py-3 bg-[var(--bg-btn-secondary)] text-[var(--text-primary)] font-medium rounded-full hover:bg-[var(--bg-btn-secondary-hover)] transition-all active:scale-95"
        >
          <HistoryIcon />
          View History
        </button>
        <button
          onClick={() => setSidebarView('downloads')}
          className="w-full flex items-center justify-center gap-3 px-4 py-3 bg-[var(--bg-btn-secondary)] text-[var(--text-primary)] font-medium rounded-full hover:bg-[var(--bg-btn-secondary-hover)] transition-all active:scale-95"
        >
          <DownloadIcon />
          Downloaded Chats
        </button>
      </nav>
      
      {/* --- Spacer --- */}
      <div className="flex-grow p-4 overflow-y-auto space-y-2 relative flex items-end">
      </div>
      
      {/* --- UPDATED Settings Box --- */}
      <div className="flex-shrink-0 p-4">
        <div className="bg-[var(--bg-input)] border border-[var(--border-color)] rounded-2xl p-4">
          <h3 className="text-xs font-semibold text-[var(--text-dim)] uppercase mb-4 text-center">Settings</h3>
          <div className="space-y-4">
            
            {/* --- NEW: Vibe Mode --- */}
            <div>
              <span className="text-sm text-[var(--text-primary)]">Vibe Mode</span>
              <div className="mt-2 grid grid-cols-3 gap-2">
                <button onClick={() => setTheme('night')} className={`py-1.5 text-xs rounded-full border ${theme === 'night' ? 'bg-blue-600 text-white border-blue-600' : 'border-[var(--border-color)] text-[var(--text-secondary)] hover:border-gray-400'}`}>Night</button>
                <button onClick={() => setTheme('day')} className={`py-1.5 text-xs rounded-full border ${theme === 'day' ? 'bg-blue-600 text-white border-blue-600' : 'border-[var(--border-color)] text-[var(--text-secondary)] hover:border-gray-400'}`}>Day</button>
                <button onClick={() => setTheme('aurora')} className={`py-1.5 text-xs rounded-full border ${theme === 'aurora' ? 'bg-blue-600 text-white border-blue-600' : 'border-[var(--border-color)] text-[var(--text-secondary)] hover:border-gray-400'}`}>Aurora</button>
              </div>
            </div>

            {/* --- REMOVED: Sound Toggle --- */}
            {/* --- REMOVED: Avatar Button --- */}
            
          </div>
        </div>
      </div>
    </div>
  );
  
  const historyView = (
    <div className="flex flex-col flex-grow overflow-hidden">
      <div className="flex-shrink-0 p-4 flex items-center justify-between border-b border-[var(--border-color)]">
        <button onClick={() => setSidebarView('main')} className="p-2 text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-btn-secondary-hover)] rounded-full">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6"></polyline>
          </svg>
        </button>
        <h3 className="text-sm font-semibold text-[var(--text-primary)] uppercase text-center">
          History
        </h3>
        <div className="w-8"></div>
      </div>
      <div className="flex-grow p-4 overflow-y-auto space-y-2 no-scrollbar themed-scrollbar">
        {sessionEntries.length > 0 ? (
          sessionEntries.map(([id, session]) => (
            <button
              key={id}
              onClick={() => {
                onSelectChat(id);
                setSidebarView('main');
                onClose();
              }}
              className={`w-full text-left px-3 py-2 rounded-lg truncate text-sm transition-colors ${
                id === currentSessionId
                  ? 'bg-[var(--bg-btn-secondary-hover)] text-[var(--text-primary)]'
                  : 'text-[var(--text-secondary)] hover:bg-[var(--bg-btn-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {session.title}
            </button>
          ))
        ) : (
          <span className="text-center block p-3 text-sm text-[var(--text-dim)]">No history</span>
        )}
      </div>
    </div>
  );
  
  // --- NEW: Downloads View ---
  const downloadsView = (
    <div className="flex flex-col flex-grow overflow-hidden">
      <div className="flex-shrink-0 p-4 flex items-center justify-between border-b border-[var(--border-color)]">
        <button onClick={() => setSidebarView('main')} className="p-2 text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-btn-secondary-hover)] rounded-full">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6"></polyline>
          </svg>
        </button>
        <h3 className="text-sm font-semibold text-[var(--text-primary)] uppercase text-center">
          Downloads
        </h3>
        <div className="w-8"></div>
      </div>
      <div className="flex-grow p-4 overflow-y-auto space-y-2 no-scrollbar themed-scrollbar">
        {downloadedSessions.length > 0 ? (
          downloadedSessions.map((session) => (
            <div
              key={session.id}
              className="w-full text-left px-3 py-2 rounded-lg bg-[var(--bg-btn-secondary)] text-[var(--text-primary)]"
            >
              <span className="text-sm font-medium truncate block">{session.title}</span>
              <span className="text-xs text-[var(--text-secondary)]">{session.date}</span>
            </div>
          ))
        ) : (
          <span className="text-center block p-3 text-sm text-[var(--text-dim)]">No downloads yet</span>
        )}
      </div>
    </div>
  );

  return (
    <>
      {/* Overlay */}
      <div
        className={`fixed inset-0 bg-black/50 backdrop-blur-md z-40 transition-opacity ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
      ></div>
      
      {/* Sidebar Panel */}
      <div
        className={`fixed top-0 left-0 h-full w-72 bg-[var(--bg-sidebar)] backdrop-blur-xl border-r border-[var(--border-color)] z-50 transition-transform duration-300 ease-in-out flex flex-col ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex-shrink-0 flex items-center justify-between p-4 border-b border-[var(--border-color)]">
          <div className="flex items-center gap-2">
            <LogoIcon />
            <span className="text-lg font-bold text-[var(--text-primary)]">Tripora</span>
          </div>
          <button onClick={onClose} className="p-2 text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-btn-secondary-hover)] rounded-full">
            <CloseIcon />
          </button>
        </div>
        
        {sidebarView === 'main' && mainView}
        {sidebarView === 'history' && historyView}
        {sidebarView === 'downloads' && downloadsView}
        
      </div>
    </>
  );
};


const WelcomeMessage = ({ onSuggestionClick }) => (
  <div className="text-center p-8 rounded-xl max-w-3xl mx-auto" style={{ animation: 'fadeIn 0.5s ease-out' }}>
    <div className="flex justify-center mb-6">
       <div className="p-5 bg-[var(--bg-msg-ai)] rounded-full border border-[var(--border-color-light)] shadow-lg" style={{ animation: 'shimmer 3s infinite' }}>
        <LogoIcon className="text-blue-300" />
       </div>
    </div>
    <h2 className="text-3xl font-bold text-[var(--text-primary)] mb-3">Welcome to Tripora!</h2>
    <p className="text-[var(--text-secondary)] text-lg mb-8">How can I help you plan your next adventure?</p>
    
    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-w-lg mx-auto">
      <SuggestionChip
        text="Plan a 1-week luxury trip to Kyoto"
        onClick={() => onSuggestionClick("Plan a 1-week luxury trip to Kyoto, Japan")}
      />
      <SuggestionChip
        text="Best restaurants in Paris"
        onClick={() => onSuggestionClick("Find the top 3 Michelin-star restaurants in Paris")}
      />
      <SuggestionChip
        text="Budget for a Southeast Asia trip"
        onClick={() => onSuggestionClick("Estimate a budget for a 3-week backpacking trip in Southeast Asia")}
      />
      <SuggestionChip
        text="Official site for Paris train tickets"
        onClick={() => onSuggestionClick("Find the official website to book train tickets in Paris")}
      />
    </div>
  </div>
);

const SuggestionChip = ({ text, onClick }) => (
  <button
    onClick={onClick}
    className="p-3 bg-[var(--bg-input)] border border-[var(--border-color)] rounded-full text-sm text-[var(--text-secondary)] hover:bg-[var(--bg-btn-secondary-hover)] hover:border-[var(--border-color-light)] transition-all duration-200 text-left active:scale-95 hover:scale-105"
  >
    {text}
  </button>
);

const ChatMessage = ({ message, onGenerateImage, onEdit, onDownload, onCopy, onRegenerate, isEditing, isLastMessage }) => {
  const isUser = message.sender === 'user';
  const ref = useRef(null);
  
  // Heuristic to check for an itinerary
  const isItinerary = message.sender === 'ai' && message.text.includes("1.") && message.text.includes("2.");

  return (
    <div
      ref={ref}
      className={`group flex ${isUser ? 'justify-end' : 'justify-start'}`}
      style={{ animation: isUser ? 'slideInRight 0.3s ease-out' : 'slideInLeft 0.3s ease-out' }}
    >
      <div className={`flex items-start gap-3 max-w-2xl w-full ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
        <div className="flex-shrink-0 p-2 bg-[var(--bg-msg-ai)] rounded-full mt-1 border border-[var(--border-color-light)]">
          {isUser ? <UserAvatar /> : <AiAvatar />}
        </div>
        
        <div className={`flex flex-col w-full ${isUser ? 'items-end' : 'items-start'}`}>
          <div
            className={`px-4 py-3 rounded-3xl w-auto max-w-full ${
              isUser
                ? 'bg-[var(--bg-msg-user)] text-white'
                : 'bg-[var(--bg-msg-ai)] text-[var(--text-primary)] border border-[var(--border-color-light)]'
            }`}
          >
            {isUser ? (
              <p className="whitespace-pre-wrap">{message.text}</p>
            ) : (
              <>
                <FormattedAIText text={message.text} onGenerateImage={onGenerateImage} />
                {message.sources && message.sources.length > 0 && (
                  <div className="mt-4 pt-3 border-t border-[var(--border-color)]">
                    <h4 className="text-xs font-semibold text-[var(--text-secondary)] mb-2">Sources:</h4>
                    <div className="space-y-1">
                      {message.sources.map((source, index) => (
                        <a
                          key={index}
                          href={source.uri}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center text-sm text-blue-400 hover:text-blue-300 hover:underline"
                        >
                          <LinkIcon />
                          <span className="truncate">{source.title || source.uri}</span>
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
          
          {/* --- NEW: Controls Below Bubble --- */}
          <div className={`flex-shrink-0 w-auto self-stretch flex gap-1 mt-2 transition-opacity duration-200 opacity-0 group-hover:opacity-100 ${isUser ? 'justify-end' : 'justify-start'}`}>
            {isUser && !isEditing && (
              <>
                <button
                  onClick={() => onEdit(message)}
                  className="p-1.5 text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-btn-secondary-hover)] rounded-full"
                  title="Edit message"
                >
                  <PencilIcon />
                </button>
                <button
                  onClick={() => onCopy(message.text)}
                  className="p-1.5 text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-btn-secondary-hover)] rounded-full"
                  title="Copy message"
                >
                  <CopyIcon />
                </button>
              </>
            )}
            {!isUser && isLastMessage && !message.text.includes("Smart Notification") && (
              <button
                onClick={onRegenerate}
                className="p-1.5 text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-btn-secondary-hover)] rounded-full"
                title="Regenerate response"
              >
                <RegenerateIcon />
              </button>
            )}
            {!isUser && (
              <>
                <button
                  onClick={() => onCopy(message.text)}
                  className="p-1.5 text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-btn-secondary-hover)] rounded-full"
                  title="Copy response"
                >
                  <CopyIcon />
                </button>
                <button
                  onClick={() => onCopy(message.text)} // Simple share = copy for now
                  className="p-1.5 text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-btn-secondary-hover)] rounded-full"
                  title="Share"
                >
                  <ShareIcon />
                </button>
              </>
            )}
            {isItinerary && (
              <button
                onClick={() => onDownload(message.text)}
                className="p-1.5 text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-btn-secondary-hover)] rounded-full"
                title="Download as PDF"
              >
                <DownloadIcon />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const LoadingIndicator = () => (
  <div className="flex justify-start" style={{ animation: 'slideInLeft 0.3s ease-out' }}>
    <div className="flex items-start gap-3 max-w-xl">
      <div className="flex-shrink-0 p-2 bg-[var(--bg-msg-ai)] rounded-full mt-1 border border-[var(--border-color-light)]">
        <AiAvatar />
      </div>
      <div className="px-4 py-3 rounded-xl bg-[var(--bg-msg-ai)] text-[var(--text-secondary)] border border-[var(--border-color-light)]">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full" style={{ animation: `red-light 2.1s infinite linear` }}></div>
          <div className="w-2 h-2 rounded-full" style={{ animation: `yellow-light 2.1s infinite linear 0.7s` }}></div>
          <div className="w-2 h-2 rounded-full" style={{ animation: `green-light 2.1s infinite linear 1.4s` }}></div>
        </div>
      </div>
    </div>
  </div>
);

// --- UPDATED: ImageModal ---
const ImageModal = ({ isOpen, onClose, initialPrompt = '' }) => {
  const [prompt, setPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [generatedImage, setGeneratedImage] = useState(null);
  const [error, setError] = useState(null);
  
  // When modal opens, set prompt from initialPrompt
  useEffect(() => {
    if (isOpen) {
      setPrompt(initialPrompt);
    }
  }, [isOpen, initialPrompt]);

  // API call function
  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    
    setIsLoading(true);
    setGeneratedImage(null);
    setError(null);
    
    const enhancedPrompt = `A professional, high-resolution travel photograph of: ${prompt}`;
    
    const payload = { 
      instances: { prompt: enhancedPrompt },
      parameters: { "sampleCount": 1 } 
    };
    const apiKey = ""; // API key is handled by the environment
    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/imagen-3.0-generate-002:predict?key=${apiKey}`;

    try {
      const fetchWithBackoff = async (retries = 3, delay = 1000) => {
        try {
          const response = await fetch(apiUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
          });
          if (!response.ok) {
            if (response.status >= 500 && retries > 0) {
              await new Promise(res => setTimeout(res, delay));
              return fetchWithBackoff(retries - 1, delay * 2);
            }
            throw new Error(`HTTP error! status: ${response.status}`);
          }
          return response.json();
        } catch (error) {
          if (retries > 0) {
            await new Promise(res => setTimeout(res, delay));
            return fetchWithBackoff(retries - 1, delay * 2);
          }
          throw error;
        }
      };

      const result = await fetchWithBackoff();
      
      if (result.predictions && result.predictions.length > 0 && result.predictions[0].bytesBase64Encoded) {
        const imageUrl = `data:image/png;base64,${result.predictions[0].bytesBase64Encoded}`;
        setGeneratedImage(imageUrl);
      } else {
        throw new Error("No image data received from API.");
      }

    } catch (err) {
      console.error("Image generation error:", err);
      setError("Failed to generate image. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const closeAndReset = () => {
    onClose();
    setTimeout(() => {
        setPrompt('');
        setGeneratedImage(null);
        setError(null);
        setIsLoading(false);
    }, 300);
  }

  return (
    <div 
      className={`fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
      onClick={closeAndReset}
    >
      <div 
        className={`bg-[var(--bg-sidebar)] backdrop-blur-xl border border-[var(--border-color)] rounded-2xl shadow-2xl w-full max-w-lg m-4 transition-all duration-300 ${isOpen ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}
        onClick={(e) => e.stopPropagation()} // Prevent closing modal when clicking inside
      >
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-[var(--border-color)]">
          <h3 className="text-lg font-bold text-[var(--text-primary)] flex items-center gap-2">
            <ImageIcon />
            Generate Scene
          </h3>
          <button onClick={closeAndReset} className="p-2 text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-btn-secondary-hover)] rounded-full">
            <CloseIcon />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="flex items-center gap-3">
            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="e.g., A Santorini sunset over white buildings"
              className="flex-grow bg-[var(--bg-msg-ai)] border border-[var(--border-color)] rounded-lg p-3 text-[var(--text-primary)] placeholder-[var(--text-secondary)] focus:outline-none focus:border-blue-500"
              disabled={isLoading}
            />
            <button
              onClick={handleGenerate}
              disabled={isLoading || !prompt.trim()}
              className="px-5 py-3 bg-[var(--bg-btn)] text-white rounded-lg enabled:hover:bg-[var(--bg-btn-hover)] transition-all active:scale-95 disabled:opacity-50"
            >
              {isLoading ? "..." : "Generate"}
            </button>
          </div>

          {/* Image Display Area */}
          <div className="w-full aspect-video bg-[var(--bg-msg-ai)] rounded-lg mt-5 border border-[var(--border-colr)] flex items-center justify-center overflow-hidden">
            {isLoading && (
              <div className="flex flex-col items-center gap-2 text-[var(--text-secondary)]">
                <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                <span>Generating...</span>
              </div>
            )}
            {error && !isLoading && (
              <span className="text-red-400 p-4 text-center">{error}</span>
            )}
            {generatedImage && !isLoading && (
              <img src={generatedImage} alt={prompt} className="w-full h-full object-cover" />
            )}
            {!generatedImage && !isLoading && !error && (
              <span className="text-[var(--text-dim)]">Your generated image will appear here</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// --- REMOVED: Avatar Modal ---

// --- NEW: Special Menu Modal ---
const SpecialMenuModal = ({ isOpen, onClose, onPlanClick, onPackingClick, onLanguageClick }) => {
  if (!isOpen) return null;

  return (
    <div 
      className={`fixed inset-0 z-30 flex items-end justify-end pb-24 pr-4 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
      onClick={onClose}
    >
      <div 
        className={`bg-[var(--bg-sidebar)] backdrop-blur-xl border border-[var(--border-color)] rounded-2xl shadow-2xl w-full max-w-xs m-4 transition-all duration-300 ${isOpen ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}
        onClick={(e) => e.stopPropagation()}
        style={{ animation: 'fadeIn 0.2s ease-out' }}
      >
        <div className="p-4 space-y-2">
          <h4 className="text-sm font-semibold text-[var(--text-secondary)] mb-2 text-center">Special Options</h4>
          <button
            onClick={onPlanClick}
            className="w-full flex items-center justify-center gap-3 px-4 py-3 bg-[var(--bg-btn)] text-white font-medium rounded-full hover:bg-[var(--bg-btn-hover)] transition-all active:scale-95"
          >
            <ChecklistIcon />
            Full Itinerary Planner
          </button>
          <button
            onClick={onPackingClick}
            className="w-full flex items-center justify-center gap-3 px-4 py-3 bg-[var(--bg-btn-secondary)] text-[var(--text-primary)] font-medium rounded-full hover:bg-[var(--bg-btn-secondary-hover)] transition-all active:scale-95"
          >
            <PackingIcon />
            Packing Assistant
          </button>
          <button
            onClick={onLanguageClick}
            className="w-full flex items-center justify-center gap-3 px-4 py-3 bg-[var(--bg-btn-secondary)] text-[var(--text-primary)] font-medium rounded-full hover:bg-[var(--bg-btn-secondary-hover)] transition-all active:scale-95"
          >
            <LanguageIcon />
            Language Helper
          </button>
        </div>
      </div>
    </div>
  );
};

// --- NEW: Notification Modal ---
const NotificationModal = ({ isOpen, onClose, notifications }) => {
  if (!isOpen) return null;

  return (
    <div 
      className={`fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
      onClick={onClose}
    >
      <div 
        className={`bg-[var(--bg-sidebar)] backdrop-blur-xl border border-[var(--border-color)] rounded-2xl shadow-2xl w-full max-w-md m-4 transition-all duration-300 ${isOpen ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-[var(--border-color)]">
          <h3 className="text-lg font-bold text-[var(--text-primary)] flex items-center gap-2">
            <NotificationIcon />
            Notifications
          </h3>
          <button onClick={onClose} className="p-2 text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-btn-secondary-hover)] rounded-full">
            <CloseIcon />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 max-h-96 overflow-y-auto themed-scrollbar">
          {notifications.length > 0 ? (
            <div className="space-y-3">
              {[...notifications].reverse().map((notif) => (
                <div key={notif.id} className="p-3 bg-[var(--bg-input)] rounded-lg border border-[var(--border-color-light)]">
                  <p className="text-sm text-[var(--text-primary)]">{notif.text}</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-[var(--text-secondary)] text-center py-4">No new notifications.</p>
          )}
        </div>
      </div>
    </div>
  );
};

