export default function Portfolio() {
  return (
    <div className="min-h-screen bg-black text-white p-6 md:p-12 font-sans selection:bg-blue-500">
      {/* Header - Minimalistický */}
      <nav className="mb-12 flex justify-between items-center opacity-70 hover:opacity-100 transition-opacity">
        <span className="text-xl font-bold tracking-tighter">MOJE_JMÉNO.DEV</span>
        <div className="space-x-6 text-sm">
          <a href="#" className="hover:text-blue-400 transition">Projekty</a>
          <a href="#" className="hover:text-blue-400 transition">Kontakt</a>
        </div>
      </nav>

      {/* Bento Grid - Hlavní sekce */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[180px]">
        
        {/* KARTA: O Mně (Velká) */}
        <div className="md:col-span-2 md:row-span-2 p-8 rounded-[2rem] bg-zinc-900 border border-white/5 flex flex-col justify-end group hover:border-white/20 transition-all">
          <h1 className="text-4xl font-medium mb-4 tracking-tight">Ahoj, jsem Creative Developer.</h1>
          <p className="text-zinc-500 max-w-sm">Spojuji logiku Pythonu s vizuálním zážitkem moderního webu.</p>
        </div>

        {/* KARTA: Python (Dlouhá) */}
        <div className="md:col-span-2 p-8 rounded-[2rem] bg-zinc-900 border border-white/5 flex items-center justify-between group">
          <div>
            <span className="text-xs uppercase tracking-widest text-blue-500 font-bold">Zkušenost</span>
            <h2 className="text-2xl font-medium mt-1">Python Logic</h2>
          </div>
          <div className="text-4xl opacity-20 group-hover:opacity-100 transition-opacity">🐍</div>
        </div>

        {/* KARTA: Frontend (Malá) */}
        <div className="md:col-span-1 p-8 rounded-[2rem] bg-zinc-900 border border-white/5 flex flex-col justify-center items-center text-center hover:bg-zinc-800/50 transition-colors">
          <span className="text-3xl mb-2">✨</span>
          <span className="text-sm font-medium">Modern UI</span>
        </div>

        {/* KARTA: Status (Malá) */}
        <div className="md:col-span-1 p-8 rounded-[2rem] bg-blue-600 flex flex-col justify-center items-center text-center">
          <span className="text-sm font-bold uppercase tracking-tighter">Dostupný pro</span>
          <span className="text-xl font-medium leading-none">Nové výzvy</span>
        </div>

      </div>
    </div>
  )
}