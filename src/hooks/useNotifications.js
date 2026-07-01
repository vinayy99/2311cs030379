import { useEffect, useState } from "react";
import { fetchNotifications } from "../api/notifications";

export function useNotifications(page, filter) {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    loadNotifications();
  }, [page, filter]);

  async function loadNotifications() {
    try {
      setLoading(true);
      setError(null);

      const data = await fetchNotifications(page, 10, filter);

      setNotifications(data);

      setTotalPages(Math.max(1, Math.ceil(data.length / 10)));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return {
    notifications,
    totalPages,
    loading,
    error,
  };
}