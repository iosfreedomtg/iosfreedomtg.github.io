const fs = require('fs');
let code = fs.readFileSync('app/page.tsx', 'utf8');

code = code.replace(/selection:text-blue-200/g, 'selection:text-white');
code = code.replace(/border-blue-400\/20/g, 'border-white/10');
code = code.replace(/shadow-blue-600\/20/g, 'shadow-white/5');
code = code.replace(/border-blue-500\/10/g, 'border-white/10');
code = code.replace(/shadow-blue-500\/10/g, 'shadow-white/5');
code = code.replace(/bg-blue-950\/40 text-zinc-300 rounded-lg font-mono border border-blue-900\/20/g, 'bg-zinc-800 text-zinc-300 rounded-lg font-mono border border-zinc-700/50');
code = code.replace(/bg-white border-blue-500 text-white font-bold shadow-md shadow-blue-500\/10/g, 'bg-zinc-800 border-white text-white font-bold shadow-md shadow-white/5');
code = code.replace(/bg-gradient-to-tr from-blue-600 via-indigo-600 to-sky-400/g, 'bg-white');
code = code.replace(/bg-gradient-to-r from-blue-400 to-sky-300 bg-clip-text text-transparent/g, 'text-zinc-300');

fs.writeFileSync('app/page.tsx', code);
