import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import List from "./components/List";
import Search from "./components/Search";

function App() {
  const [data, setData] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    axios
      .get("https://gettotawer.lightboxapi.ru/data")
      .then((res) => {
        setData(Array.isArray(res.data) ? res.data : res.data.data || []);
      })
      .catch(() => {
        setError("Ошибка загрузки данных");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const filtered = useMemo(() => {
    if (!Array.isArray(data)) return [];

    return data.filter((item) => {
      const title = item.title || item.name || "";
      const description = item.description || item.text || "";

      return (
        title.toLowerCase().includes(search.toLowerCase()) ||
        description.toLowerCase().includes(search.toLowerCase())
      );
    });
  }, [data, search]);

  if (loading) return <h2>Загрузка...</h2>;
  if (error) return <h2>{error}</h2>;

  return (
    <div className="container">
      <h1>Карточки</h1>
      <Search value={search} onChange={setSearch} />
      <p>Найдено: {filtered.length}</p>
      <List data={filtered} />
    </div>
  );
}

export default App;
