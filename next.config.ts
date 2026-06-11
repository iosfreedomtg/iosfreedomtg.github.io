const fs = require('fs');
let code = fs.readFileSync('app/page.tsx', 'utf8');

code = code.replace(/text-white font-bold text-2xl shadow-lg shadow-white\/5 border border-white\/20 select-none text-black/g, 'text-black font-bold text-2xl shadow-lg shadow-white/5 border border-white/20 select-none');
code = code.replace(/fill-black/g, 'fill-black text-black'); // fix icon colors if necessary

// T5 header uses T-5: instead of T-3 so I should check T-5
code = code.replace(/{activeTab === "profile" &&/g, '{activeTab === "profile" &&');

fs.writeFileSync('app/page.tsx', code);
