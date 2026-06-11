const fs = require('fs');
let code = fs.readFileSync('app/page.tsx', 'utf8');

// Colors
code = code.replace(/bg-slate-950/g, 'bg-black');
code = code.replace(/bg-slate-900\/60/g, 'bg-zinc-900');
code = code.replace(/bg-slate-900\/80/g, 'bg-zinc-900');
code = code.replace(/bg-slate-900/g, 'bg-zinc-900');
code = code.replace(/text-slate-100/g, 'text-zinc-100');
code = code.replace(/text-slate-200/g, 'text-zinc-200');
code = code.replace(/text-slate-300/g, 'text-zinc-300');
code = code.replace(/text-slate-400/g, 'text-zinc-400');
code = code.replace(/text-slate-500/g, 'text-zinc-500');

code = code.replace(/text-blue-400/g, 'text-white');
code = code.replace(/text-blue-300/g, 'text-zinc-300');
code = code.replace(/text-blue-500/g, 'text-zinc-100');
code = code.replace(/text-indigo-400/g, 'text-zinc-300');
code = code.replace(/text-indigo-300/g, 'text-zinc-400');
code = code.replace(/text-purple-400/g, 'text-zinc-300');
code = code.replace(/text-purple-300/g, 'text-zinc-400');

code = code.replace(/bg-blue-600/g, 'bg-white');
code = code.replace(/hover:bg-blue-500/g, 'hover:bg-zinc-200');
code = code.replace(/bg-blue-500\/10/g, 'bg-white/10');
code = code.replace(/bg-blue-500\/20/g, 'bg-white/10');
code = code.replace(/bg-blue-500/g, 'bg-zinc-800');
code = code.replace(/bg-indigo-600/g, 'bg-white');
code = code.replace(/hover:bg-indigo-500/g, 'hover:bg-zinc-200');
code = code.replace(/bg-indigo-400\/20/g, 'bg-white/10');


code = code.replace(/border-blue-500\/20/g, 'border-white/20');
code = code.replace(/border-blue-500\/30/g, 'border-white/30');

code = code.replace(/bg-gradient-to-r from-blue-600 to-indigo-600 text-white/g, 'bg-white text-black');
code = code.replace(/bg-gradient-to-tr from-blue-600 via-indigo-500 to-sky-400/g, 'bg-white');
code = code.replace(/select-none(.*)text-white/g, 'select-none text-black');
code = code.replace(/bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-transparent/g, 'text-white');
code = code.replace(/bg-gradient-to-r from-indigo-950\/50 via-blue-950\/30 to-indigo-950\/40/g, 'bg-zinc-900');
code = code.replace(/bg-purple-600/g, 'bg-white');
code = code.replace(/hover:bg-purple-500/g, 'hover:bg-zinc-200');

code = code.replace(/shadow-blue-500\/20/g, 'shadow-white/5');
code = code.replace(/shadow-blue-950\/20/g, 'shadow-white/5');
code = code.replace(/shadow-purple-500\/10/g, 'shadow-white/5');
code = code.replace(/shadow-indigo-600\/20/g, 'shadow-white/5');

code = code.replace(/hover:border-blue-500\/20/g, 'hover:border-white/20');
code = code.replace(/focus:border-blue-500/g, 'focus:border-white');
code = code.replace(/focus:border-purple-500/g, 'focus:border-white');
code = code.replace(/focus:ring-blue-500/g, 'focus:ring-white');
code = code.replace(/ring-blue-500\/20/g, 'ring-white/20');
code = code.replace(/ring-blue-500\/50/g, 'ring-white/50');
code = code.replace(/selection:bg-blue-500\/30 selection:text-blue-200/g, 'selection:bg-white/30 selection:text-white');


code = code.replace(/text-white text-xs sm:text-sm font-semibold/g, 'text-black text-xs sm:text-sm font-semibold');
code = code.replace(/text-white font-semibold/g, 'text-black font-semibold');
code = code.replace(/text-white text-xs font-semibold/g, 'text-black text-xs font-semibold');

// Remove Copilot and Calculator states
code = code.replace(/useState<"news" \| "community" \| "calculator" \| "assistant" \| "profile">/g, 'useState<"news" | "community" | "profile">');
code = code.replace(/<button[^>]+onClick={\(\) => setActiveTab\("calculator"\)}[^>]+>[\s\S]*?<\/button>/gm, '');
code = code.replace(/<button[^>]+onClick={\(\) => setActiveTab\("assistant"\)}[^>]+>[\s\S]*?<\/button>/gm, '');
code = code.replace(/grid grid-cols-5/g, 'grid grid-cols-3');

// Remove iOS Status Bar
code = code.replace(/{\/\* Top Simulated iOS Phone Bar \*\/}[\s\S]*?{\/\* Main Container \*\//, '{/* Main Container */}');

// The tabs contents for assistant/calculator need to be removed as well but we can do that more surgically next.
// Wait, regex for deleting button with inner content might have issues if too generic. Let me just run this to update colors.

fs.writeFileSync('app/page.tsx', code);
