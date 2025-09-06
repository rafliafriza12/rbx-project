import PublicLayout from "../layout";

// Dummy data leaderboard
const buyers = [
  { username: "BaimPaok", total: 1200 },
  { username: "RobuxKing", total: 950 },
  { username: "GamerPro", total: 800 },
  { username: "SultanRBX", total: 700 },
  { username: "PlayerOne", total: 650 },
];

export default function LeaderboardPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh]">
      <h1 className="text-4xl font-bold text-yellow-400 mb-6 drop-shadow">
        Leaderboard Pembeli
      </h1>
      <p className="mb-8 text-lg text-gray-300">
        Top 5 pembeli dengan total pembelian terbanyak
      </p>
      <div className="w-full max-w-xl bg-gray-800 rounded-lg shadow-lg p-6">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-gray-700">
              <th className="py-2 px-4 text-yellow-300">#</th>
              <th className="py-2 px-4">Username</th>
              <th className="py-2 px-4">Total Pembelian</th>
            </tr>
          </thead>
          <tbody>
            {buyers.map((buyer, idx) => (
              <tr key={buyer.username} className="hover:bg-gray-700 transition">
                <td className="py-2 px-4 font-bold text-yellow-300">
                  {idx + 1}
                </td>
                <td className="py-2 px-4">{buyer.username}</td>
                <td className="py-2 px-4">{buyer.total} Robux</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
