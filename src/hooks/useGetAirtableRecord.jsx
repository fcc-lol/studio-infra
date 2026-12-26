import { useState, useEffect } from "react";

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
        const url = `https://api.airtable.com/v0/${encodeURIComponent(
          import.meta.env.REACT_APP_AIRTABLE_BASE_ID
        )}/${encodeURIComponent(
          import.meta.env.REACT_APP_AIRTABLE_TABLE_ID
        )}?filterByFormula=ID%3D${encodeURIComponent(lookupId)}`;
        const response = await fetch(url, {
          method: "GET",
          headers: {
            Authorization: `Bearer ${import.meta.env.REACT_APP_AIRTABLE_API_TOKEN}`
          }
        });

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        setRecord(data.records[0]);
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
