function Loader({ message = "Receiving telemetry..." }) {
  return (
    <div className="loader-card">
      <div className="loader-spinner" aria-hidden="true"></div>
      <p>{message}</p>
    </div>
  );
}

export default Loader;
