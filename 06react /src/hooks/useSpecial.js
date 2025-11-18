import { useEffect, useState } from "react";

export function useSpecialChai() {
  const [chai, setChai] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  useEffect(() => {
    fetch("/api/v1/users")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch special chai");
        return res.json();
      })
      .then((data) => {
        setChai(data);
        setLoading(false);
      })
      .catch((error) => {
        setError(error.message || "Something went wrong");
        setLoading(false);
      });
  }, []);

  return { chai, loading, error };
}
