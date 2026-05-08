function ISSInfoCards({ position, speed, locationName, trackedCount }) {
  const cards = [
    {
      label: "Latitude",
      value: position ? position.lat.toFixed(4) : "--",
      detail: "degrees north/south"
    },
    {
      label: "Longitude",
      value: position ? position.lng.toFixed(4) : "--",
      detail: "degrees east/west"
    },
    {
      label: "Speed",
      value: speed ? `${Math.round(speed).toLocaleString()} km/h` : "Calculating",
      detail: "from latest orbit points"
    },
    {
      label: "Tracked Positions",
      value: trackedCount,
      detail: "latest 15 map points"
    }
  ];

  return (
    <section className="info-grid" aria-label="ISS telemetry cards">
      {cards.map((card) => (
        <article className="info-card" key={card.label}>
          <span>{card.label}</span>
          <strong>{card.value}</strong>
          <small>{card.detail}</small>
        </article>
      ))}

      <article className="info-card location-card">
        <span>Nearest Location</span>
        <strong>{locationName || "Over ocean / remote area"}</strong>
        <small>reverse geocoded from current ISS coordinates</small>
      </article>
    </section>
  );
}

export default ISSInfoCards;
