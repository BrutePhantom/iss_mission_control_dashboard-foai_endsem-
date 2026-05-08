import ErrorMessage from "./ErrorMessage.jsx";
import Loader from "./Loader.jsx";

function Astronauts({ astronauts, loading, error, onRetry }) {
  return (
    <section className="panel astronauts-panel">
      <div className="panel-header">
        <div>
          <p className="eyebrow">Crew manifest</p>
          <h2>People in Space</h2>
        </div>
        <span className="panel-badge">{astronauts.total || 0} total</span>
      </div>

      {loading && <Loader message="Loading astronaut manifest..." />}

      {!loading && error && <ErrorMessage message={error} onRetry={onRetry} />}

      {!loading && !error && astronauts.people.length === 0 && (
        <div className="empty-state">No astronaut data available right now.</div>
      )}

      {!loading && !error && astronauts.people.length > 0 && (
        <div className="astronaut-grid">
          {astronauts.people.map((person) => (
            <article className="astronaut-card" key={`${person.name}-${person.craft}`}>
              <div className="avatar-circle">{person.name.charAt(0)}</div>
              <div>
                <strong>{person.name}</strong>
                <span>{person.craft || "Spacecraft unavailable"}</span>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default Astronauts;
