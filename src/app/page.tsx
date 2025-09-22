export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-b from-gray-900 to-black text-white">
      {/* Logo */}
      <div className="mb-6">
        <img
          src="/logo.svg"
          alt="HiTech Logo"
          className="w-40 h-40 md:w-56 md:h-56 drop-shadow-lg"
        />
      </div>

      {/* Title */}
      <h1 className="text-4xl md:text-6xl font-bold text-center mb-4">
        Token Teknologi Tinggi
      </h1>
      <h2 className="text-xl md:text-2xl text-gray-300 text-center mb-8">
        Masa Depan Teknologi Terdesentralisasi
      </h2>

      {/* Contract Info */}
      <div className="bg-gray-800 rounded-xl p-4 md:p-6 shadow-lg mb-6">
        <h3 className="text-lg font-semibold mb-2">Kontrak Token</h3>
        <code className="text-green-400 break-all">
          0xea0C6476437b046C464e3b9E75A865B6A3A1c925
        </code>
      </div>

      {/* Tokenomics */}
      <div className="bg-gray-800 rounded-xl p-4 md:p-6 shadow-lg mb-6">
        <h3 className="text-lg font-semibold mb-2">Tokenomics</h3>
        <p className="text-xl text-blue-400 font-bold">40,252,015</p>
      </div>

      {/* Links */}
      <div className="flex gap-4">
        <a
          href="https://t.me/hitechcryptography"
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg shadow-md"
        >
          Bergabung Telegram
        </a>
        <a
          href="mailto:htccryptography@protonmail.com"
          className="px-4 py-2 bg-green-600 hover:bg-green-700 rounded-lg shadow-md"
        >
          Kontak Email
        </a>
      </div>
    </main>
  );
}
