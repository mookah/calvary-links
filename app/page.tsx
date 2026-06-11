import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-amber-700 flex items-center justify-center p-4">
      <div className="w-full max-w-md overflow-hidden rounded-3xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl">

        {/* Hero Poster */}
        <div className="relative h-[520px]">
          <Image
            src="/poster.jpg"
            alt="Damascus Encounter 2026"
            fill
            priority
            className="object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />

          <div className="absolute bottom-0 left-0 right-0 p-6 text-center">
            <h1 className="damascus-title text-4xl font-black text-amber-300">
              Damascus Encounter
            </h1>

            <p className="text-white font-semibold mt-2">
              Calvary Youth Ministry
            </p>

            <p className="text-white/80 text-sm mt-1">
              The Damascus Encounter (Even Now)
            </p>
          </div>
        </div>

        {/* Links */}
        <div className="p-6 space-y-4">

          <a
            href="https://www.instagram.com/reel/DZYJpoMD-c2/?igsh=bnRvMGRjeXB0Zm5k"
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full rounded-xl bg-gradient-to-r from-pink-500 to-purple-600 py-4 text-center font-bold text-white transition duration-300 hover:scale-105"
          >
            📸 Watch on Instagram
          </a>

          <a
            href="https://www.tiktok.com/@calvaryyouthministry/video/7649507024471936264"
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full rounded-xl bg-black py-4 text-center font-bold text-white transition duration-300 hover:scale-105"
          >
            🎵 Watch on TikTok
          </a>

          <div className="pt-4 text-center">
            <p className="text-sm text-white/70">
              19–21 June 2026
            </p>

            <p className="text-xs text-white/50 mt-1">
              Season of Deliberate Actions
            </p>
          </div>

        </div>
      </div>
    </main>
  );
}