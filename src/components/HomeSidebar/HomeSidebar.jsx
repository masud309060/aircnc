import { Collapse } from '@mui/material';
import { useEffect, useRef, useState } from 'react';
import { connect } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { hotelsSearchKey } from '../../redux/Actions/hotelsAction';
import './HomeSidebar.css';

const formatDateInput = (date) => date.toISOString().split('T')[0];

const HomeSidebar = ({ hotelsSearchKey }) => {
  const navigate = useNavigate();
  const [expanded, setExpanded] = useState(true);
  const handleExpandClick = () => {
    setExpanded(!expanded);
  };

  const today = new Date();
  const defaultDeparture = new Date();
  defaultDeparture.setDate(today.getDate() + 3);

  const [adult, setAdult] = useState(1);
  const [child, setChild] = useState(0);
  const [babies, setBabies] = useState(0);
  const [search, setSearch] = useState({
    location: '',
    arrival: formatDateInput(today),
    departure: formatDateInput(defaultDeparture),
    fulfill: false,
  });

  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [loadingLocations, setLoadingLocations] = useState(false);
  const locationBoxRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        locationBoxRef.current &&
        !locationBoxRef.current.contains(e.target)
      ) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    const query = search.location.trim();
    if (query.length < 2) {
      setSuggestions([]);
      return;
    }

    const controller = new AbortController();
    const timer = setTimeout(async () => {
      setLoadingLocations(true);
      try {
        const res = await fetch(
          `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
            query
          )}&count=5&language=en&format=json`,
          { signal: controller.signal }
        );
        const data = await res.json();
        setSuggestions(data.results || []);
      } catch (err) {
        if (err.name !== 'AbortError') {
          setSuggestions([]);
        }
      } finally {
        setLoadingLocations(false);
      }
    }, 300);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [search.location]);

  const handleChange = (e) => {
    setSearch({
      ...search,
      [e.target.name]: e.target.value,
      ...(e.target.name === 'location'
        ? { latitude: null, longitude: null }
        : {}),
    });
    if (e.target.name === 'location') {
      setShowSuggestions(true);
    }
  };

  const handleSelectSuggestion = (place) => {
    const label = [place.name, place.admin1, place.country]
      .filter(Boolean)
      .slice(0, 2)
      .join(', ');
    setSearch((prev) => ({
      ...prev,
      location: label,
      latitude: place.latitude,
      longitude: place.longitude,
    }));
    setShowSuggestions(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (adult || child || babies) {
      const searchPayload = {
        ...search,
        adult,
        child,
        babies,
        guest: adult + child + babies,
        fulfill: true,
      };
      setSearch(searchPayload);
      hotelsSearchKey(searchPayload);
      navigate('/hotel');
    }
  };

  return (
    <div className="home_sidebar">
      <form onSubmit={handleSubmit}>
        <div
          className="input_area input_location"
          ref={locationBoxRef}
          style={{ position: 'relative' }}
        >
          <strong>LOCATION</strong>
          <input
            name="location"
            value={search.location}
            onChange={handleChange}
            onFocus={() => suggestions.length > 0 && setShowSuggestions(true)}
            type="text"
            placeholder="Add city, Landmark, or address"
            autoComplete="off"
            required
          />
          {showSuggestions &&
            (loadingLocations || suggestions.length > 0) && (
              <ul className="location_suggestions">
                {loadingLocations && suggestions.length === 0 ? (
                  <li className="location_suggestion_loading">
                    Searching places...
                  </li>
                ) : (
                  suggestions.map((place) => (
                    <li
                      key={place.id}
                      onMouseDown={() => handleSelectSuggestion(place)}
                    >
                      <i className="fas fa-map-marker-alt text-gradiant"></i>
                      <div>
                        <strong>{place.name}</strong>
                        <small>
                          {[place.admin1, place.country]
                            .filter(Boolean)
                            .join(', ')}
                        </small>
                      </div>
                    </li>
                  ))
                )}
              </ul>
            )}
        </div>
        <div className="input_arrival_departure">
          <div>
            <label>Arrival</label>
            <input
              name="arrival"
              value={search.arrival}
              min={formatDateInput(today)}
              onChange={handleChange}
              type="date"
              required
            />
          </div>
          <div>
            <label>Departure</label>
            <input
              name="departure"
              value={search.departure}
              min={search.arrival || formatDateInput(today)}
              onChange={handleChange}
              type="date"
              required
            />
          </div>
        </div>
        <div className="input_area">
          <label>Guests</label>
          <div className="toggle_guests">
            <strong>
              {adult} ADULTS, {child} CHILD{babies > 0 ? `, ${babies} BABIES` : ''}
            </strong>
            <span onClick={handleExpandClick} aria-expanded={expanded}>
              <i
                className={`${
                  !expanded ? 'fas fa-chevron-down' : 'fas fa-chevron-up'
                }`}
              ></i>
            </span>
          </div>
          <Collapse in={expanded} timeout="auto" unmountOnExit>
            <div className="guests_select" id="collapse-info">
              <div>
                <strong>ADULTS</strong>
                <strong>
                  <button
                    type="button"
                    disabled={adult <= 1}
                    onClick={() => setAdult(adult - 1)}
                  >
                    &minus;
                  </button>
                  <span> {adult} </span>
                  <button type="button" onClick={() => setAdult(adult + 1)}>
                    +
                  </button>
                </strong>
              </div>
              <div>
                <div>
                  <strong>CHILD</strong> <br />
                  <em style={{ color: '#aaa' }}>Age 2 - 12</em>
                </div>
                <strong>
                  <button
                    type="button"
                    disabled={child < 1}
                    onClick={() => setChild(child - 1)}
                  >
                    &minus;
                  </button>
                  <span> {child} </span>
                  <button type="button" onClick={() => setChild(child + 1)}>
                    +
                  </button>
                </strong>
              </div>
              <div>
                <div>
                  <strong>BABIES</strong> <br />
                  <em style={{ color: '#aaa' }}>Younger Than 2</em>
                </div>
                <strong>
                  <button
                    type="button"
                    disabled={babies < 1}
                    onClick={() => setBabies(babies - 1)}
                  >
                    &minus;
                  </button>
                  <span> {babies} </span>
                  <button type="button" onClick={() => setBabies(babies + 1)}>
                    +
                  </button>
                </strong>
              </div>
            </div>
            <button
              type="button"
              onClick={handleExpandClick}
              className="btn-outline d-block mt-1 ms-auto"
            >
              APPLY
            </button>
          </Collapse>
        </div>
        <button
          type="submit"
          className="btn-gradiant"
          style={{ padding: '0.75rem', borderRadius: '0.5rem' }}
        >
          <i className="fa fa-search"></i> Search
        </button>
      </form>
    </div>
  );
};

const mapStateToProps = (state) => {
  return {
    searchItem: state.hotels.searchItem,
  };
};

const mapDispatchToProps = (dispatch) => {
  return {
    hotelsSearchKey: (search) => dispatch(hotelsSearchKey(search)),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(HomeSidebar);
