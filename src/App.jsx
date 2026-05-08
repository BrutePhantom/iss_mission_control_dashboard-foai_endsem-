import { useEffect, useRef, useState } from "react";
import { ToastContainer } from "react-toastify";
import Astronauts from "./components/Astronauts.jsx";
import ChatbotButton from "./components/ChatbotButton.jsx";
import ChatbotWindow from "./components/ChatbotWindow.jsx";
import ErrorMessage from "./components/ErrorMessage.jsx";
import ISSInfoCards from "./components/ISSInfoCards.jsx";
import ISSMap from "./components/ISSMap.jsx";
import Loader from "./components/Loader.jsx";
import Navbar from "./components/Navbar.jsx";
import NewsSection from "./components/NewsSection.jsx";
import RefreshControls from "./components/RefreshControls.jsx";
import SpeedChart from "./components/SpeedChart.jsx";
import { showErrorToast, showInfoToast, showSuccessToast } from "./components/ToastMessage.jsx";
import { fetchAstronauts } from "./services/astronautService.js";
import { fetchISSPosition } from "./services/issService.js";
import { fetchLocationName } from "./services/reverseGeoService.js";
import calculateSpeed from "./utils/calculateSpeed.js";
import { formatTime } from "./utils/formatTime.js";

const REFRESH_SECONDS = 15;

function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem("theme") || "dark");
  const [currentPosition, setCurrentPosition] = useState(null);
  const [positions, setPositions] = useState([]);
  const [speed, setSpeed] = useState(null);
  const [speedReadings, setSpeedReadings] = useState([]);
  const [locationName, setLocationName] = useState("Over ocean / remote area");
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [issLoading, setIssLoading] = useState(true);
  const [issError, setIssError] = useState("");
  const [astronauts, setAstronauts] = useState({ total: 0, people: [] });
  const [astronautsLoading, setAstronautsLoading] = useState(true);
  const [astronautsError, setAstronautsError] = useState("");
  const [newsArticles, setNewsArticles] = useState([]);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const positionsRef = useRef([]);

  useEffect(() => {
    document.body.className = `${theme}-theme`;
    localStorage.setItem("theme", theme);
  }, [theme]);

  async function loadISSPosition(showToast = false) {
    setIssLoading(true);
    setIssError("");

    try {
      // Fetch the latest ISS coordinates from Open Notify.
      const nextPosition = await fetchISSPosition();
      const previousPosition = positionsRef.current[positionsRef.current.length - 1];
      const updatedPositions = [...positionsRef.current, nextPosition].slice(-15);

      positionsRef.current = updatedPositions;

      // Speed needs two positions and the time between them.
      if (previousPosition) {
        const timeDiffSeconds = nextPosition.timestamp - previousPosition.timestamp;

        if (timeDiffSeconds > 0) {
          const nextSpeed = calculateSpeed(previousPosition, nextPosition, timeDiffSeconds);
          setSpeed(nextSpeed);
          setSpeedReadings((previousReadings) => [
            ...previousReadings,
            {
              time: formatTime(nextPosition.timestamp),
              speed: Math.round(nextSpeed)
            }
          ].slice(-30));
        }
      }

      setPositions(updatedPositions);
      setCurrentPosition(nextPosition);

      try {
        const nextLocationName = await fetchLocationName(nextPosition.lat, nextPosition.lng);
        setLocationName(nextLocationName || "Over ocean / remote area");
      } catch {
        setLocationName("Over ocean / remote area");
      }

      if (showToast) {
        showSuccessToast("ISS telemetry refreshed");
      }
    } catch (error) {
      setIssError(error.message || "Unable to fetch ISS data");
      showErrorToast("Unable to fetch ISS data");
    } finally {
      setIssLoading(false);
    }
  }

  async function loadAstronauts() {
    setAstronautsLoading(true);
    setAstronautsError("");

    try {
      const data = await fetchAstronauts();
      setAstronauts(data);
    } catch (error) {
      setAstronautsError(
        error.message || "Unable to fetch astronaut data. The public Open Notify astronaut API may be blocked or temporarily unavailable."
      );
      showErrorToast("Unable to fetch astronaut data");
    } finally {
      setAstronautsLoading(false);
    }
  }

  useEffect(() => {
    loadISSPosition();
    loadAstronauts();
  }, []);

  useEffect(() => {
    if (!autoRefresh) {
      return undefined;
    }

    // This interval keeps the dashboard live by refreshing every 15 seconds.
    const intervalId = setInterval(() => {
      loadISSPosition();
    }, REFRESH_SECONDS * 1000);

    // Clearing the interval prevents duplicate timers when auto-refresh changes.
    return () => clearInterval(intervalId);
  }, [autoRefresh]);

  function handleThemeToggle() {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    showInfoToast(`${nextTheme === "dark" ? "Dark" : "Light"} mode enabled`);
  }

  function handleAutoRefreshToggle() {
    setAutoRefresh((currentValue) => {
      const nextValue = !currentValue;
      showInfoToast(`Auto-refresh ${nextValue ? "enabled" : "disabled"}`);
      return nextValue;
    });
  }

  return (
    <>
      <Navbar
        theme={theme}
        onThemeToggle={handleThemeToggle}
        lastUpdated={currentPosition ? formatTime(currentPosition.timestamp) : ""}
      />

      <main className="dashboard">
        <section className="hero-strip">
          <div>
            <p className="eyebrow">Real-time tracking only</p>
            <h2>International Space Station Operations Board</h2>
            <p>
              Live map telemetry, orbital velocity, trajectory history, and current space crew.
            </p>
          </div>

          <RefreshControls
            autoRefresh={autoRefresh}
            onToggleAutoRefresh={handleAutoRefreshToggle}
            onManualRefresh={() => loadISSPosition(true)}
            isLoading={issLoading}
          />
        </section>

        {issLoading && !currentPosition && <Loader />}

        {issError && !currentPosition && (
          <ErrorMessage message={issError} onRetry={() => loadISSPosition(true)} />
        )}

        <ISSInfoCards
          position={currentPosition}
          speed={speed}
          locationName={locationName}
          trackedCount={positions.length}
        />

        <section className="mission-grid">
          <ISSMap currentPosition={currentPosition} positions={positions} speed={speed} />
          <SpeedChart speedReadings={speedReadings} />
        </section>

        <Astronauts
          astronauts={astronauts}
          loading={astronautsLoading}
          error={astronautsError}
          onRetry={loadAstronauts}
        />

        <NewsSection onArticlesChange={setNewsArticles} />
      </main>

      <ChatbotWindow
        isOpen={isChatOpen}
        onClose={() => setIsChatOpen(false)}
        dashboardData={{
          currentPosition,
          speed,
          locationName,
          trackedCount: positions.length,
          astronauts,
          newsArticles
        }}
      />
      <ChatbotButton isOpen={isChatOpen} onClick={() => setIsChatOpen((open) => !open)} />

      <ToastContainer />
    </>
  );
}

export default App;
