function Search({ value, onChange }) {
  return (
    <input
      placeholder="Поиск..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}

export default Search;
