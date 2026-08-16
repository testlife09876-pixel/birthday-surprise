"use client";

import { useRef, useState } from "react";

export default function Home() {
  const [gift, setGift] = useState("Custom Gift");
  const [image, setImage] = useState<string | null>(null);
  const [showQR, setShowQR] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (file) {
      setImage(URL.createObjectURL(file));
      setGift("Custom Gift");
    }
  };

  if (showQR) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-pink-100 via-rose-50 to-purple-100 flex items-center justify-center p-6">
        <div className="w-full max-w-md text-center">
          <div className="text-7xl mb-6">🎁</div>

          <h1 className="text-4xl font-black text-pink-600 mb-4">
            A Special Surprise 💖
          </h1>

          <p className="text-lg text-gray-700 leading-relaxed mb-8">
            Someone has prepared something very special for you...
          </p>

          <div className="bg-white rounded-3xl shadow-xl p-8 mb-6">
            <div className="text-6xl mb-5">💌</div>

            <h2 className="text-2xl font-bold text-gray-800 mb-3">
              {gift} for you!
            </h2>

            <p className="text-gray-600">
              Your birthday surprise is waiting for you. 🎂✨
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowQR(false)}
            className="w-full rounded-2xl bg-pink-500 py-4 text-white font-bold text-lg shadow-lg active:scale-95 transition"
          >
            ← Back
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="relative min-h-screen w-full overflow-hidden bg-gradient-to-br from-pink-100 via-yellow-50 to-purple-100 px-4 py-8 sm:px-6">

      {/* Birthday Decorations */}
      <div className="pointer-events-none absolute left-3 top-4 text-6xl animate-bounce">
        🎈
      </div>

      <div className="pointer-events-none absolute right-4 top-6 text-6xl animate-bounce">
        🎈
      </div>

      <div className="pointer-events-none absolute left-10 top-32 text-4xl">
        🎉
      </div>

      <div className="pointer-events-none absolute right-8 top-44 text-4xl">
        ✨
      </div>

      <div className="pointer-events-none absolute bottom-20 left-4 text-5xl">
        🎈
      </div>

      <div className="pointer-events-none absolute bottom-24 right-5 text-5xl">
        🎊
      </div>

      <div className="pointer-events-none absolute bottom-10 left-1/4 text-3xl">
        ⭐
      </div>

      <div className="pointer-events-none absolute bottom-16 right-1/4 text-3xl">
        🎂
      </div>

      <div className="relative z-10 mx-auto flex min-h-[calc(100vh-4rem)] w-full max-w-5xl flex-col">

        {/* Header */}
        <header className="mb-10 text-center">

          <div className="mb-3 text-7xl drop-shadow-md">
            🎁
          </div>

          <p className="text-xl font-black uppercase tracking-[0.32em] text-pink-600 sm:text-2xl">
            ✨ Create Something Special ✨
          </p>

          <h1 className="mt-3 text-5xl font-black tracking-tight text-gray-800 sm:text-6xl md:text-7xl">
            Birthday Surprise 🎂
          </h1>

          <p className="mx-auto mt-5 max-w-lg text-2xl font-bold leading-relaxed text-gray-700 sm:text-2xl md:text-3xl">
            Create a beautiful birthday experience
            <br className="hidden sm:block" />
            for someone you love. 💕
          </p>

        </header>

        {/* Creator Card */}
        <section className="flex-1 rounded-[2rem] border border-white/80 bg-white/95 p-6 shadow-2xl backdrop-blur-sm sm:p-10">

          {/* Birthday Person */}
          <label className="mb-4 block text-2xl font-extrabold text-gray-800 sm:text-3xl">
            🎂 Birthday Person&apos;s Name
          </label>

          <input
            type="text"
            placeholder="Enter their name..."
            className="mb-8 w-full rounded-2xl border-3 border-gray-300 bg-white px-6 py-5 text-2xl font-bold text-gray-800 outline-none transition placeholder:text-gray-500 focus:border-pink-400 focus:ring-4 focus:ring-pink-100 sm:text-2xl"
          />

          {/* Gift */}
          <label className="mb-5 block text-2xl font-extrabold text-gray-800 sm:text-3xl">
            🎁 Choose a Birthday Gift
          </label>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5">

            {[
              ["🍫", "Chocolate"],
              ["🌹", "Roses"],
              ["🧸", "Teddy Bear"],
              ["🎂", "Cake"],
              ["💐", "Flowers"],
              ["✨", "Custom Gift"],
            ].map(([emoji, name]) => (
              <button
                key={name}
                type="button"
                onClick={() => setGift(name)}
                className={`min-h-[140px] rounded-2xl border-3 p-5 text-left transition-all active:scale-95 ${
                  gift === name
                    ? "border-pink-400 bg-gradient-to-br from-pink-50 to-rose-100 shadow-lg shadow-pink-200"
                    : "border-gray-300 bg-white hover:border-pink-300"
                }`}
              >

                <div className="text-5xl">
                  {emoji}
                </div>

                <div className="mt-3 text-2xl font-extrabold text-gray-800">
                  {name}
                </div>

                {gift === name && (
                  <div className="mt-2 text-lg font-extrabold text-pink-600">
                    Selected ✓
                  </div>
                )}

              </button>
            ))}

          </div>

          {/* Custom Image */}
          {gift === "Custom Gift" && (
            <div className="mt-8 rounded-2xl border-3 border-dashed border-pink-300 bg-gradient-to-br from-pink-50 to-purple-50 p-7">

              <p className="text-2xl font-extrabold text-gray-800 sm:text-3xl">
                🖼️ Add Your Custom Gift
              </p>

              <p className="mt-3 text-xl font-semibold text-gray-600">
                Choose a special birthday photo from your gallery.
              </p>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImage}
                className="hidden"
              />

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="mt-5 w-full rounded-2xl bg-gradient-to-r from-white to-pink-50 px-6 py-5 text-2xl font-extrabold text-pink-600 shadow-lg transition active:scale-95 border-2 border-pink-300"
              >
                📷 Choose Image
              </button>

              {image && (
                <div className="mt-5 overflow-hidden rounded-2xl bg-white p-3 shadow-md border-2 border-gray-200">

                  <img
                    src={image}
                    alt="Custom birthday gift"
                    className="mx-auto max-h-72 w-full rounded-xl object-contain"
                  />

                  <button
                    type="button"
                    onClick={() => setImage(null)}
                    className="mt-4 w-full py-3 text-xl font-bold text-red-600"
                  >
                    ✕ Remove Image
                  </button>

                </div>
              )}

            </div>
          )}

          {/* Message */}
          <div className="mt-8">

            <label className="mb-4 block text-2xl font-extrabold text-gray-800 sm:text-3xl">
              💌 Personal Birthday Message
            </label>

            <textarea
              placeholder="Write a beautiful birthday message..."
              rows={8}
              className="w-full resize-none rounded-2xl border-3 border-gray-300 bg-white px-6 py-5 text-2xl font-semibold leading-relaxed text-gray-800 outline-none placeholder:text-gray-500 focus:border-pink-400 focus:ring-4 focus:ring-pink-100 sm:text-2xl"
            />

          </div>

          {/* Your Name */}
          <div className="mt-8">

            <label className="mb-4 block text-2xl font-extrabold text-gray-800 sm:text-3xl">
              👤 Your Name{" "}
              <span className="text-lg font-semibold text-gray-500">
                (optional)
              </span>
            </label>

            <input
              type="text"
              placeholder="Your name..."
              className="w-full rounded-2xl border-3 border-gray-300 bg-white px-6 py-5 text-2xl font-bold text-gray-800 outline-none placeholder:text-gray-500 focus:border-pink-400 focus:ring-4 focus:ring-pink-100 sm:text-2xl"
            />

          </div>

          {/* Buttons */}
          <button
            type="button"
            className="mt-9 w-full rounded-2xl border-3 border-pink-400 bg-white py-6 text-2xl font-black text-pink-600 transition active:scale-[0.98] sm:text-3xl sm:py-7"
          >
            👀 Preview Surprise
          </button>

          <button
            type="button"
            onClick={() => setShowQR(true)}
            className="mt-5 w-full rounded-2xl bg-gradient-to-r from-pink-500 to-rose-500 py-6 text-2xl font-black text-white shadow-xl shadow-pink-300 transition active:scale-[0.98] sm:text-3xl sm:py-7"
          >
            🎉 Generate QR Code
          </button>

        </section>

        {/* Footer */}
        <p className="py-8 text-center text-xl font-bold text-gray-600">
          Made with love for a very special birthday ❤️🎂
        </p>

      </div>
    </main>
  );
}
