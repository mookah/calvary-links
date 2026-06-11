export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-950 via-slate-900 to-amber-600 p-6">
      <div className="max-w-md w-full bg-white/10 backdrop-blur-lg rounded-3xl p-8 text-center border border-white/20">
        <h1 className="text-3xl font-bold text-amber-300">
          Calvary Youth Ministry
        </h1>

        <p className="text-white mt-3 mb-8">
          Watch our latest conference highlights
        </p>

        <div className="space-y-4">
          <a
            href="https://www.instagram.com/reel/DZYJpoMD-c2/?igsh=bnRvMGRjeXB0Zm5k"
            target="_blank"
            className="block w-full bg-pink-600 hover:bg-pink-700 text-white font-bold py-4 rounded-xl"
          >
            📸 Watch on Instagram
          </a>

          <a
            href="https://www.tiktok.com/@calvaryyouthministry/video/7649507024471936264"
            target="_blank"
            className="block w-full bg-black hover:bg-gray-900 text-white font-bold py-4 rounded-xl"
          >
            🎵 Watch on TikTok
          </a>
        </div>
      </div>
    </main>
  );
}