function NewsSearch({ value, onChange, isLoading }) {
  return (
    <label className="news-search">
      <span>Search mission feed</span>
      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search space, technology, NASA..."
        disabled={isLoading}
      />
    </label>
  );
}

export default NewsSearch;
