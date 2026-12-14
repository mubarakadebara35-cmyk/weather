
import React, { useEffect, useMemo, useState } from "react";
import "./App.css";

const GEO_URL = "https://geocoding-api.open-meteo.com/v1/search";
const WEATHER_URL = "https://api.open-meteo.com/v1/forecast";

const weatherInfo = (code) => {
  if (code === 0) return { label: "Clear sky", type: "clear" };
  if ([1, 2].includes(code)) return { label: "Partly cloudy", type: "cloudy" };
  if (code === 3) return { label: "Overcast", type: "cloudy" };
  if ([45, 48].includes(code)) return { label: "Foggy conditions", type: "fog" };
  if ([51, 53, 55, 56, 57].includes(code)) return { label: "Drizzle", type: "rain" };
  if ([61, 63, 65, 66, 67].includes(code)) return { label: "Rain showers", type: "rain" };
  if ([71, 73, 75, 77].includes(code)) return { label: "Snowfall", type: "snow" };
  if ([80, 81, 82].includes(code)) return { label: "Rain showers", type: "rain" };
  if ([85, 86].includes(code)) return { label: "Snow showers", type: "snow" };
  if ([95, 96, 99].includes(code)) return { label: "Thunderstorm", type: "storm" };
  return { label: "Weather conditions", type: "cloudy" };
};

function WeatherIcon({ code = 0, size = 54 }) {
  const type = weatherInfo(code).type;

  return (
    <svg
      className={`weather-symbol symbol-${type}`}
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label={weatherInfo(code).label}
    >
      {type === "clear" && (
        <>
          <circle cx="50" cy="50" r="19" fill="currentColor" />
          <g stroke="currentColor" strokeWidth="5" strokeLinecap="round">
            <path d="M50 7V18M50 82V93M7 50H18M82 50H93" />
            <path d="M20 20L28 28M72 72L80 80M80 20L72 28M28 72L20 80" />
          </g>
        </>
      )}

      {type === "cloudy" && (
        <>
          <circle cx="39" cy="37" r="17" fill="#EBCB78" />
          <path
            d="M24 69H73C85 69 91 61 91 51C91 41 83 34 73 34C71 20 59 13 47 17C36 20 31 29 31 39C19 38 10 46 10 56C10 64 16 69 24 69Z"
            fill="#DDE9DE"
          />
        </>
      )}

      {type === "fog" && (
        <>
          <path
            d="M25 48C25 35 35 27 48 27C59 27 67 33 70 43C82 42 90 49 90 59C90 67 84 72 75 72H25C15 72 10 66 10 59C10 53 15 48 25 48Z"
            fill="#C9D7CC"
          />
          <g stroke="currentColor" strokeWidth="4" strokeLinecap="round">
            <path d="M18 81H74M31 91H87" />
          </g>
        </>
      )}

      {type === "rain" && (
        <>
          <path
            d="M25 55C13 55 10 47 10 40C10 30 19 23 30 25C35 9 57 7 68 20C72 24 74 29 74 34C85 33 92 40 92 49C92 58 85 63 75 63H25Z"
            fill="#B9D1D0"
          />
          <g stroke="#65C8B0" strokeWidth="5" strokeLinecap="round">
            <path d="M32 72L26 85M53 72L47 85M74 72L68 85" />
          </g>
        </>
      )}

      {type === "storm" && (
        <>
          <path
            d="M25 54C13 54 10 46 10 39C10 29 19 22 30 24C35 8 57 6 68 19C72 23 74 28 74 33C85 32 92 39 92 48C92 57 85 62 75 62H25Z"
            fill="#C3C9C8"
          />
          <path d="M53 59L38 79H51L44 96L70 68H56L64 59Z" fill="#F2C75C" />
        </>
      )}

      {type === "snow" && (
        <>
          <path
            d="M25 55C13 55 10 47 10 40C10 30 19 23 30 25C35 9 57 7 68 20C72 24 74 29 74 34C85 33 92 40 92 49C92 58 85 63 75 63H25Z"
            fill="#DDE9EA"
          />
          <g fill="#8FD6E4">
            <circle cx="29" cy="78" r="4" />
            <circle cx="51" cy="84" r="4" />
            <circle cx="73" cy="77" r="4" />
          </g>
        </>
      )}
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="10.8" cy="10.8" r="6.8" stroke="currentColor" strokeWidth="1.8" />
      <path d="M16 16L21 21" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M19 10C19 15 12 21 12 21S5 15 5 10A7 7 0 1 1 19 10Z" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="12" cy="10" r="2.2" stroke="currentColor" strokeWidth="1.7" />
    </svg>
  );
}

function WindIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M3 8H15C18 8 18 4 15 4C13.5 4 13 5 13 5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M3 12H20C23 12 23 16 20 16C18.5 16 18 15 18 15" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M3 16H10" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

function DropIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 3C12 3 5 11 5 15.5A7 7 0 0 0 19 15.5C19 11 12 3 12 3Z" stroke="currentColor" strokeWidth="1.7" />
      <path d="M9 16C9 17.7 10.3 19 12 19" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

function SunIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.7" />
      <path d="M12 2V4M12 20V22M4.9 4.9L6.3 6.3M17.7 17.7L19.1 19.1M2 12H4M20 12H22M4.9 19.1L6.3 17.7M17.7 6.3L19.1 4.9" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

function getTimeLabel(time) {
  return new Date(time).toLocaleTimeString("en-US", {
    hour: "numeric",
    hour12: true
  });
}

function getDayLabel(date, index) {
  if (index === 0) return "Today";
  if (index === 1) return "Tomorrow";

  return new Date(`${date}T12:00:00`).toLocaleDateString("en-US", {
    weekday: "long"
  });
}

function formatTime(time) {
  if (!time) return "--:--";

  return new Date(time).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true
  });
}

function formatDate(date) {
  return new Date(`${date}T12:00:00`).toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric"
  });
}

function TemperatureChart({ hourly, unit }) {
  const values = hourly.slice(0, 12).map((item) => item.temperature);
  const min = Math.min(...values) - 2;
  const max = Math.max(...values) + 2;
  const range = max - min || 1;

  const points = values.map((value, index) => {
    const x = 20 + (index / Math.max(values.length - 1, 1)) * 760;
    const y = 155 - ((value - min) / range) * 115;
    return `${x},${y}`;
  });

  const line = points.join(" ");
  const area = `20,175 ${line} 780,175`;

  return (
    <div className="chart-panel">
      <div className="chart-heading">
        <div>
          <span className="mini-label">TEMPERATURE MOVEMENT</span>
          <h3>Today's temperature</h3>
        </div>
        <span className="chart-unit">{unit === "celsius" ? "°C" : "°F"}</span>
      </div>

      <div className="chart-wrap">
        <svg viewBox="0 0 800 205" preserveAspectRatio="none" className="temperature-chart">
          <defs>
            <linearGradient id="temperatureFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#B8D66B" stopOpacity=".3" />
              <stop offset="100%" stopColor="#B8D66B" stopOpacity="0" />
            </linearGradient>
          </defs>

          {[40, 85, 130, 175].map((y) => (
            <line key={y} x1="20" x2="780" y1={y} y2={y} className="chart-grid-line" />
          ))}

          <polygon points={area} fill="url(#temperatureFill)" />
          <polyline points={line} className="chart-line" />

          {points.map((point, index) => {
            const [x, y] = point.split(",");
            return (
              <circle
                key={index}
                cx={x}
                cy={y}
                r="4"
                className="chart-point"
              />
            );
          })}
        </svg>
      </div>

      <div className="chart-times">
        {hourly.slice(0, 12).filter((_, index) => index % 2 === 0).map((item) => (
          <span key={item.time}>{getTimeLabel(item.time)}</span>
        ))}
      </div>
    </div>
  );
}

