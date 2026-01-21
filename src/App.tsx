function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 to-amber-50 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full text-center space-y-8">
        <div className="space-y-2">
          <h1 className="text-5xl md:text-6xl font-light text-gray-800 tracking-wide">
            Arya & Mahika
          </h1>
          <p className="text-gray-500 text-sm tracking-widest uppercase">1.5 Years of Forever</p>
        </div>

        <div className="relative group">
          <img
            src="/image.png"
            alt="Arya and Mahika"
            className="w-full rounded-lg shadow-2xl"
          />
        </div>

        <div className="space-y-6 pt-4">
          <h2 className="text-3xl md:text-4xl font-light text-gray-700">
            Happy Monthaversary
          </h2>
          <p className="text-2xl md:text-3xl text-rose-600 font-light italic">
            my marathi mulgi
          </p>

          <div className="max-w-lg mx-auto space-y-4 text-gray-600 font-light leading-relaxed">
            <p>
              Every moment with you feels like home. From the first day to today, you've filled my life with warmth, laughter, and endless memories.
            </p>
            <p className="text-rose-700 italic">
              Tu mazhe pran, tu mazhe jivana
            </p>
            <p>
              Thank you for being my constant, my partner, and my person. Here's to us, to all the moments we've shared, and to all the adventures still waiting for us.
            </p>
            <p className="text-rose-700 italic">
              Tuzya premane mala sukhi
            </p>
            <p className="text-sm text-gray-500 pt-2">
              Forever starts now. I love you, always. Sada, sada.
            </p>
          </div>
        </div>

        <div className="pt-4 text-gray-400 text-xs tracking-wide">
          1.5 years, countless smiles, infinite love
        </div>
      </div>
    </div>
  );
}

export default App;
