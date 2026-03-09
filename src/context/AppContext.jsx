import { createContext, useMemo, useState } from "react";

export const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [watchlist, setWatchlist] = useState(["bitcoin", "ethereum"]);

  const toggleWatchlist = (assetId) => {
    setWatchlist((current) =>
      current.includes(assetId)
        ? current.filter((item) => item !== assetId)
        : [...current, assetId],
    );
  };

  const contextValue = useMemo(
    () => ({ watchlist, toggleWatchlist }),
    [watchlist],
  );

  return <AppContext.Provider value={contextValue}>{children}</AppContext.Provider>;
}
