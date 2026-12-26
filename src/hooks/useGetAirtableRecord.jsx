import { useState, useEffect } from "react";
import { getCookie } from "../utils/cookies";

const useGetAirtableRecord = (lookupId) => {
  const [record, setRecord] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Don't make API call if lookupId is null, undefined, or empty
    if (!lookupId) {
      setLoading(false);
      return;
    }

    const fetchData = async () => {
      try {
        const response = await fetch(
          `https://studio-infra-server.fcc.lol/inventory/${encodeURIComponent(
            lookupId
          )}`,
          { headers: { Authorization: `Bearer ${getCookie("authToken")}` } }
        );

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        setRecord(data.record);
      } catch (error) {
        setError(error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [lookupId]);

  return { record, error, loading };
};

export default useGetAirtableRecord;
