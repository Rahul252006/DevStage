import { useState, useEffect, useRef } from "react";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Sans:ital,wght@0,300;0,400;0,500;0,600;1,300&family=JetBrains+Mono:wght@400;500&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg: #F5F3EE;
    --surface: #FDFCF9;
    --surface2: #F0EDE6;
    --primary: #1A1A2E;
    --accent: #C8502A;
    --accent2: #4A7C59;
    --text: #1A1A2E;
    --text2: #6B6560;
    --border: #DDD9D0;
    --shadow: rgba(26,26,46,0.08);
    --shadow-lg: rgba(26,26,46,0.15);
  }

  body { font-family: 'DM Sans', sans-serif; background: var(--bg); color: var(--text); }

  .app { min-height: 100vh; }

  /* NAVBAR */
  .nav {
    position: fixed; top: 0; left: 0; right: 0; z-index: 100;
    display: flex; align-items: center; justify-content: space-between;
    padding: 0 48px; height: 64px;
    background: rgba(245,243,238,0.85);
    backdrop-filter: blur(16px);
    border-bottom: 1px solid var(--border);
  }
  .nav-logo {
    font-family: 'Syne', sans-serif; font-weight: 800; font-size: 1.3rem;
    color: var(--text); letter-spacing: -0.03em; cursor: pointer;
    display: flex; align-items: center; gap: 8px;
  }
  .logo-dot { width: 8px; height: 8px; border-radius: 50%; background: var(--accent); display: inline-block; }
  .nav-links { display: flex; align-items: center; gap: 32px; }
  .nav-link {
    font-size: 0.875rem; font-weight: 500; color: var(--text2); cursor: pointer;
    position: relative; transition: color 0.2s;
    background: none; border: none; font-family: inherit;
  }
  .nav-link::after {
    content: ''; position: absolute; bottom: -4px; left: 0; width: 0; height: 1.5px;
    background: var(--accent); transition: width 0.25s ease;
  }
  .nav-link:hover { color: var(--text); }
  .nav-link:hover::after { width: 100%; }
  .nav-link.active { color: var(--text); }
  .nav-link.active::after { width: 100%; background: var(--accent); }
  .btn-nav {
    padding: 8px 20px; border-radius: 8px; font-size: 0.875rem; font-weight: 600;
    cursor: pointer; transition: all 0.2s; font-family: inherit;
    background: var(--primary); color: white; border: 1.5px solid var(--primary);
  }
  .btn-nav:hover { background: var(--accent); border-color: var(--accent); transform: translateY(-1px); }

  /* PAGES */
  .page { padding-top: 64px; min-height: 100vh; animation: fadeIn 0.35s ease; }
  @keyframes fadeIn { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }

  /* LANDING */
  .hero {
    padding: 100px 48px 80px;
    display: grid; grid-template-columns: 1fr 1fr; gap: 80px; align-items: center;
    max-width: 1280px; margin: 0 auto;
  }
  .hero-tag {
    display: inline-flex; align-items: center; gap: 8px;
    padding: 6px 14px; border-radius: 100px;
    background: #EDE9DE; border: 1px solid var(--border);
    font-size: 0.78rem; font-weight: 600; color: var(--text2);
    letter-spacing: 0.06em; text-transform: uppercase; margin-bottom: 24px;
  }
  .hero-tag span { width: 6px; height: 6px; border-radius: 50%; background: var(--accent2); display: block; }
  .hero h1 {
    font-family: 'Syne', sans-serif; font-size: clamp(2.4rem, 4vw, 3.6rem);
    font-weight: 800; line-height: 1.08; letter-spacing: -0.04em;
    color: var(--text); margin-bottom: 24px;
  }
  .hero h1 em { font-style: normal; color: var(--accent); }
  .hero p { font-size: 1.05rem; color: var(--text2); line-height: 1.7; margin-bottom: 40px; max-width: 440px; }
  .hero-btns { display: flex; gap: 12px; flex-wrap: wrap; }
  .btn-primary {
    padding: 13px 28px; border-radius: 10px;
    background: var(--primary); color: white;
    font-size: 0.9rem; font-weight: 600; border: none; cursor: pointer;
    transition: all 0.2s; font-family: inherit;
    box-shadow: 0 4px 16px rgba(26,26,46,0.2);
  }
  .btn-primary:hover { background: var(--accent); transform: translateY(-2px); box-shadow: 0 8px 24px rgba(200,80,42,0.3); }
  .btn-secondary {
    padding: 13px 28px; border-radius: 10px;
    background: transparent; color: var(--text);
    font-size: 0.9rem; font-weight: 600;
    border: 1.5px solid var(--border); cursor: pointer;
    transition: all 0.2s; font-family: inherit;
  }
  .btn-secondary:hover { background: var(--surface2); border-color: var(--text2); transform: translateY(-2px); }

  /* EDITOR PREVIEW */
  .editor-preview {
    border-radius: 16px; overflow: hidden;
    border: 1px solid var(--border);
    box-shadow: 0 24px 64px var(--shadow-lg);
    background: #1E1E2E;
  }
  .editor-titlebar {
    background: #16161F; padding: 12px 16px;
    display: flex; align-items: center; gap: 8px;
  }
  .dot { width: 12px; height: 12px; border-radius: 50%; }
  .dot-r { background: #FF5F57; } .dot-y { background: #FFBD2E; } .dot-g { background: #28CA41; }
  .editor-filename { font-family: 'JetBrains Mono', monospace; font-size: 0.75rem; color: #6B7280; margin-left: 8px; }
  .editor-body { padding: 24px; font-family: 'JetBrains Mono', monospace; font-size: 0.82rem; line-height: 1.8; }
  .line-num { color: #444461; user-select: none; display: inline-block; width: 28px; }
  .kw { color: #C792EA; } .fn { color: #82AAFF; } .str { color: #C3E88D; }
  .num { color: #F78C6C; } .cm { color: #546E7A; font-style: italic; }
  .punc { color: #89DDFF; } .var { color: #F07178; }

  /* FEATURES */
  .features { padding: 80px 48px; max-width: 1280px; margin: 0 auto; }
  .section-label {
    font-family: 'Syne', sans-serif; font-size: 0.75rem; font-weight: 700;
    letter-spacing: 0.1em; text-transform: uppercase; color: var(--text2);
    margin-bottom: 16px;
  }
  .section-title {
    font-family: 'Syne', sans-serif; font-size: clamp(1.8rem, 3vw, 2.4rem);
    font-weight: 800; letter-spacing: -0.03em; margin-bottom: 48px;
  }
  .features-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
  .feature-card {
    padding: 32px; border-radius: 16px;
    background: var(--surface); border: 1px solid var(--border);
    transition: all 0.3s; cursor: default;
  }
  .feature-card:hover { transform: translateY(-6px); box-shadow: 0 20px 48px var(--shadow-lg); border-color: var(--primary); }
  .feature-icon {
    width: 48px; height: 48px; border-radius: 12px;
    display: flex; align-items: center; justify-content: center;
    font-size: 1.4rem; margin-bottom: 20px;
  }
  .feature-card h3 { font-family: 'Syne', sans-serif; font-size: 1.05rem; font-weight: 700; margin-bottom: 10px; }
  .feature-card p { font-size: 0.9rem; color: var(--text2); line-height: 1.65; }

  /* HOW IT WORKS */
  .hiw { padding: 80px 48px; background: var(--primary); }
  .hiw-inner { max-width: 1280px; margin: 0 auto; }
  .hiw .section-label { color: rgba(255,255,255,0.4); }
  .hiw .section-title { color: white; margin-bottom: 56px; }
  .steps { display: grid; grid-template-columns: repeat(3, 1fr); gap: 40px; }
  .step { position: relative; padding-left: 20px; }
  .step-num {
    font-family: 'Syne', sans-serif; font-size: 3.5rem; font-weight: 800;
    color: rgba(255,255,255,0.08); line-height: 1; margin-bottom: 16px;
  }
  .step h3 { font-family: 'Syne', sans-serif; font-weight: 700; color: white; margin-bottom: 10px; font-size: 1.1rem; }
  .step p { font-size: 0.9rem; color: rgba(255,255,255,0.55); line-height: 1.65; }
  .step-divider { width: 40px; height: 2px; background: var(--accent); margin-bottom: 20px; }

  /* CTA */
  .cta { padding: 100px 48px; text-align: center; max-width: 720px; margin: 0 auto; }
  .cta h2 { font-family: 'Syne', sans-serif; font-size: clamp(2rem, 4vw, 2.8rem); font-weight: 800; letter-spacing: -0.03em; margin-bottom: 20px; }
  .cta p { font-size: 1rem; color: var(--text2); margin-bottom: 40px; }

  /* PROBLEMS PAGE */
  .problems-page { padding: 40px 48px; max-width: 1280px; margin: 0 auto; }
  .page-header { margin-bottom: 40px; }
  .page-header h1 { font-family: 'Syne', sans-serif; font-size: 2rem; font-weight: 800; letter-spacing: -0.03em; margin-bottom: 8px; }
  .page-header p { color: var(--text2); font-size: 0.95rem; }
  .problems-layout { display: grid; grid-template-columns: 260px 1fr; gap: 32px; }
  .filters-panel { background: var(--surface); border: 1px solid var(--border); border-radius: 16px; padding: 24px; height: fit-content; position: sticky; top: 80px; }
  .filter-group { margin-bottom: 28px; }
  .filter-group:last-child { margin-bottom: 0; }
  .filter-label { font-size: 0.75rem; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: var(--text2); margin-bottom: 12px; }
  .filter-chips { display: flex; flex-direction: column; gap: 6px; }
  .chip {
    padding: 7px 12px; border-radius: 8px; font-size: 0.85rem; font-weight: 500;
    cursor: pointer; transition: all 0.18s; border: 1.5px solid transparent;
    text-align: left; font-family: inherit; background: transparent; color: var(--text2);
  }
  .chip:hover { background: var(--surface2); color: var(--text); }
  .chip.active { background: #EDE9DE; border-color: var(--border); color: var(--text); font-weight: 600; }
  .search-bar {
    display: flex; align-items: center; gap: 10px;
    padding: 0 16px; height: 48px;
    background: var(--surface); border: 1.5px solid var(--border);
    border-radius: 12px; margin-bottom: 24px;
    transition: border-color 0.2s;
  }
  .search-bar:focus-within { border-color: var(--primary); }
  .search-bar input {
    flex: 1; border: none; background: transparent; font-family: inherit;
    font-size: 0.9rem; color: var(--text); outline: none;
  }
  .search-bar input::placeholder { color: var(--text2); }
  .problems-list { display: flex; flex-direction: column; gap: 12px; }
  .problem-row {
    display: flex; align-items: center; padding: 20px 24px;
    background: var(--surface); border: 1px solid var(--border);
    border-radius: 14px; cursor: pointer; transition: all 0.22s;
    gap: 20px;
  }
  .problem-row:hover { border-color: var(--primary); transform: translateX(4px); box-shadow: 0 8px 32px var(--shadow); }
  .problem-num { font-family: 'JetBrains Mono', monospace; font-size: 0.8rem; color: var(--text2); width: 32px; flex-shrink: 0; }
  .problem-info { flex: 1; }
  .problem-name { font-weight: 600; font-size: 0.95rem; margin-bottom: 4px; }
  .problem-meta { display: flex; gap: 8px; align-items: center; }
  .badge {
    padding: 2px 10px; border-radius: 100px; font-size: 0.72rem; font-weight: 700;
    letter-spacing: 0.04em;
  }
  .badge-easy { background: #D1FAE5; color: #065F46; }
  .badge-medium { background: #FEF3C7; color: #92400E; }
  .badge-hard { background: #FEE2E2; color: #991B1B; }
  .badge-tag { background: var(--surface2); color: var(--text2); }
  .problem-solutions { font-size: 0.8rem; color: var(--text2); flex-shrink: 0; }

  /* WORKSPACE */
  .workspace { height: calc(100vh - 64px); display: grid; grid-template-rows: 1fr auto; overflow: hidden; }
  .workspace-main { display: grid; grid-template-columns: 400px 1fr; overflow: hidden; }
  .problem-panel { overflow-y: auto; border-right: 1px solid var(--border); background: var(--surface); }
  .problem-panel-header { padding: 24px 28px; border-bottom: 1px solid var(--border); position: sticky; top: 0; background: var(--surface); z-index: 10; }
  .problem-panel-header h2 { font-family: 'Syne', sans-serif; font-size: 1.3rem; font-weight: 800; letter-spacing: -0.02em; margin-bottom: 8px; }
  .tabs { display: flex; gap: 0; border-bottom: 1px solid var(--border); padding: 0 28px; }
  .tab {
    padding: 12px 16px; font-size: 0.85rem; font-weight: 600;
    color: var(--text2); cursor: pointer; border-bottom: 2px solid transparent;
    transition: all 0.18s; background: none; border: none; font-family: inherit;
    border-bottom: 2px solid transparent; margin-bottom: -1px;
  }
  .tab:hover { color: var(--text); }
  .tab.active { color: var(--text); border-bottom-color: var(--accent); }
  .problem-content { padding: 24px 28px; }
  .problem-desc { font-size: 0.9rem; line-height: 1.8; color: var(--text2); margin-bottom: 24px; }
  .example-block { background: var(--surface2); border-radius: 10px; padding: 16px; margin-bottom: 16px; }
  .example-label { font-size: 0.75rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em; color: var(--text2); margin-bottom: 8px; }
  .example-code { font-family: 'JetBrains Mono', monospace; font-size: 0.82rem; }

  /* CODE EDITOR PANEL */
  .code-panel { display: flex; flex-direction: column; overflow: hidden; background: #1A1B26; }
  .code-toolbar {
    display: flex; align-items: center; justify-content: space-between;
    padding: 12px 20px; border-bottom: 1px solid rgba(255,255,255,0.08);
    background: #16172A;
  }
  .lang-select {
    background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.12);
    color: #CBD5E1; font-family: 'JetBrains Mono', monospace; font-size: 0.8rem;
    padding: 6px 12px; border-radius: 8px; cursor: pointer;
  }
  .code-actions { display: flex; gap: 8px; }
  .btn-code {
    padding: 7px 16px; border-radius: 8px; font-size: 0.8rem; font-weight: 600;
    cursor: pointer; transition: all 0.18s; font-family: inherit;
  }
  .btn-run { background: rgba(74,124,89,0.2); border: 1px solid rgba(74,124,89,0.4); color: #6EE7B7; }
  .btn-run:hover { background: rgba(74,124,89,0.35); }
  .btn-reset { background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.1); color: #94A3B8; }
  .btn-reset:hover { background: rgba(255,255,255,0.1); }
  .code-editor-area {
    flex: 1; padding: 24px;
    font-family: 'JetBrains Mono', monospace; font-size: 0.85rem;
    line-height: 1.9; color: #CDD6F4; overflow-y: auto;
  }

  /* EXPLANATION PANEL */
  .explanation-panel { border-top: 1px solid var(--border); background: var(--surface); padding: 20px 28px; }
  .exp-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px; }
  .exp-title { font-family: 'Syne', sans-serif; font-size: 0.9rem; font-weight: 700; }
  .exp-steps { display: flex; gap: 12px; overflow-x: auto; padding-bottom: 4px; }
  .exp-step-input {
    display: flex; align-items: center; gap: 10px;
    background: var(--surface2); border: 1.5px solid var(--border);
    border-radius: 10px; padding: 10px 14px; min-width: 220px;
    transition: border-color 0.2s;
  }
  .exp-step-input:focus-within { border-color: var(--primary); }
  .step-badge {
    width: 22px; height: 22px; border-radius: 50%;
    background: var(--primary); color: white;
    font-size: 0.7rem; font-weight: 700; display: flex; align-items: center; justify-content: center;
    flex-shrink: 0;
  }
  .exp-step-input input {
    border: none; background: transparent; font-family: inherit;
    font-size: 0.85rem; color: var(--text); outline: none; flex: 1;
  }
  .btn-add-step {
    display: flex; align-items: center; gap: 8px;
    padding: 10px 16px; border-radius: 10px;
    background: transparent; border: 1.5px dashed var(--border);
    color: var(--text2); font-size: 0.85rem; font-weight: 500;
    cursor: pointer; transition: all 0.2s; white-space: nowrap; font-family: inherit;
    flex-shrink: 0;
  }
  .btn-add-step:hover { border-color: var(--primary); color: var(--text); background: var(--surface2); }

  /* SUBMIT */
  .submit-bar {
    padding: 16px 28px; border-top: 1px solid var(--border);
    background: var(--surface); display: flex; align-items: center; justify-content: flex-end; gap: 12px;
  }
  .btn-submit {
    padding: 12px 32px; border-radius: 10px;
    background: var(--primary); color: white;
    font-size: 0.9rem; font-weight: 700; border: none; cursor: pointer;
    transition: all 0.2s; font-family: inherit;
    box-shadow: 0 4px 16px rgba(26,26,46,0.2);
  }
  .btn-submit:hover { background: var(--accent); transform: translateY(-2px); box-shadow: 0 8px 24px rgba(200,80,42,0.3); }

  /* LEADERBOARD */
  .leaderboard-page { padding: 40px 48px; max-width: 900px; margin: 0 auto; }
  .podium { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 16px; margin-bottom: 40px; }
  .podium-card {
    border-radius: 16px; padding: 24px; text-align: center;
    border: 1px solid var(--border); background: var(--surface);
    transition: all 0.2s;
  }
  .podium-card:hover { transform: translateY(-4px); box-shadow: 0 16px 40px var(--shadow-lg); }
  .podium-card.first { background: linear-gradient(135deg, #FEF9EE 0%, #FDF3D0 100%); border-color: #F59E0B40; }
  .medal { font-size: 2rem; margin-bottom: 8px; }
  .podium-name { font-family: 'Syne', sans-serif; font-weight: 700; font-size: 1rem; margin-bottom: 4px; }
  .podium-score { font-size: 0.85rem; color: var(--text2); }
  .lb-table { background: var(--surface); border: 1px solid var(--border); border-radius: 16px; overflow: hidden; }
  .lb-row {
    display: grid; grid-template-columns: 48px 1fr 120px 100px;
    align-items: center; padding: 16px 24px;
    border-bottom: 1px solid var(--border); transition: background 0.15s;
  }
  .lb-row:last-child { border-bottom: none; }
  .lb-row:hover { background: var(--surface2); }
  .lb-row.header { background: var(--surface2); font-size: 0.75rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em; color: var(--text2); }
  .lb-rank { font-family: 'JetBrains Mono', monospace; font-size: 0.85rem; font-weight: 600; }
  .lb-user { font-weight: 600; font-size: 0.9rem; }
  .lb-num { font-family: 'JetBrains Mono', monospace; font-size: 0.85rem; color: var(--text2); }

  /* PROFILE */
  .profile-page { padding: 40px 48px; max-width: 1100px; margin: 0 auto; }
  .profile-header { display: flex; align-items: center; gap: 32px; margin-bottom: 48px; padding: 32px; background: var(--surface); border: 1px solid var(--border); border-radius: 20px; }
  .avatar { width: 80px; height: 80px; border-radius: 50%; background: linear-gradient(135deg, var(--primary), var(--accent)); display: flex; align-items: center; justify-content: center; font-family: 'Syne', sans-serif; font-size: 2rem; font-weight: 800; color: white; }
  .profile-info h2 { font-family: 'Syne', sans-serif; font-size: 1.5rem; font-weight: 800; margin-bottom: 4px; }
  .profile-info p { color: var(--text2); font-size: 0.9rem; }
  .stats-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; margin-bottom: 40px; }
  .stat-card { background: var(--surface); border: 1px solid var(--border); border-radius: 16px; padding: 24px; text-align: center; transition: all 0.2s; }
  .stat-card:hover { transform: translateY(-3px); box-shadow: 0 12px 32px var(--shadow); }
  .stat-value { font-family: 'Syne', sans-serif; font-size: 2.2rem; font-weight: 800; letter-spacing: -0.03em; margin-bottom: 4px; }
  .stat-label { font-size: 0.82rem; color: var(--text2); font-weight: 500; }

  /* TOAST */
  .toast {
    position: fixed; bottom: 32px; right: 32px; z-index: 200;
    background: var(--primary); color: white;
    padding: 14px 24px; border-radius: 12px;
    font-size: 0.875rem; font-weight: 600;
    box-shadow: 0 8px 32px rgba(26,26,46,0.3);
    animation: slideUp 0.3s ease, fadeOut 0.3s ease 2.2s forwards;
  }
  @keyframes slideUp { from { transform: translateY(20px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
  @keyframes fadeOut { to { opacity: 0; transform: translateY(10px); } }

  /* FOOTER */
  .footer { background: var(--primary); color: rgba(255,255,255,0.4); text-align: center; padding: 32px 48px; font-size: 0.82rem; }
  .footer span { color: var(--accent); }

  ::-webkit-scrollbar { width: 6px; height: 6px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: var(--border); border-radius: 3px; }
`;

const PROBLEMS = [
  { id: 1, title: "Two Sum", difficulty: "Easy", tag: "Arrays", solutions: 142 },
  { id: 2, title: "Longest Substring Without Repeating Characters", difficulty: "Medium", tag: "Strings", solutions: 98 },
  { id: 3, title: "Merge Intervals", difficulty: "Medium", tag: "Arrays", solutions: 76 },
  { id: 4, title: "Climbing Stairs", difficulty: "Easy", tag: "DP", solutions: 203 },
  { id: 5, title: "Word Ladder", difficulty: "Hard", tag: "Graphs", solutions: 34 },
  { id: 6, title: "Coin Change", difficulty: "Medium", tag: "DP", solutions: 89 },
  { id: 7, title: "Maximum Subarray", difficulty: "Easy", tag: "DP", solutions: 167 },
  { id: 8, title: "Number of Islands", difficulty: "Medium", tag: "Graphs", solutions: 61 },
];

const LEADERBOARD = [
  { rank: 1, name: "Arjun Mehta", solutions: 87, likes: 634 },
  { rank: 2, name: "Priya Sharma", solutions: 74, likes: 512 },
  { rank: 3, name: "Rahul Dev", solutions: 68, likes: 489 },
  { rank: 4, name: "Sarah Chen", solutions: 61, likes: 401 },
  { rank: 5, name: "Vikram Nair", solutions: 55, likes: 322 },
  { rank: 6, name: "Emma Wilson", solutions: 48, likes: 287 },
  { rank: 7, name: "Kiran Patel", solutions: 43, likes: 241 },
];

const STARTER_CODE = `/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
function twoSum(nums, target) {
  // Your solution here
  const map = new Map();
  
  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];
    if (map.has(complement)) {
      return [map.get(complement), i];
    }
    map.set(nums[i], i);
  }
}`;

function CodeLine({ num, children }) {
  return (
    <div style={{ display: "flex" }}>
      <span className="line-num">{num}</span>
      <span>{children}</span>
    </div>
  );
}

function EditorPreview() {
  return (
    <div className="editor-preview">
      <div className="editor-titlebar">
        <div className="dot dot-r" /> <div className="dot dot-y" /> <div className="dot dot-g" />
        <span className="editor-filename">solution.js</span>
      </div>
      <div className="editor-body">
        <CodeLine num="1"><span className="cm">// Two Sum — Hash Map Approach</span></CodeLine>
        <CodeLine num="2"></CodeLine>
        <CodeLine num="3"><span className="kw">function </span><span className="fn">twoSum</span><span className="punc">(</span><span className="var">nums</span>, <span className="var">target</span><span className="punc">) {"{"}</span></CodeLine>
        <CodeLine num="4"><span>{"  "}</span><span className="kw">const </span><span className="var">map</span> = <span className="kw">new </span><span className="fn">Map</span><span className="punc">();</span></CodeLine>
        <CodeLine num="5"></CodeLine>
        <CodeLine num="6"><span>{"  "}</span><span className="kw">for </span><span className="punc">(</span><span className="kw">let </span><span className="var">i</span> = <span className="num">0</span>; <span className="var">i</span> {"< "}<span className="var">nums</span>.length; <span className="var">i</span>++<span className="punc">) {"{"}</span></CodeLine>
        <CodeLine num="7"><span>{"    "}</span><span className="kw">if </span><span className="punc">(</span><span className="var">map</span>.<span className="fn">has</span>(<span className="var">target</span> - <span className="var">nums</span>[<span className="var">i</span>])<span className="punc">)</span></CodeLine>
        <CodeLine num="8"><span>{"      "}</span><span className="kw">return </span><span className="punc">[</span><span className="var">map</span>.<span className="fn">get</span>(<span className="var">target</span> - <span className="var">nums</span>[<span className="var">i</span>]), <span className="var">i</span><span className="punc">];</span></CodeLine>
        <CodeLine num="9"><span>{"    "}</span><span className="var">map</span>.<span className="fn">set</span>(<span className="var">nums</span>[<span className="var">i</span>], <span className="var">i</span>)<span className="punc">;</span></CodeLine>
        <CodeLine num="10"><span>{"  }"}</span></CodeLine>
        <CodeLine num="11"><span className="punc">{"}"}</span></CodeLine>
      </div>
    </div>
  );
}

function LandingPage({ setPage }) {
  return (
    <div className="page">
      <section className="hero">
        <div>
          <div className="hero-tag"><span />&nbsp; Developer Interview Platform</div>
          <h1>Practice Coding <em>Interviews</em> Like a Real Developer</h1>
          <p>Solve coding problems, explain your thought process step by step, and learn from how other developers approach the same challenges.</p>
          <div className="hero-btns">
            <button className="btn-primary" onClick={() => setPage("problems")}>Start Practicing →</button>
            <button className="btn-secondary" onClick={() => setPage("leaderboard")}>Explore Problems</button>
          </div>
        </div>
        <EditorPreview />
      </section>

      <section className="features">
        <div className="section-label">What you get</div>
        <h2 className="section-title">Built for serious interview prep</h2>
        <div className="features-grid">
          {[
            { icon: "⌨️", color: "#EDE9DE", title: "Code Like In Interviews", desc: "A real code editor with syntax highlighting, multiple language support, and instant feedback — just like the real thing." },
            { icon: "💬", color: "#E8F4ED", title: "Explain Your Thinking", desc: "Add step-by-step explanations to your solutions. Communication is half the interview — we help you practice that too." },
            { icon: "🔍", color: "#FEF3EC", title: "Learn From Others", desc: "Browse community solutions with full explanations. Understand not just the answer, but the reasoning behind it." },
          ].map(f => (
            <div key={f.title} className="feature-card">
              <div className="feature-icon" style={{ background: f.color }}>{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="hiw">
        <div className="hiw-inner">
          <div className="section-label">How it works</div>
          <h2 className="section-title">Three steps to interview confidence</h2>
          <div className="steps">
            {[
              { n: "01", title: "Pick a problem", desc: "Browse 200+ carefully curated problems organized by difficulty and topic. Filter by what you want to practice." },
              { n: "02", title: "Code your solution", desc: "Write your solution in the editor. Run it against test cases. Iterate until it passes." },
              { n: "03", title: "Explain your approach", desc: "Add step-by-step explanations of your thinking. Submit and share with the community." },
            ].map(s => (
              <div key={s.n} className="step">
                <div className="step-num">{s.n}</div>
                <div className="step-divider" />
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta">
        <h2>Ready to level up your interview game?</h2>
        <p>Join thousands of developers who practice smarter, not just harder.</p>
        <button className="btn-primary" onClick={() => setPage("problems")}>Get Started — It's Free</button>
      </section>

      <footer className="footer">
        <p>Built with ♥ by <span>DevStage</span> · © 2025</p>
      </footer>
    </div>
  );
}

function ProblemsPage({ setPage, setActiveProblem }) {
  const [search, setSearch] = useState("");
  const [diff, setDiff] = useState("All");
  const [tag, setTag] = useState("All");

  const filtered = PROBLEMS.filter(p => {
    const matchSearch = p.title.toLowerCase().includes(search.toLowerCase());
    const matchDiff = diff === "All" || p.difficulty === diff;
    const matchTag = tag === "All" || p.tag === tag;
    return matchSearch && matchDiff && matchTag;
  });

  return (
    <div className="page problems-page">
      <div className="page-header">
        <h1>Problems</h1>
        <p>{PROBLEMS.length} problems · Practice at your own pace</p>
      </div>
      <div className="problems-layout">
        <div className="filters-panel">
          <div className="filter-group">
            <div className="filter-label">Difficulty</div>
            <div className="filter-chips">
              {["All", "Easy", "Medium", "Hard"].map(d => (
                <button key={d} className={`chip ${diff === d ? "active" : ""}`} onClick={() => setDiff(d)}>{d}</button>
              ))}
            </div>
          </div>
          <div className="filter-group">
            <div className="filter-label">Topic</div>
            <div className="filter-chips">
              {["All", "Arrays", "Strings", "DP", "Graphs"].map(t => (
                <button key={t} className={`chip ${tag === t ? "active" : ""}`} onClick={() => setTag(t)}>{t}</button>
              ))}
            </div>
          </div>
        </div>
        <div>
          <div className="search-bar">
            <span style={{ color: "var(--text2)" }}>🔍</span>
            <input placeholder="Search problems..." value={search} onChange={e => setSearch(e.target.value)} />
          </div>
          <div className="problems-list">
            {filtered.map(p => (
              <div key={p.id} className="problem-row" onClick={() => { setActiveProblem(p); setPage("workspace"); }}>
                <span className="problem-num">{String(p.id).padStart(2, "0")}</span>
                <div className="problem-info">
                  <div className="problem-name">{p.title}</div>
                  <div className="problem-meta">
                    <span className={`badge badge-${p.difficulty.toLowerCase()}`}>{p.difficulty}</span>
                    <span className="badge badge-tag">{p.tag}</span>
                  </div>
                </div>
                <span className="problem-solutions">{p.solutions} solutions</span>
              </div>
            ))}
            {filtered.length === 0 && (
              <div style={{ textAlign: "center", padding: "60px", color: "var(--text2)" }}>No problems match your filters.</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function WorkspacePage({ problem, showToast }) {
  const [activeTab, setActiveTab] = useState("Description");
  const [steps, setSteps] = useState(["Use a hash map to store indices", "Check complement on each iteration", ""]);

  const addStep = () => setSteps(s => [...s, ""]);
  const updateStep = (i, val) => setSteps(s => { const n = [...s]; n[i] = val; return n; });

  const p = problem || PROBLEMS[0];

  return (
    <div className="page" style={{ paddingTop: 64, height: "100vh", display: "flex", flexDirection: "column" }}>
      <div style={{ flex: 1, display: "grid", gridTemplateColumns: "400px 1fr", overflow: "hidden" }}>
        {/* Left Panel */}
        <div style={{ display: "flex", flexDirection: "column", borderRight: "1px solid var(--border)", overflow: "hidden" }}>
          <div className="problem-panel-header">
            <div style={{ display: "flex", gap: 8, marginBottom: 12, flexWrap: "wrap" }}>
              <span className={`badge badge-${p.difficulty.toLowerCase()}`}>{p.difficulty}</span>
              <span className="badge badge-tag">{p.tag}</span>
            </div>
            <h2>{p.title}</h2>
          </div>
          <div className="tabs">
            {["Description", "Examples", "Constraints"].map(t => (
              <button key={t} className={`tab ${activeTab === t ? "active" : ""}`} onClick={() => setActiveTab(t)}>{t}</button>
            ))}
          </div>
          <div className="problem-content" style={{ overflowY: "auto", flex: 1 }}>
            {activeTab === "Description" && (
              <>
                <p className="problem-desc">Given an array of integers <code style={{ background: "var(--surface2)", padding: "1px 6px", borderRadius: 4, fontFamily: "JetBrains Mono", fontSize: "0.82rem" }}>nums</code> and an integer <code style={{ background: "var(--surface2)", padding: "1px 6px", borderRadius: 4, fontFamily: "JetBrains Mono", fontSize: "0.82rem" }}>target</code>, return indices of the two numbers such that they add up to target.</p>
                <p className="problem-desc">You may assume that each input would have exactly one solution, and you may not use the same element twice.</p>
                <p className="problem-desc">You can return the answer in any order.</p>
              </>
            )}
            {activeTab === "Examples" && (
              <>
                <div className="example-block">
                  <div className="example-label">Example 1</div>
                  <div className="example-code">
                    <div><strong>Input:</strong> nums = [2,7,11,15], target = 9</div>
                    <div><strong>Output:</strong> [0,1]</div>
                    <div style={{ color: "var(--text2)", marginTop: 4 }}>nums[0] + nums[1] = 2 + 7 = 9</div>
                  </div>
                </div>
                <div className="example-block">
                  <div className="example-label">Example 2</div>
                  <div className="example-code">
                    <div><strong>Input:</strong> nums = [3,2,4], target = 6</div>
                    <div><strong>Output:</strong> [1,2]</div>
                  </div>
                </div>
              </>
            )}
            {activeTab === "Constraints" && (
              <div className="example-block">
                <div className="example-code" style={{ lineHeight: 2 }}>
                  <div>• 2 ≤ nums.length ≤ 10⁴</div>
                  <div>• −10⁹ ≤ nums[i] ≤ 10⁹</div>
                  <div>• −10⁹ ≤ target ≤ 10⁹</div>
                  <div>• Only one valid answer exists</div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Panel — Code Editor */}
        <div className="code-panel">
          <div className="code-toolbar">
            <select className="lang-select"><option>JavaScript</option><option>Python</option><option>Java</option></select>
            <div className="code-actions">
              <button className="btn-code btn-reset">Reset</button>
              <button className="btn-code btn-run" onClick={() => showToast("✓ All test cases passed!")}>▶ Run</button>
            </div>
          </div>
          <div className="code-editor-area">
            <pre style={{ margin: 0, whiteSpace: "pre-wrap" }}>
              <span style={{ color: "#546E7A", fontStyle: "italic" }}>{"/**\n * @param {number[]} nums\n * @param {number} target\n * @return {number[]}\n */"}</span>
              {"\n"}
              <span style={{ color: "#C792EA" }}>function </span>
              <span style={{ color: "#82AAFF" }}>twoSum</span>
              <span style={{ color: "#89DDFF" }}>(</span>
              <span style={{ color: "#F07178" }}>nums</span>, <span style={{ color: "#F07178" }}>target</span>
              <span style={{ color: "#89DDFF" }}>) {"{"}</span>
              {"\n  "}
              <span style={{ color: "#C792EA" }}>const </span>
              <span style={{ color: "#F07178" }}>map</span> = <span style={{ color: "#C792EA" }}>new </span>
              <span style={{ color: "#82AAFF" }}>Map</span>
              <span style={{ color: "#89DDFF" }}>();</span>
              {"\n\n  "}
              <span style={{ color: "#C792EA" }}>for </span>
              <span style={{ color: "#89DDFF" }}>(</span>
              <span style={{ color: "#C792EA" }}>let </span>
              <span style={{ color: "#F07178" }}>i</span> = <span style={{ color: "#F78C6C" }}>0</span>; <span style={{ color: "#F07178" }}>i</span> {"< "}<span style={{ color: "#F07178" }}>nums</span>.length; <span style={{ color: "#F07178" }}>i</span>++
              <span style={{ color: "#89DDFF" }}>) {"{"}</span>
              {"\n    "}
              <span style={{ color: "#C792EA" }}>const </span>
              <span style={{ color: "#F07178" }}>comp</span> = <span style={{ color: "#F07178" }}>target</span> - <span style={{ color: "#F07178" }}>nums</span>[<span style={{ color: "#F07178" }}>i</span>];
              {"\n    "}
              <span style={{ color: "#C792EA" }}>if </span>
              <span style={{ color: "#89DDFF" }}>(</span>
              <span style={{ color: "#F07178" }}>map</span>.<span style={{ color: "#82AAFF" }}>has</span>(<span style={{ color: "#F07178" }}>comp</span>)<span style={{ color: "#89DDFF" }}>)</span>
              {"\n      "}
              <span style={{ color: "#C792EA" }}>return </span>
              <span style={{ color: "#89DDFF" }}>[</span>
              <span style={{ color: "#F07178" }}>map</span>.<span style={{ color: "#82AAFF" }}>get</span>(<span style={{ color: "#F07178" }}>comp</span>), <span style={{ color: "#F07178" }}>i</span>
              <span style={{ color: "#89DDFF" }}>];</span>
              {"\n    "}
              <span style={{ color: "#F07178" }}>map</span>.<span style={{ color: "#82AAFF" }}>set</span>(<span style={{ color: "#F07178" }}>nums</span>[<span style={{ color: "#F07178" }}>i</span>], <span style={{ color: "#F07178" }}>i</span>);
              {"\n  "}
              <span style={{ color: "#89DDFF" }}>{"}"}</span>
              {"\n"}
              <span style={{ color: "#89DDFF" }}>{"}"}</span>
            </pre>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div style={{ borderTop: "1px solid var(--border)", background: "var(--surface)" }}>
        <div style={{ padding: "16px 24px", borderBottom: "1px solid var(--border)" }}>
          <div className="exp-header">
            <span className="exp-title">💬 Explain Your Approach</span>
            <button className="btn-add-step" onClick={addStep}>+ Add Step</button>
          </div>
          <div className="exp-steps">
            {steps.map((s, i) => (
              <div key={i} className="exp-step-input">
                <div className="step-badge">{i + 1}</div>
                <input
                  placeholder={`Step ${i + 1}...`}
                  value={s}
                  onChange={e => updateStep(i, e.target.value)}
                />
              </div>
            ))}
          </div>
        </div>
        <div className="submit-bar">
          <button className="btn-secondary" style={{ padding: "10px 24px" }}>Save Draft</button>
          <button className="btn-submit" onClick={() => showToast("🎉 Solution submitted successfully!")}>Submit Solution</button>
        </div>
      </div>
    </div>
  );
}

function LeaderboardPage() {
  const top3 = LEADERBOARD.slice(0, 3);
  const rest = LEADERBOARD.slice(3);
  const medals = ["🥇", "🥈", "🥉"];

  return (
    <div className="page leaderboard-page">
      <div className="page-header">
        <h1>Leaderboard</h1>
        <p>Top contributors ranked by solutions and community likes</p>
      </div>
      <div className="podium">
        {top3.map((u, i) => (
          <div key={u.rank} className={`podium-card ${i === 0 ? "first" : ""}`}>
            <div className="medal">{medals[i]}</div>
            <div className="podium-name">{u.name}</div>
            <div className="podium-score">{u.solutions} solutions · {u.likes} likes</div>
          </div>
        ))}
      </div>
      <div className="lb-table">
        <div className="lb-row header">
          <span>Rank</span><span>User</span><span>Solutions</span><span>Likes</span>
        </div>
        {rest.map(u => (
          <div key={u.rank} className="lb-row">
            <span className="lb-rank">#{u.rank}</span>
            <span className="lb-user">{u.name}</span>
            <span className="lb-num">{u.solutions}</span>
            <span className="lb-num">{u.likes}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function ProfilePage() {
  return (
    <div className="page profile-page">
      <div className="profile-header">
        <div className="avatar">R</div>
        <div className="profile-info">
          <h2>Rahul Dev</h2>
          <p>rahul@devstage.io · Joined March 2025</p>
          <div style={{ marginTop: 12, display: "flex", gap: 8 }}>
            <span className="badge badge-tag">JavaScript</span>
            <span className="badge badge-tag">Python</span>
          </div>
        </div>
      </div>
      <div className="stats-grid">
        {[
          { value: "68", label: "Problems Solved", color: "var(--accent2)" },
          { value: "489", label: "Total Likes", color: "var(--accent)" },
          { value: "#3", label: "Global Ranking", color: "var(--primary)" },
        ].map(s => (
          <div key={s.label} className="stat-card">
            <div className="stat-value" style={{ color: s.color }}>{s.value}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>
      <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 16, overflow: "hidden" }}>
        <div style={{ padding: "20px 24px", borderBottom: "1px solid var(--border)", fontFamily: "Syne", fontWeight: 700, fontSize: "0.95rem" }}>Recently Solved</div>
        {PROBLEMS.slice(0, 5).map(p => (
          <div key={p.id} className="lb-row" style={{ gridTemplateColumns: "1fr auto auto" }}>
            <span className="lb-user">{p.title}</span>
            <span className={`badge badge-${p.difficulty.toLowerCase()}`}>{p.difficulty}</span>
            <span className="lb-num">{p.tag}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function App() {
  const [page, setPage] = useState("landing");
  const [activeProblem, setActiveProblem] = useState(null);
  const [toast, setToast] = useState(null);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2500);
  };

  const navLinks = [
    { id: "problems", label: "Problems" },
    { id: "leaderboard", label: "Leaderboard" },
  ];

  return (
    <div className="app">
      <style>{styles}</style>

      <nav className="nav">
        <div className="nav-logo" onClick={() => setPage("landing")}>
          <div className="logo-dot" /> DevStage
        </div>
        <div className="nav-links">
          {navLinks.map(l => (
            <button key={l.id} className={`nav-link ${page === l.id ? "active" : ""}`} onClick={() => setPage(l.id)}>{l.label}</button>
          ))}
          <button className={`nav-link ${page === "profile" ? "active" : ""}`} onClick={() => setPage("profile")}>Profile</button>
          <button className="btn-nav" onClick={() => setPage("problems")}>Sign Up</button>
        </div>
      </nav>

      {page === "landing" && <LandingPage setPage={setPage} />}
      {page === "problems" && <ProblemsPage setPage={setPage} setActiveProblem={setActiveProblem} />}
      {page === "workspace" && <WorkspacePage problem={activeProblem} showToast={showToast} />}
      {page === "leaderboard" && <LeaderboardPage />}
      {page === "profile" && <ProfilePage />}

      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}
