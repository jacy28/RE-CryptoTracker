import { useCurrency } from "../context/CurrencyContext.jsx";
import useFetch from "../hooks/useFetch.js"
import { useState } from "react";

const coins = ["bitcoin", "ethereum", "dogecoin"];

export const CryptoDashboard = () => {
  const { currency, setCurrency } = useCurrency();
  const [selectedCoins] = useState(coins);

  const currencySymbol = {
    USD: "$",
    INR: "₹",
    GBP: "£",
  }[currency];

  const url = `https://api.coingecko.com/api/v3/simple/price?ids=${selectedCoins.join(
    ","
  )}&vs_currencies=${currency.toLowerCase()}`;

  const { data, loading, error } = useFetch(url, 10000); // auto-refresh every 10s

  return (
    <div className="min-h-screen bg-gradient-to-r from-purple-600 to-indigo-500 text-white p-6">
      <div className="container mx-auto">
        <h1 className="text-4xl font-bold mb-6 text-center">Crypto Tracker</h1>

        {/* Currency Selector */}
        <div className="flex justify-center mb-6 gap-4">
          {["USD", "INR", "GBP"].map((cur) => (
            <button
              key={cur}
              onClick={() => setCurrency(cur)}
              className={`px-4 py-2 rounded-full font-semibold transition ${
                currency === cur
                  ? "bg-white text-purple-700"
                  : "bg-purple-800 text-white hover:bg-purple-700"
              }`}
            >
              {cur}
            </button>
          ))}
        </div>

        {/* Dashboard */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {loading && <p className="text-center col-span-3">Loading...</p>}
          {error && <p className="text-center col-span-3 text-red-300">{error}</p>}
          {data &&
            selectedCoins.map((coin) => (
              <div
                key={coin}
                className="bg-white/20 backdrop-blur-md rounded-xl p-6 flex flex-col items-center shadow-lg transform transition hover:scale-105"
              >
                <h2 className="text-2xl font-bold capitalize mb-2">{coin}</h2>
                <p className="text-lg">
                  {currencySymbol}
                  {data[coin][currency.toLowerCase()]}
                </p>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
};
