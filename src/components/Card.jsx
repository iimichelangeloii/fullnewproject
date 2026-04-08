const descriptions = {
  Ноутбук: "в нем пишу код",
  Мышка: "управляю курсором на экране",
  Азбука: "Детство",
  Наушники: "Всегдла с собой в кармане",
  "Мастер и Маргарита": "Любимое произведение",
  "Грин Бабун": "Любимый напиток",
};

function Card({ item }) {
  const title = item.title || item.name || "Без названия";
  const description =
    item.description ||
    item.text ||
    descriptions[title] ||
    "Описание скоро появится";

  return (
    <div className="card">
      {item.image && <img src={item.image} alt={title} />}
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}

export default Card;
