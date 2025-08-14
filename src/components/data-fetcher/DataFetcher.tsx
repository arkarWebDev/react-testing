import { useEffect, useState } from "react";
import { fetchData } from "../../utils/api";

function DataFetcher() {
  const [data, setData] = useState<string | null>(null);

  useEffect(() => {
    fetchData().then((res) => setData(res.message));
  }, []);

  return (
    <div>
      <h1>Data : </h1>
      <p data-testid="result">{data || "fetching ..."}</p>
    </div>
  );
}

export default DataFetcher;
