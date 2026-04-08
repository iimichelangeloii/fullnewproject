import Card from "./Card";

function List({ data }) {
  if (!data || !data.length) return <p>Ничего не найдено</p>;

  return (
    <div className="grid">
      {data.map((item, i) => (
        <Card key={i} item={item} />
      ))}
    </div>
  );
}

export default List;
