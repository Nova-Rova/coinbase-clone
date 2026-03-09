import { useMemo, useState } from "react";
import CryptoRow from "../components/crypto/CryptoRow";
import { trendingAssets } from "../data/mockData";

function Explore({ watchlist, onToggleWatchlist }) {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredAssets = useMemo(() => {
    const input = searchTerm.trim().toLowerCase();
    if (!input) return trendingAssets;

    return trendingAssets.filter(
      (asset) =>
        asset.name.toLowerCase().includes(input) || asset.symbol.toLowerCase().includes(input),
    );
  }, [searchTerm]);

  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900">Explore crypto prices</h1>
      <p className="mt-3 text-slate-600">Track market data and curate your watchlist with live-style frontend interactions.</p>

      <div className="mt-7">
        <input
          type="text"
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
          placeholder="Search by asset name or symbol"
          className="w-full rounded-xl border border-[#d7deeb] bg-white px-4 py-3 text-sm outline-none ring-[#0052ff] focus:ring-2"
        />
      </div>

      <div className="mt-7 overflow-x-auto rounded-2xl border border-[#e9edf5] bg-white">
        <table className="w-full min-w-[700px] border-collapse">
          <thead className="bg-[#f8faff] text-left text-xs uppercase tracking-wider text-slate-500">
            <tr>
              <th className="px-3 py-3">#</th>
              <th className="px-3 py-3">Asset</th>
              <th className="px-3 py-3">Price</th>
              <th className="px-3 py-3">Change</th>
              <th className="hidden px-3 py-3 lg:table-cell">Market Cap</th>
              <th className="hidden px-3 py-3 lg:table-cell">Volume</th>
              <th className="px-3 py-3 text-right">Watchlist</th>
            </tr>
          </thead>
          <tbody>
            {filteredAssets.map((asset) => (
              <CryptoRow
                key={asset.id}
                asset={asset}
                inWatchlist={watchlist.includes(asset.id)}
                onToggleWatchlist={onToggleWatchlist}
              />
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default Explore;
