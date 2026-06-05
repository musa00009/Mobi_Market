export const T = (d) => ({
  bg:    d ? "#000000" : "#FFFFFF",
  bg2:   d ? "#18181B" : "#E2E8FF",
  card:  d ? "#18181B" : "#FFFFFF",
  cardB: d ? "#27272A" : "#889FCD",
  cardH: d ? "#27272A" : "#E4E9F6",
  text:  d ? "#FAFAFA" : "#1A2645",
  sub:   d ? "#A1A1AA" : "#384780",
  muted: d ? "#52525B" : "#7587B3",
  input: d ? "#18181B" : "#E2E8F4",
  nav:   d ? "#18181B" : "#DFE5F2",
  p: "#6C63FF", a: "#00D4FF", g: "#00E5A0", r: "#FF4E6A", o: "#FF7849", y: "#FFD000",
});

export const globalStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&display=swap');
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: 'Plus Jakarta Sans', sans-serif; }
  *::-webkit-scrollbar { width: 6px; height: 6px; }
  *::-webkit-scrollbar-track { background: transparent; }
  *::-webkit-scrollbar-thumb { background: var(--sb-thumb, rgba(108,99,255,0.3)); border-radius: 3px; }
  input, button, textarea, select { font-family: 'Plus Jakarta Sans', sans-serif; outline: none; }
  @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:.5} }
  @keyframes scanline { 0%{top:8%} 100%{top:88%} }
  @keyframes fadeUp { from{opacity:0;transform:translateY(12px)} to{opacity:1;transform:translateY(0)} }
  @keyframes badge-pop { 0%{transform:scale(0)} 80%{transform:scale(1.2)} 100%{transform:scale(1)} }
  @keyframes slideInRight { from{transform:translateX(100%)} to{transform:translateX(0)} }
  .fade-up { animation: fadeUp 0.3s ease; }
  button { transition: transform 0.2s ease, box-shadow 0.2s ease, background 0.2s ease, border-color 0.2s ease, color 0.2s ease !important; cursor: pointer; }
  button:hover { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(108,99,255,0.15); }
  button:active { transform: translateY(0); box-shadow: none; }
`;
