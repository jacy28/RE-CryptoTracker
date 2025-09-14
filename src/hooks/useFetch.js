import { useState, useEffect } from "react";

const useFetch = (url, intervalMs = null) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      const res = await fetch(url);
      if (!res.ok) throw new Error("Network response was not ok");
      const json = await res.json();
      setData(json);
      setError(null);
    } catch (err) {
      setError(err.message);
      setData(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();

    let interval;
    if (intervalMs) {
      interval = setInterval(fetchData, intervalMs);
    }

    return () => clearInterval(interval);
  }, [url, intervalMs]);

  return { data, loading, error };
};

export default useFetch;