function App() {
  const [location, setLocation] = useState({
    name: "Lagos",
    country: "Nigeria",
    latitude: 6.5244,
    longitude: 3.3792,
    timezone: "Africa/Lagos"
  });

  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [unit, setUnit] = useState("celsius");
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [searching, setSearching] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const temperatureSymbol = unit === "celsius" ? "°C" : "°F";

  const temperature = (value) => {
    if (value === null || value === undefined) return "--";
    const result = unit === "fahrenheit" ? (value * 9) / 5 + 32 : value;
    return Math.round(result);
  };

  const speed = (value) => {
    if (value === null || value === undefined) return "--";
    return unit === "fahrenheit"
      ? `${(value * 0.621371).toFixed(1)} mph`
      : `${Math.round(value)} km/h`;
  };

  const loadWeather = async (place) => {
    setLoading(true);
    setError("");
    setShowSuggestions(false);

    try {
      const params = new URLSearchParams({
        latitude: place.latitude,
        longitude: place.longitude,
        current: [
          "temperature_2m",
          "relative_humidity_2m",
          "apparent_temperature",
          "is_day",
          "precipitation",
          "weather_code",
          "cloud_cover",
          "pressure_msl",
          "wind_speed_10m",
          "wind_direction_10m"
        ].join(","),
        hourly: [
          "temperature_2m",
          "relative_humidity_2m",
          "precipitation_probability",
          "precipitation",
          "weather_code",
          "wind_speed_10m",
          "uv_index"
        ].join(","),
        daily: [
          "weather_code",
          "temperature_2m_max",
          "temperature_2m_min",
          "sunrise",
          "sunset",
          "uv_index_max",
          "precipitation_probability_max",
          "wind_speed_10m_max"
        ].join(","),
        timezone: place.timezone || "auto",
        forecast_days: "7",
        forecast_hours: "24"
      });

      const response = await fetch(`${WEATHER_URL}?${params}`);

      if (!response.ok) {
        throw new Error("Weather data could not be retrieved.");
      }

      const data = await response.json();

      if (!data.current || !data.daily || !data.hourly) {
        throw new Error("The weather service returned incomplete information.");
      }

      setWeather(data);
      setLocation(place);
      setQuery("");
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadWeather(location);
    // Initial location is loaded once.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (query.trim().length < 2) {
      setSuggestions([]);
      return;
    }

    const controller = new AbortController();

    const timer = setTimeout(async () => {
      setSearching(true);

      try {
        const params = new URLSearchParams({
          name: query.trim(),
          count: "6",
          language: "en",
          format: "json"
        });

        const response = await fetch(`${GEO_URL}?${params}`, {
          signal: controller.signal
        });

        const data = await response.json();
        setSuggestions(data.results || []);
        setShowSuggestions(true);
      } catch (err) {
        if (err.name !== "AbortError") {
          setSuggestions([]);
        }
      } finally {
        setSearching(false);
      }
    }, 350);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query]);

  const chooseCity = (city) => {
    const place = {
      name: city.name,
      country: city.country || "",
      admin: city.admin1 || "",
      latitude: city.latitude,
      longitude: city.longitude,
      timezone: city.timezone || "auto"
    };

    loadWeather(place);
  };

  const searchCity = (event) => {
    event.preventDefault();

    if (suggestions.length > 0) {
      chooseCity(suggestions[0]);
      return;
    }

    if (query.trim().length < 2) {
      setError("Enter a city name to search.");
    }
  };

  const useMyLocation = () => {
    setError("");

    if (!navigator.geolocation) {
      setError("Your browser does not support location services.");
      return;
    }

    setLoading(true);

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;

        try {
          const params = new URLSearchParams({
            latitude,
            longitude,
            count: "1",
            language: "en",
            format: "json"
          });

          const response = await fetch(`${GEO_URL}?${params}`);
          const data = await response.json();
          const result = data.results?.[0];

          const place = {
            name: result?.name || "Your location",
            country: result?.country || "",
            admin: result?.admin1 || "",
            latitude,
            longitude,
            timezone: result?.timezone || "auto"
          };

          await loadWeather(place);
        } catch {
          await loadWeather({
            name: "Your location",
            country: "",
            latitude,
            longitude,
            timezone: "auto"
          });
        }
      },
      () => {
        setLoading(false);
        setError("Location permission was denied or unavailable.");
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  const current = weather?.current;
  const daily = weather?.daily;
  const hourly = weather?.hourly;

  const currentCondition = current ? weatherInfo(current.weather_code) : null;

  const currentHourIndex = useMemo(() => {
    if (!hourly || !current) return 0;

    const index = hourly.time.findIndex((time) => time >= current.time);
    return index < 0 ? 0 : index;
  }, [hourly, current]);

  const hourlyForecast = useMemo(() => {
    if (!hourly) return [];

    return hourly.time.slice(currentHourIndex, currentHourIndex + 12).map((time, index) => {
      const i = currentHourIndex + index;

      return {
        time,
        temperature: hourly.temperature_2m[i],
        rain: hourly.precipitation_probability[i],
        code: hourly.weather_code[i]
      };
    });
  }, [hourly, currentHourIndex]);

  const weeklyForecast = useMemo(() => {
    if (!daily) return [];

    return daily.time.map((date, index) => ({
      date,
      code: daily.weather_code[index],
      max: daily.temperature_2m_max[index],
      min: daily.temperature_2m_min[index],
      rain: daily.precipitation_probability_max[index],
      wind: daily.wind_speed_10m_max[index]
    }));
  }, [daily]);

  const dailyRange = useMemo(() => {
    if (!weeklyForecast.length) return { min: 0, max: 1 };

    return {
      min: Math.min(...weeklyForecast.map((day) => day.min)),
      max: Math.max(...weeklyForecast.map((day) => day.max))
    };
  }, [weeklyForecast]);

  const uvLabel = (value) => {
    if (value < 3) return "Low";
    if (value < 6) return "Moderate";
    if (value < 8) return "High";
    if (value < 11) return "Very high";
    return "Extreme";
  };

  const daylight = useMemo(() => {
    if (!daily?.sunrise?.[0] || !daily?.sunset?.[0]) return "--";

    const duration =
      new Date(daily.sunset[0]).getTime() -
      new Date(daily.sunrise[0]).getTime();

    const hours = Math.floor(duration / 3600000);
    const minutes = Math.floor((duration % 3600000) / 60000);

    return `${hours}h ${minutes}m`;
  }, [daily]);

  const pageTheme = !current
    ? "theme-default"
    : current.is_day === 0
      ? "theme-night"
      : `theme-${currentCondition?.type || "clear"}`;

  return (
    <main className={`weather-app ${pageTheme}`}>
      <header className="site-header">
        <div className="page-container nav-content">
          <a className="brand" href="#home" aria-label="WeatherVerse home">
            <span className="brand-mark">
              <SunIcon />
            </span>
            <span>weather<span>verse</span></span>
          </a>

          <nav className="main-navigation">
            <a className="active" href="#home">Overview</a>
            <a href="#hourly">Hourly</a>
            <a href="#weekly">7-day forecast</a>
            <a href="#insights">Weather insights</a>
          </nav>

          <div className="nav-actions">
            <div className="unit-toggle" aria-label="Temperature unit">
              <button
                className={unit === "celsius" ? "selected" : ""}
                onClick={() => setUnit("celsius")}
              >
                °C
              </button>
              <button
                className={unit === "fahrenheit" ? "selected" : ""}
                onClick={() => setUnit("fahrenheit")}
              >
                °F
              </button>
            </div>

            <button className="location-action" onClick={useMyLocation}>
              <PinIcon />
              <span>My location</span>
            </button>
          </div>
        </div>
      </header>

      <section className="hero-section page-container" id="home">
        <div className="hero-intro">
          <div className="hero-copy">
            <div className="hero-kicker">
              <span className="kicker-line" />
              YOUR WORLD, IN EVERY FORECAST
            </div>

            <h1>
              Weather is a
              <br />
              <span>whole new perspective.</span>
            </h1>

            <p>
              Beautifully detailed weather intelligence, helping you
              understand the day before it happens.
            </p>
          </div>

          <div className="hero-date">
            <span className="date-caption">LOCAL FORECAST</span>
            <strong>
              {current
                ? new Date(current.time).toLocaleDateString("en-US", {
                    weekday: "long"
                  })
                : "Your forecast"}
            </strong>
            <span>
              {current
                ? new Date(current.time).toLocaleDateString("en-US", {
                    day: "numeric",
                    month: "long",
                    year: "numeric"
                  })
                : "Loading local date"}
            </span>
          </div>
        </div>

        <form className="city-search" onSubmit={searchCity}>
          <span className="search-icon"><SearchIcon /></span>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onFocus={() => suggestions.length > 0 && setShowSuggestions(true)}
            placeholder="Search a city, country or destination..."
            aria-label="Search city"
          />
          {searching && <span className="search-loading" />}
          <button type="submit">Explore location</button>

          {showSuggestions && suggestions.length > 0 && (
            <div className="search-suggestions">
              {suggestions.map((city) => (
                <button
                  type="button"
                  key={`${city.id}-${city.latitude}`}
                  onClick={() => chooseCity(city)}
                >
                  <span className="suggestion-pin"><PinIcon /></span>
                  <span className="suggestion-text">
                    <strong>{city.name}</strong>
                    <small>
                      {[city.admin1, city.country].filter(Boolean).join(", ")}
                    </small>
                  </span>
                  <span className="suggestion-coordinates">
                    {city.latitude.toFixed(1)}°, {city.longitude.toFixed(1)}°
                  </span>
                </button>
              ))}
            </div>
          )}
        </form>

        {error && <div className="error-banner">{error}</div>}

        <div className="weather-hero-card">
          <div className="hero-image" />
          <div className="hero-image-shade" />
          <div className="hero-orbit orbit-one" />
          <div className="hero-orbit orbit-two" />

          {loading ? (
            <div className="hero-loading">
              <span className="loading-ring" />
              <strong>Reading the atmosphere...</strong>
              <p>Gathering the latest forecast for your location.</p>
            </div>
          ) : current && daily ? (
            <>
              <div className="weather-card-top">
                <div className="place-heading">
                  <span className="weather-eyebrow">CURRENT CONDITIONS</span>
                  <h2>{location.name}</h2>
                  <p>
                    {[location.admin, location.country].filter(Boolean).join(", ")}
                  </p>
                </div>

                <div className="live-tag">
                  <span />
                  LIVE WEATHER
                </div>
              </div>

              <div className="hero-weather-main">
                <div className="hero-temperature">
                  <WeatherIcon code={current.weather_code} size={105} />
                  <div>
                    <div className="temperature-number">
                      {temperature(current.temperature_2m)}
                      <sup>{temperatureSymbol}</sup>
                    </div>
                    <h3>{currentCondition?.label}</h3>
                    <p>
                      Feels like{" "}
                      <strong>
                        {temperature(current.apparent_temperature)}{temperatureSymbol}
                      </strong>
                    </p>
                  </div>
                </div>

                <div className="hero-condition-note">
                  <span className="note-line" />
                  <p>
                    {current.is_day
                      ? "A new day, a new atmosphere."
                      : "The night has settled over your location."}
                  </p>
                  <span>
                    Updated {formatTime(current.time)} local time
                  </span>
                </div>
              </div>

              <div className="hero-stat-strip">
                <div className="hero-stat">
                  <span className="stat-symbol"><DropIcon /></span>
                  <div>
                    <small>HUMIDITY</small>
                    <strong>{current.relative_humidity_2m}%</strong>
                  </div>
                </div>

                <div className="hero-stat">
                  <span className="stat-symbol"><WindIcon /></span>
                  <div>
                    <small>WIND SPEED</small>
                    <strong>{speed(current.wind_speed_10m)}</strong>
                  </div>
                </div>

                <div className="hero-stat">
                  <span className="stat-symbol"><SunIcon /></span>
                  <div>
                    <small>UV INDEX</small>
                    <strong>{daily.uv_index_max[0]?.toFixed(1) ?? "--"}</strong>
                  </div>
                </div>

                <div className="hero-stat">
                  <span className="stat-symbol"><span className="stat-cloud">◌</span></span>
                  <div>
                    <small>CLOUD COVER</small>
                    <strong>{current.cloud_cover}%</strong>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="hero-loading">
              <strong>Weather unavailable</strong>
              <p>Try searching for a different location.</p>
            </div>
          )}
        </div>

        <div className="hero-footnote">
          <span>01 / THE ATMOSPHERE</span>
          <span>Powered by Open-Meteo</span>
        </div>
      </section>

      {weather && current && (
        <>
          <section className="forecast-overview page-container" id="hourly">
            <div className="section-heading">
              <div>
                <span className="section-kicker">THE NEXT 12 HOURS</span>
                <h2>Follow the <em>day.</em></h2>
                <p>See how the atmosphere changes throughout the day.</p>
              </div>
              <span className="section-number">01 — HOURLY</span>
            </div>

            <div className="hourly-panel">
              {hourlyForecast.map((hour, index) => (
                <div className={`hour-card ${index === 0 ? "hour-current" : ""}`} key={hour.time}>
                  <span className="hour-time">
                    {index === 0 ? "NOW" : getTimeLabel(hour.time)}
                  </span>
                  <WeatherIcon code={hour.code} size={37} />
                  <strong>{temperature(hour.temperature)}{temperatureSymbol}</strong>
                  <span className="hour-rain">
                    <DropIcon /> {hour.rain ?? 0}%
                  </span>
                </div>
              ))}
            </div>

            <TemperatureChart hourly={hourlyForecast} unit={unit} />
          </section>

          <section className="weekly-section page-container" id="weekly">
            <div className="section-heading">
              <div>
                <span className="section-kicker">THE BIGGER PICTURE</span>
                <h2>Seven days, <em>in focus.</em></h2>
                <p>A complete look at the weather ahead.</p>
              </div>
              <span className="section-number">02 — WEEKLY</span>
            </div>

            <div className="weekly-layout">
              <div className="weekly-list">
                {weeklyForecast.map((day, index) => {
                  const range = dailyRange.max - dailyRange.min || 1;
                  const left = ((day.min - dailyRange.min) / range) * 100;
                  const width = ((day.max - day.min) / range) * 100;

                  return (
                    <div className={`weekly-item ${index === 0 ? "today-row" : ""}`} key={day.date}>
                      <div className="weekly-day-name">
                        <strong>{getDayLabel(day.date, index)}</strong>
                        <span>{new Date(`${day.date}T12:00:00`).toLocaleDateString("en-US", { month: "short", day: "numeric" })}</span>
                      </div>

                      <div className="weekly-condition">
                        <WeatherIcon code={day.code} size={37} />
                        <span>{weatherInfo(day.code).label}</span>
                      </div>

                      <div className="weekly-rain">
                        <DropIcon />
                        <span>{day.rain ?? 0}%</span>
                      </div>

                      <div className="weekly-temperature">
                        <span>{temperature(day.min)}°</span>
                        <div className="temperature-range">
                          <span
                            style={{
                              left: `${left}%`,
                              width: `${Math.max(width, 5)}%`
                            }}
                          />
                        </div>
                        <strong>{temperature(day.max)}°</strong>
                      </div>
                    </div>
                  );
                })}
              </div>

              <aside className="weekly-highlight">
                <span className="highlight-top">WEEKLY OUTLOOK</span>
                <div className="highlight-icon">
                  <WeatherIcon code={daily.weather_code[0]} size={70} />
                </div>
                <h3>{weatherInfo(daily.weather_code[0]).label}</h3>
                <p>
                  {location.name} is expected to experience changing
                  conditions throughout the coming week.
                </p>
                <div className="highlight-divider" />
                <div className="highlight-temperatures">
                  <div>
                    <small>WEEKLY HIGH</small>
                    <strong>{temperature(dailyRange.max)}°</strong>
                  </div>
                  <div>
                    <small>WEEKLY LOW</small>
                    <strong>{temperature(dailyRange.min)}°</strong>
                  </div>
                </div>
              </aside>
            </div>
          </section>

          <section className="insights-section page-container" id="insights">
            <div className="section-heading">
              <div>
                <span className="section-kicker">BEYOND THE TEMPERATURE</span>
                <h2>Atmospheric <em>intelligence.</em></h2>
                <p>The details that make a difference to your day.</p>
              </div>
              <span className="section-number">03 — CONDITIONS</span>
            </div>

            <div className="insight-grid">
              <article className="insight-card">
                <div className="insight-card-top">
                  <span>HUMIDITY</span>
                  <span className="insight-icon"><DropIcon /></span>
                </div>
                <strong>{current.relative_humidity_2m}<small>%</small></strong>
                <p>Relative moisture in the atmosphere</p>
                <div className="insight-bar">
                  <span style={{ width: `${current.relative_humidity_2m}%` }} />
                </div>
              </article>

              <article className="insight-card">
                <div className="insight-card-top">
                  <span>WIND SPEED</span>
                  <span className="insight-icon"><WindIcon /></span>
                </div>
                <strong>{Math.round(current.wind_speed_10m)}<small> km/h</small></strong>
                <p>Current wind movement</p>
                <div className="insight-bar">
                  <span style={{ width: `${Math.min(current.wind_speed_10m / 100 * 100, 100)}%` }} />
                </div>
              </article>

              <article className="insight-card">
                <div className="insight-card-top">
                  <span>UV INDEX</span>
                  <span className="insight-icon"><SunIcon /></span>
                </div>
                <strong>{daily.uv_index_max[0]?.toFixed(1) ?? "--"}</strong>
                <p>{uvLabel(daily.uv_index_max[0] || 0)} UV exposure forecast</p>
                <div className="insight-bar">
                  <span style={{ width: `${Math.min((daily.uv_index_max[0] || 0) / 11 * 100, 100)}%` }} />
                </div>
              </article>

              <article className="insight-card">
                <div className="insight-card-top">
                  <span>ATMOSPHERIC PRESSURE</span>
                  <span className="insight-icon pressure-icon">P</span>
                </div>
                <strong>{Math.round(current.pressure_msl)}<small> hPa</small></strong>
                <p>Mean sea-level pressure</p>
                <div className="insight-bar">
                  <span style={{ width: `${Math.min(current.pressure_msl / 1100 * 100, 100)}%` }} />
                </div>
              </article>

              <article className="insight-card">
                <div className="insight-card-top">
                  <span>PRECIPITATION</span>
                  <span className="insight-icon"><DropIcon /></span>
                </div>
                <strong>{current.precipitation}<small> mm</small></strong>
                <p>Current recorded precipitation</p>
                <div className="insight-bar">
                  <span style={{ width: `${Math.min(current.precipitation * 10, 100)}%` }} />
                </div>
              </article>

              <article className="insight-card">
                <div className="insight-card-top">
                  <span>WIND DIRECTION</span>
                  <span className="insight-icon wind-direction-icon">N</span>
                </div>
                <strong>{Math.round(current.wind_direction_10m)}<small>°</small></strong>
                <p>Direction from which wind blows</p>
                <div className="wind-compass">
                  <span>N</span>
                  <span>E</span>
                  <span>S</span>
                  <span>W</span>
                  <i style={{ transform: `rotate(${current.wind_direction_10m}deg)` }} />
                </div>
              </article>
            </div>
          </section>

          <section className="sun-section page-container">
            <div className="sun-panel">
              <div className="sun-copy">
                <span className="section-kicker">THE SOLAR CYCLE</span>
                <h2>Chasing the <em>sun.</em></h2>
                <p>
                  The rhythm of daylight, from the first light of morning
                  to the last glow of evening.
                </p>
                <div className="daylight-total">
                  <span>TOTAL DAYLIGHT</span>
                  <strong>{daylight}</strong>
                </div>
              </div>

              <div className="sun-journey">
                <div className="sun-journey-art">
                  <div className="sun-horizon" />
                  <div className="sun-track" />
                  <div className="sun-ball" />
                  <div className="sun-cloud cloud-a" />
                  <div className="sun-cloud cloud-b" />
                </div>

                <div className="sun-time-labels">
                  <div>
                    <span className="sun-time-icon morning"><SunIcon /></span>
                    <small>SUNRISE</small>
                    <strong>{formatTime(daily.sunrise[0])}</strong>
                  </div>
                  <div className="sun-midpoint">
                    <small>DAYLIGHT</small>
                    <strong>{daylight}</strong>
                  </div>
                  <div>
                    <span className="sun-time-icon evening"><SunIcon /></span>
                    <small>SUNSET</small>
                    <strong>{formatTime(daily.sunset[0])}</strong>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </>
      )}

      <footer className="site-footer">
        <div className="page-container footer-main">
          <div className="footer-brand">
            <a className="brand" href="#home">
              <span className="brand-mark"><SunIcon /></span>
              <span>weather<span>verse</span></span>
            </a>
            <p>
              A clearer view of the world outside.
              Weather intelligence, thoughtfully presented.
            </p>
          </div>

          <div className="footer-links">
            <span>EXPLORE</span>
            <a href="#home">Overview</a>
            <a href="#hourly">Hourly forecast</a>
            <a href="#weekly">Seven-day forecast</a>
            <a href="#insights">Weather insights</a>
          </div>

          <div className="footer-source">
            <span>WEATHER DATA PROVIDED BY</span>
            <a href="https://open-meteo.com/" target="_blank" rel="noreferrer">
              Open-Meteo
            </a>
            <p>Forecasts are updated from the Open-Meteo weather service.</p>
          </div>
        </div>

        <div className="page-container footer-bottom">
          <span>© {new Date().getFullYear()} WeatherVerse. All rights reserved.</span>
          <span>Designed for a world that never stops moving.</span>
        </div>
      </footer>
    </main>
  );
}

export default App;
