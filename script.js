// timeanddate.com Client-side Core Logic Engine
(function () {
  'use strict';

  // Global Country & Holiday datasets
  const COUNTRIES_LIST = (typeof WORLD_CITIES_DATA !== 'undefined' && Array.isArray(WORLD_CITIES_DATA))
    ? Array.from(new Set(WORLD_CITIES_DATA.map(c => c.country))).sort()
    : ["India", "United States", "United Kingdom", "Canada", "Australia", "Germany", "France", "Japan", "United Arab Emirates", "China", "Singapore"];

  const COUNTRY_HOLIDAYS = {
    "India": [
      { date: "2026-01-26", name: "Republic Day", month: 1, day: 26 },
      { date: "2026-03-04", name: "Holi Festival", month: 3, day: 4 },
      { date: "2026-08-15", name: "Independence Day", month: 8, day: 15 },
      { date: "2026-10-02", name: "Mahatma Gandhi Birthday", month: 10, day: 2 },
      { date: "2026-10-20", name: "Dussehra (Vijayadashami)", month: 10, day: 20 },
      { date: "2026-11-08", name: "Diwali (Deepavali)", month: 11, day: 8 },
      { date: "2026-11-24", name: "Guru Nanak Jayanti", month: 11, day: 24 },
      { date: "2026-12-25", name: "Christmas Day", month: 12, day: 25 }
    ],
    "default": [
      { date: "2026-01-01", name: "New Year's Day", month: 1, day: 1 },
      { date: "2026-12-25", name: "Christmas Day", month: 12, day: 25 }
    ]
  };

  // State
  let is24HourFormat = true;
  let homeCity = WORLD_CITIES_DATA.find(c => c.isHome) || WORLD_CITIES_DATA[0];
  let favoriteCityIds = JSON.parse(localStorage.getItem('tad_favorites') || '["newyork", "london", "tokyo", "dubai", "sydney"]');
  const _todayInit = new Date();
  let calCurrentYear = _todayInit.getFullYear();
  let calCurrentMonth = _todayInit.getMonth();
  let calSelectedCountry = "India";

  // Elements
  const digitalClockDisplay = document.getElementById('digitalClockDisplay');
  const currentWeekday = document.getElementById('currentWeekday');
  const currentDate = document.getElementById('currentDate');
  const currentLocationName = document.getElementById('currentLocationName');
  const currentTimezoneAbbr = document.getElementById('currentTimezoneAbbr');
  const themeToggleBtn = document.getElementById('themeToggleBtn');
  const formatLabel = document.getElementById('formatLabel');
  const quickLocateBtn = document.getElementById('quickLocateBtn');

  // Search Elements
  const citySearchInput = document.getElementById('citySearchInput');
  const searchResultsDropdown = document.getElementById('searchResultsDropdown');
  const searchBtn = document.getElementById('searchBtn');

  // Table Elements
  const worldClockTableBody = document.getElementById('worldClockTableBody');
  const worldClockFilter = document.getElementById('worldClockFilter');
  const continentFilter = document.getElementById('continentFilter');

  // Favorites Grid
  const favoritesGrid = document.getElementById('favoritesGrid');

  // Converter Elements
  const convCityA = document.getElementById('convCityA');
  const convCityB = document.getElementById('convCityB');
  const convDateA = document.getElementById('convDateA');
  const convTimeA = document.getElementById('convTimeA');
  const convConvertedTime = document.getElementById('convConvertedTime');
  const convConvertedDate = document.getElementById('convConvertedDate');
  const convPreviewA = document.getElementById('convPreviewA');
  const convPreviewB = document.getElementById('convPreviewB');
  const converterDiffResult = document.getElementById('converterDiffResult');
  const swapCitiesBtn = document.getElementById('swapCitiesBtn');

  // Calendar Elements
  const calCountrySelect = document.getElementById('calCountrySelect');
  const calendarForm = document.getElementById('calendarForm');
  const calYearInput = document.getElementById('calYearInput');
  const calMonthSelect = document.getElementById('calMonthSelect');
  const calendarDaysGrid = document.getElementById('calendarDaysGrid');
  const calendarViewHeader = document.getElementById('calendarViewHeader');
  const calendarCountryLabel = document.getElementById('calendarCountryLabel');
  const calPrevBtn = document.getElementById('calPrevBtn');
  const calNextBtn = document.getElementById('calNextBtn');
  const calTodayBtn = document.getElementById('calTodayBtn');
  const holidayList = document.getElementById('holidayList');
  const holidayCountryName = document.getElementById('holidayCountryName');

  // Modals
  const locationModal = document.getElementById('locationModal');
  const btnChangeHome = document.getElementById('btnChangeHome');
  const closeLocModal = document.getElementById('closeLocModal');
  const modalCitySearch = document.getElementById('modalCitySearch');
  const modalCityList = document.getElementById('modalCityList');

  // --- NAVIGATION ACTIVE SYNCHRONIZATION ---
  function setupNavigationActiveSync() {
    try {
      const currentPath = window.location.pathname;
      const pageName = currentPath.substring(currentPath.lastIndexOf('/') + 1) || 'index.html';

      // Keep brand logo click on homepage smooth without unnecessary reload
      const brandLogo = document.querySelector('.custom-brand-logo');
      if (brandLogo && (pageName === 'index.html' || pageName === '' || pageName === '/')) {
        brandLogo.addEventListener('click', (e) => {
          e.preventDefault();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        });
      }

      const navItems = document.querySelectorAll('.nav-links li');
      if (!navItems.length) return;

      navItems.forEach(li => {
        const link = li.querySelector('a');
        if (!link) return;
        const href = link.getAttribute('href');

        let isCurrent = false;
        if (pageName === 'index.html' || pageName === '' || pageName === '/') {
          if (href === 'index.html' || href === './' || href === '/') isCurrent = true;
        } else if (pageName.startsWith('city-')) {
          if (href && href.includes('world-clock.html')) isCurrent = true;
        } else if (href && href.includes(pageName)) {
          isCurrent = true;
        }

        if (isCurrent) {
          li.classList.add('active');
          link.classList.add('active');
        } else {
          li.classList.remove('active');
          link.classList.remove('active');
        }

        link.addEventListener('click', function () {
          navItems.forEach(n => {
            n.classList.remove('active');
            const a = n.querySelector('a');
            if (a) a.classList.remove('active');
          });
          li.classList.add('active');
          link.classList.add('active');
        });
      });
    } catch (e) {}
  }

  // --- INTERACTIVE FAQ ACCORDION ---
  function setupFaqAccordion() {
    try {
      const faqButtons = document.querySelectorAll('.faq-question-btn');
      faqButtons.forEach(btn => {
        btn.addEventListener('click', () => {
          const item = btn.closest('.faq-accordion-item');
          if (!item) return;
          const isOpen = item.classList.contains('open');
          document.querySelectorAll('.faq-accordion-item').forEach(i => i.classList.remove('open'));
          if (!isOpen) {
            item.classList.add('open');
          }
        });
      });
    } catch (e) {}
  }

  // --- LIVE GLANCE TICKER FOR FINANCIAL CENTERS ---
  function updateGlanceTicker() {
    try {
      const glanceElements = document.querySelectorAll('[data-glance-tz]');
      if (!glanceElements.length) return;

      glanceElements.forEach(el => {
        const tz = el.getAttribute('data-glance-tz');
        if (!tz) return;
        const parts = getCityTimeParts(tz);
        el.textContent = parts.timeStr;
        const card = el.closest('.glance-city-card');
        if (card) {
          const icon = card.querySelector('.glance-day-night-icon');
          if (icon) {
            if (parts.isDaytime || !parts.isNight) {
              icon.className = 'fa-solid fa-sun glance-day-night-icon day';
            } else {
              icon.className = 'fa-solid fa-moon glance-day-night-icon night';
            }
          }
        }
      });
    } catch (e) {}
  }

  // --- INITIALIZATION ---
  function init() {
    setupNavigationActiveSync();
    setupFaqAccordion();
    updateGlanceTicker();
    initCountryDropdown();
    initConverterDropdowns();
    renderFavorites();
    renderWorldClockTable();
    renderCalendar(calCurrentYear, calCurrentMonth);
    renderWeatherAndSunTimes();
    updateLiveClocks();

    // Setup interval for accurate ticks
    setInterval(updateLiveClocks, 1000);

    // Event listeners
    setupEventListeners();

    // Register Network-First Service Worker
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js').then((reg) => reg.update()).catch(() => {});
    }

    // Auto-detect city if navigated via ?autolocate=1 from another page
    try {
      const params = new URLSearchParams(window.location.search);
      if (params.get('autolocate') === '1') {
        detectAndApplyUserCity(false);
        if (window.history && window.history.replaceState) {
          window.history.replaceState({}, '', 'index.html');
        }
      }
    } catch (e) {}
  }

  function detectAndApplyUserCity(showAlert = true) {
    try {
      const userTz = Intl.DateTimeFormat().resolvedOptions().timeZone;
      // Handle Asia/Calcutta alias for Asia/Kolkata
      const normalizedTz = userTz === 'Asia/Calcutta' ? 'Asia/Kolkata' : userTz;
      const matched = WORLD_CITIES_DATA.find(c => c.timezone === normalizedTz || c.timezone === userTz);
      if (matched) {
        homeCity = matched;
        if (showAlert) alert(`Detected your local timezone: ${userTz} (${matched.name}, ${matched.country})`);
      } else {
        const cityLabel = (userTz.split('/').pop() || 'My Location').replace(/_/g, ' ');
        homeCity = {
          id: "local",
          name: cityLabel,
          country: userTz.split('/')[0] || "Global",
          timezone: userTz,
          utc: "Local",
          region: "Asia"
        };
        if (showAlert) alert(`Detected your local timezone: ${userTz}. Clocks updated to ${cityLabel}.`);
      }
      updateLiveClocks();
      renderWeatherAndSunTimes();
      renderWorldClockTable();
      syncCalendarCountry(homeCity.country);
    } catch (e) {
      if (showAlert) alert("Browser timezone detected: IST (UTC+05:30)");
    }
  }

  // --- TIME HELPERS ---
  function getCityTimeParts(timezone) {
    const now = new Date();
    try {
      const timeFormatter = new Intl.DateTimeFormat('en-US', {
        timeZone: timezone,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: !is24HourFormat
      });

      const dateFormatter = new Intl.DateTimeFormat('en-US', {
        timeZone: timezone,
        weekday: 'long',
        day: 'numeric',
        month: 'short',
        year: 'numeric'
      });

      const tzFormatter = new Intl.DateTimeFormat('en-US', {
        timeZone: timezone,
        timeZoneName: 'short'
      });

      const timeStr = timeFormatter.format(now);
      const dateParts = dateFormatter.formatToParts(now);
      const tzParts = tzFormatter.formatToParts(now);

      const weekday = dateParts.find(p => p.type === 'weekday')?.value || '';
      const day = dateParts.find(p => p.type === 'day')?.value || '';
      const month = dateParts.find(p => p.type === 'month')?.value || '';
      const year = dateParts.find(p => p.type === 'year')?.value || '';
      const tzName = tzParts.find(p => p.type === 'timeZoneName')?.value || '';

      // Determine day/night (roughly 6am to 6pm local)
      const hourFormatter = new Intl.DateTimeFormat('en-US', { timeZone: timezone, hour: 'numeric', hour12: false });
      const hourVal = parseInt(hourFormatter.format(now), 10);
      const isNight = hourVal < 6 || hourVal >= 18;

      return {
        timeStr,
        weekday,
        day,
        month,
        year,
        dateFormatted: `${day} ${month} ${year}`,
        fullDate: `${weekday}, ${day} ${month} ${year}`,
        tzName,
        isNight
      };
    } catch (e) {
      // Fallback
      return {
        timeStr: now.toLocaleTimeString(),
        weekday: 'Saturday',
        day: now.getDate(),
        month: 'Nov',
        year: now.getFullYear(),
        dateFormatted: `${now.getDate()} Nov ${now.getFullYear()}`,
        fullDate: now.toDateString(),
        tzName: 'UTC',
        isNight: false
      };
    }
  }

  // Update Main Clock and All Dynamic Tables
  function updateLiveClocks() {
    updateGlanceTicker();
    // 1. Update Home Clock
    const homeInfo = getCityTimeParts(homeCity.timezone);
    digitalClockDisplay.textContent = homeInfo.timeStr;
    currentWeekday.textContent = homeInfo.weekday;
    currentDate.textContent = homeInfo.dateFormatted;
    currentLocationName.textContent = `${homeCity.name}, ${homeCity.country}`;
    currentTimezoneAbbr.textContent = `${homeInfo.tzName} (${homeCity.utc})`;

    // 2. Update Calendar badge today
    const badgeDay = document.getElementById('badgeDay');
    const badgeMonth = document.getElementById('badgeMonth');
    const badgeYear = document.getElementById('badgeYear');
    if (badgeDay) badgeDay.textContent = homeInfo.day;
    if (badgeMonth) badgeMonth.textContent = homeInfo.month;
    if (badgeYear) badgeYear.textContent = homeInfo.year;

    // 3. Update Favorites Grid Live Times
    favoriteCityIds.forEach(cityId => {
      const city = WORLD_CITIES_DATA.find(c => c.id === cityId);
      if (city) {
        const timeEl = document.getElementById(`fav-time-${city.id}`);
        const dateEl = document.getElementById(`fav-date-${city.id}`);
        if (timeEl && dateEl) {
          const parts = getCityTimeParts(city.timezone);
          timeEl.textContent = parts.timeStr;
          dateEl.textContent = `${parts.weekday.substring(0,3)}, ${parts.dateFormatted}`;
        }
      }
    });

    // 4. Update Visible World Clock Table Rows
    const rows = worldClockTableBody.querySelectorAll('tr[data-city-id]');
    rows.forEach(row => {
      const cityId = row.getAttribute('data-city-id');
      const city = WORLD_CITIES_DATA.find(c => c.id === cityId);
      if (city) {
        const parts = getCityTimeParts(city.timezone);
        const timeCell = row.querySelector('.local-time-cell');
        const dateCell = row.querySelector('.date-cell');
        const badgeCell = row.querySelector('.day-badge-light');

        if (timeCell) timeCell.textContent = parts.timeStr;
        if (dateCell) dateCell.textContent = `${parts.weekday.substring(0,3)}, ${parts.dateFormatted}`;
        if (badgeCell) {
          badgeCell.textContent = parts.isNight ? 'Night' : 'Day';
          if (parts.isNight) {
            badgeCell.classList.add('night');
          } else {
            badgeCell.classList.remove('night');
          }
        }
      }
    });
  }

  // --- WORLD CLOCK TABLE ---
  function renderWorldClockTable() {
    const filterText = (worldClockFilter.value || '').toLowerCase().trim();
    const regionVal = continentFilter.value;

    const filtered = WORLD_CITIES_DATA.filter(city => {
      const matchesSearch = city.name.toLowerCase().includes(filterText) || 
                            city.country.toLowerCase().includes(filterText) ||
                            city.timezone.toLowerCase().includes(filterText) ||
                            city.utc.toLowerCase().includes(filterText);
      const matchesRegion = (regionVal === 'all') || (city.region === regionVal);
      return matchesSearch && matchesRegion;
    });

    worldClockTableBody.innerHTML = '';

    if (filtered.length === 0) {
      worldClockTableBody.innerHTML = `<tr><td colspan="8" style="text-align:center; padding: 20px; color:#888;">No cities found matching your filter criteria.</td></tr>`;
      return;
    }

    filtered.forEach(city => {
      const isFav = favoriteCityIds.includes(city.id);
      const parts = getCityTimeParts(city.timezone);
      const tr = document.createElement('tr');
      tr.setAttribute('data-city-id', city.id);

      tr.innerHTML = `
        <td class="star-col" title="Pin / Unpin to Favorites" data-star-id="${city.id}">
          <i class="fa-${isFav ? 'solid active' : 'regular'} fa-star star-icon"></i>
        </td>
        <td>
          <i class="fa-solid fa-location-dot" style="color:#3b82f6; margin-right:6px; font-size:0.82rem;"></i>
          <a href="javascript:void(0)" class="city-link" data-select-city="${city.id}" style="font-weight:700; color:#1d4ed8;">${city.name}</a>
          ${city.id === homeCity.id ? ' <span style="font-size:10px; background:#dbeafe; color:#1d4ed8; padding:2px 6px; border-radius:5px; font-weight:700; margin-left:4px;">HOME</span>' : ''}
        </td>
        <td style="color:#475569; font-weight:500;">${city.country}</td>
        <td class="date-cell" style="color:#475569;">${parts.weekday.substring(0,3)}, ${parts.dateFormatted}</td>
        <td class="local-time-cell" style="font-family:ui-monospace, SFMono-Regular, Menlo, monospace; font-weight:800; font-size:0.98rem; color:#0f172a;">${parts.timeStr}</td>
        <td style="color:#64748b; font-size:0.84rem;">${city.timezone} (${parts.tzName})</td>
        <td><span class="utc-offset-pill">UTC ${city.utc}</span></td>
        <td><span class="day-badge-light ${parts.isNight ? 'night' : ''}"><i class="fa-solid ${parts.isNight ? 'fa-moon' : 'fa-sun'}"></i> ${parts.isNight ? 'Night' : 'Day'}</span></td>
      `;

      worldClockTableBody.appendChild(tr);
    });
  }

    // --- FAVORITE CITIES SECTION (ULTRA-MODERN ELEVATED CARDS) ---
  function renderFavorites() {
    favoritesGrid.innerHTML = '';
    if (favoriteCityIds.length === 0) {
      favoritesGrid.innerHTML = `<div style="grid-column: 1/-1; text-align:center; color:#64748b; padding:32px; background:#f8fafc; border-radius:12px; border:1px dashed #cbd5e1; font-weight:600;"><i class="fa-regular fa-star" style="font-size:1.5rem; color:#94a3b8; display:block; margin-bottom:8px;"></i>No pinned cities yet. Click the star next to any city in the World Clock table below to pin it here.</div>`;
      return;
    }

    favoriteCityIds.forEach(id => {
      const city = WORLD_CITIES_DATA.find(c => c.id === id);
      if (!city) return;
      const parts = getCityTimeParts(city.timezone);
      const isNight = parts.isNight;

      const card = document.createElement('div');
      card.className = `fav-card ${isNight ? 'is-night' : 'is-day'}`;
      card.innerHTML = `
        <div class="fav-card-accent-strip"></div>
        <div class="fav-card-header">
          <div class="fav-city-info">
            <h4 class="fav-city-title">
              <a href="city-${city.id}.html" class="fav-city-link">${city.name}</a>
            </h4>
            <span class="fav-country-badge">${city.country} &bull; <strong>${city.utc}</strong></span>
          </div>
          <button class="fav-card-remove-btn" data-remove-fav="${city.id}" title="Remove ${city.name} from pinned">
            <i class="fa-solid fa-trash-can"></i>
          </button>
        </div>
        <div class="fav-card-body">
          <div class="fav-card-time-row">
            <div class="fav-card-time" id="fav-time-${city.id}">${parts.timeStr}</div>
            <div class="fav-status-pill ${isNight ? 'night' : 'day'}">
              <i class="fa-solid ${isNight ? 'fa-moon' : 'fa-sun'}"></i>
              <span>${isNight ? 'NIGHT' : 'DAY'}</span>
            </div>
          </div>
          <div class="fav-card-date" id="fav-date-${city.id}">
            <i class="fa-regular fa-calendar" style="margin-right:5px; color:#64748b;"></i>${parts.weekday.substring(0,3)}, ${parts.dateFormatted}
          </div>
        </div>
      `;
      favoritesGrid.appendChild(card);
    });
  }

  function toggleFavorite(cityId) {
    if (favoriteCityIds.includes(cityId)) {
      favoriteCityIds = favoriteCityIds.filter(id => id !== cityId);
    } else {
      favoriteCityIds.push(cityId);
    }
    localStorage.setItem('tad_favorites', JSON.stringify(favoriteCityIds));
    renderFavorites();
    renderWorldClockTable();
  }

  // --- CONVERTER & MEETING PLANNER ---
  function initConverterDropdowns() {
    WORLD_CITIES_DATA.forEach(city => {
      const optA = new Option(`${city.name}, ${city.country} (${city.utc})`, city.id);
      const optB = new Option(`${city.name}, ${city.country} (${city.utc})`, city.id);
      convCityA.add(optA);
      convCityB.add(optB);
    });

    convCityA.value = homeCity.id;
    convCityB.value = 'newyork';

    // Set today's date in source
    const now = new Date();
    const yyyy = now.getFullYear();
    const mm = String(now.getMonth() + 1).padStart(2, '0');
    const dd = String(now.getDate()).padStart(2, '0');
    convDateA.value = `${yyyy}-${mm}-${dd}`;
    convTimeA.value = "12:00";

    calculateTimeConversion();
  }

  function calculateTimeConversion() {
    const cityA = WORLD_CITIES_DATA.find(c => c.id === convCityA.value);
    const cityB = WORLD_CITIES_DATA.find(c => c.id === convCityB.value);
    if (!cityA || !cityB) return;

    const dateStr = convDateA.value || "2026-11-28";
    const timeStr = convTimeA.value || "12:00";

    // Build a date string with City A's time
    const [year, month, day] = dateStr.split('-').map(Number);
    const [hour, min] = timeStr.split(':').map(Number);

    // Approximate UTC calculation using Intl representation
    // To cleanly calculate timezone difference purely client-side:
    const nowRef = new Date();
    const parseOffsetMinutes = (tz) => {
      const str = new Intl.DateTimeFormat('en-US', {
        timeZone: tz,
        timeZoneName: 'shortOffset'
      }).format(nowRef);
      // str e.g. "GMT+5:30" or "GMT-5"
      const match = str.match(/GMT([+-])(\d+)(?::(\d+))?/);
      if (!match) return 0;
      const sign = match[1] === '+' ? 1 : -1;
      const h = parseInt(match[2], 10);
      const m = match[3] ? parseInt(match[3], 10) : 0;
      return sign * (h * 60 + m);
    };

    const offsetA = parseOffsetMinutes(cityA.timezone);
    const offsetB = parseOffsetMinutes(cityB.timezone);
    const diffMinutes = offsetB - offsetA;

    // Convert date + time in minutes
    const totalMinutesA = hour * 60 + min;
    const totalMinutesB = totalMinutesA + diffMinutes;

    let targetDaysDelta = Math.floor(totalMinutesB / (24 * 60));
    let targetMinsOfDay = totalMinutesB % (24 * 60);
    if (targetMinsOfDay < 0) {
      targetMinsOfDay += 24 * 60;
    }

    const targetH = Math.floor(targetMinsOfDay / 60);
    const targetM = targetMinsOfDay % 60;

    // Date computation
    const sourceDateObj = new Date(year, month - 1, day);
    sourceDateObj.setDate(sourceDateObj.getDate() + targetDaysDelta);

    const formattedTargetTime = is24HourFormat 
      ? `${String(targetH).padStart(2, '0')}:${String(targetM).padStart(2, '0')}`
      : `${(targetH % 12) || 12}:${String(targetM).padStart(2, '0')} ${targetH >= 12 ? 'PM' : 'AM'}`;

    convConvertedTime.textContent = formattedTargetTime;
    convConvertedDate.textContent = sourceDateObj.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });

    convPreviewA.textContent = `${cityA.name} is UTC ${cityA.utc} (${cityA.timezone})`;
        convPreviewB.textContent = `${cityB.name} is UTC ${cityB.utc} (${cityB.timezone})`;

    const diffHours = (diffMinutes / 60).toFixed(1).replace('.0', '');
    const relation = diffMinutes > 0 ? 'ahead of' : (diffMinutes < 0 ? 'behind' : 'at the same time as');
    const absHours = Math.abs(diffHours);

    converterDiffResult.innerHTML = `${cityB.name} is <span style="color:#2563eb;">${absHours} hours ${relation}</span> ${cityA.name}.`;
    const diffSubtext = document.getElementById('converterDiffSubtext');
    if (diffSubtext) {
      diffSubtext.innerHTML = `When it is <strong>${timeStr}</strong> in ${cityA.name}, it is <strong>${formattedTargetTime}</strong> in ${cityB.name} (${sourceDateObj.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}).`;
    }
  }

  function syncCalendarCountry(countryName) {
    if (!countryName || !COUNTRIES_LIST.includes(countryName)) return;
    calSelectedCountry = countryName;
    if (calCountrySelect) calCountrySelect.value = countryName;
    renderCalendar(calCurrentYear, calCurrentMonth);
  }

  // --- CALENDAR & HOLIDAYS ENGINE ---
  function initCountryDropdown() {
    COUNTRIES_LIST.forEach(country => {
      const opt = new Option(country, country);
      calCountrySelect.add(opt);
    });
    calCountrySelect.value = calSelectedCountry;
  }

    function renderCalendar(year, month) {
    calCurrentYear = year;
    calCurrentMonth = month;
    if (calYearInput) calYearInput.value = year;
    if (calMonthSelect) calMonthSelect.value = String(month);

    const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    calendarViewHeader.textContent = `Calendar for ${monthNames[month]} ${year}`;
    if (calendarCountryLabel) {
      calendarCountryLabel.innerHTML = `<i class="fa-solid fa-calendar-check"></i> National Holidays &amp; Events in ${calSelectedCountry}`;
    }
    if (holidayCountryName) holidayCountryName.textContent = calSelectedCountry;

    // Get algorithmic holidays from holidays.js
    let holidays = [];
    if (typeof window.getHolidaysForYear === 'function') {
      holidays = window.getHolidaysForYear(calSelectedCountry, year);
    } else {
      holidays = COUNTRY_HOLIDAYS[calSelectedCountry] || COUNTRY_HOLIDAYS["default"] || [];
    }

    // Render holiday showcase cards
    const holidayCountBadge = document.getElementById('holidayCountBadge');
    if (holidayCountBadge) {
      holidayCountBadge.textContent = `${holidays.length} Official Holidays (${year})`;
    }

    if (holidayList) {
      holidayList.innerHTML = '';
      const monthAbbrs = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
      holidays.forEach(h => {
        const li = document.createElement('li');
        li.className = 'holiday-card-item';
        const mIdx = (h.month ? h.month - 1 : (h.date ? parseInt(h.date.split('-')[1], 10) - 1 : 0));
        const dayNum = h.day || (h.date ? parseInt(h.date.split('-')[2], 10) : 1);
        const mName = monthAbbrs[mIdx] || 'HOL';
        
        li.innerHTML = `
          <div class="holiday-leaf-date">
            <div class="holiday-leaf-month">${mName}</div>
            <div class="holiday-leaf-day">${String(dayNum).padStart(2, '0')}</div>
          </div>
          <div class="holiday-card-details">
            <div class="holiday-card-name">${h.name}</div>
            <div class="holiday-card-tag"><i class="fa-solid fa-star" style="color:#f59e0b; font-size:0.7rem; margin-right:3px;"></i> Official Public Holiday &bull; ${calSelectedCountry}</div>
          </div>
        `;
        holidayList.appendChild(li);
      });
    }

    // Calendar grid computation
    calendarDaysGrid.innerHTML = '';
    const firstDayIndex = new Date(year, month, 1).getDay(); // 0 is Sun
    const lastDayOfMonth = new Date(year, month + 1, 0).getDate();
    const prevLastDay = new Date(year, month, 0).getDate();

    const now = new Date();
    const isCurrentMonth = (now.getFullYear() === year && now.getMonth() === month);
    const todayDate = now.getDate();

    // Previous month filler days
    for (let i = firstDayIndex; i > 0; i--) {
      const cell = document.createElement('div');
      cell.className = 'cal-day-cell other-month';
      cell.innerHTML = `
        <div class="cal-day-top-bar">
          <span class="cal-day-number">${prevLastDay - i + 1}</span>
        </div>
      `;
      calendarDaysGrid.appendChild(cell);
    }

    // Current month days
    for (let day = 1; day <= lastDayOfMonth; day++) {
      const cell = document.createElement('div');
      cell.className = 'cal-day-cell';
      const isToday = isCurrentMonth && (day === todayDate);
      if (isToday) {
        cell.classList.add('today');
      }

      let tagsHtml = '';
      // Check holidays for this day
      const currentIso = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      const matchedHolidays = holidays.filter(h => {
        if (h.month && h.day) {
          return h.month === (month + 1) && h.day === day;
        }
        return h.date === currentIso;
      });
      matchedHolidays.forEach(h => {
        tagsHtml += `<div class="cal-holiday-pill" title="${h.name}"><i class="fa-solid fa-flag" style="font-size:0.65rem;"></i><span>${h.name}</span></div>`;
      });

      cell.innerHTML = `
        <div class="cal-day-top-bar">
          <span class="cal-day-number">${day}</span>
          ${isToday ? '<span class="cal-today-tag">Today</span>' : ''}
        </div>
        ${tagsHtml}
      `;
      calendarDaysGrid.appendChild(cell);
    }

    // Trailing days to fill standard 35 or 42 grid
    const totalCells = firstDayIndex + lastDayOfMonth;
    const remaining = (totalCells <= 35) ? (35 - totalCells) : (42 - totalCells);
    for (let i = 1; i <= remaining; i++) {
      const cell = document.createElement('div');
      cell.className = 'cal-day-cell other-month';
      cell.innerHTML = `
        <div class="cal-day-top-bar">
          <span class="cal-day-number">${i}</span>
        </div>
      `;
      calendarDaysGrid.appendChild(cell);
    }
  }

  // --- WEATHER & ASTRONOMY WIDGET ---
  const weatherCache = {};
  let latestWeatherRequestId = 0;

  function calculateSunTimes(lat, lon, timezone) {
    const now = new Date();
    // Get city's local YYYY-MM-DD
    const parts = new Intl.DateTimeFormat('en-CA', {
      timeZone: timezone,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    }).formatToParts(now);
    const y = parseInt(parts.find(p => p.type === 'year').value, 10);
    const m = parseInt(parts.find(p => p.type === 'month').value, 10);
    const d = parseInt(parts.find(p => p.type === 'day').value, 10);

    // Day of year
    const start = Date.UTC(y, 0, 0);
    const current = Date.UTC(y, m - 1, d);
    const doy = Math.floor((current - start) / 86400000);

    const rad = Math.PI / 180;
    const deg = 180 / Math.PI;
    const gamma = (2 * Math.PI / 365) * (doy - 1);

    const eqtime = 229.18 * (
      0.000075 +
      0.001868 * Math.cos(gamma) -
      0.032077 * Math.sin(gamma) -
      0.014615 * Math.cos(2 * gamma) -
      0.040849 * Math.sin(2 * gamma)
    );

    const decl =
      0.006918 -
      0.399912 * Math.cos(gamma) +
      0.070257 * Math.sin(gamma) -
      0.006758 * Math.cos(2 * gamma) +
      0.000907 * Math.sin(2 * gamma) -
      0.002697 * Math.cos(3 * gamma) +
      0.00148 * Math.sin(3 * gamma);

    const latRad = lat * rad;
    const cosHa = (Math.cos(90.833 * rad) / (Math.cos(latRad) * Math.cos(decl))) - Math.tan(latRad) * Math.tan(decl);

    if (cosHa > 1) return { sunrise: 'Polar Night', sunset: 'Polar Night' };
    if (cosHa < -1) return { sunrise: 'Midnight Sun', sunset: 'Midnight Sun' };

    const ha = Math.acos(cosHa) * deg;
    // Minutes in UTC from midnight
    const sunriseUtcMin = 720 - 4 * (lon + ha) - eqtime;
    const sunsetUtcMin = 720 - 4 * (lon - ha) - eqtime;

    const formatUtcMin = (utcMin) => {
      const dt = new Date(Date.UTC(y, m - 1, d, 0, 0, 0) + Math.round(utcMin * 60000));
      return new Intl.DateTimeFormat('en-US', {
        timeZone: timezone,
        hour: '2-digit',
        minute: '2-digit',
        hour12: !is24HourFormat
      }).format(dt);
    };

    return {
      sunrise: formatUtcMin(sunriseUtcMin),
      sunset: formatUtcMin(sunsetUtcMin)
    };
  }

  function calculateMoonPhase() {
    const synodicMonth = 29.53058867;
    const knownNewMoon = Date.UTC(2000, 0, 6, 18, 14, 0);
    const now = Date.now();
    const daysSince = (now - knownNewMoon) / 86400000;
    const phase = ((daysSince % synodicMonth) + synodicMonth) % synodicMonth;
    const ratio = phase / synodicMonth;
    const illum = Math.round(((1 - Math.cos(2 * Math.PI * ratio)) / 2) * 100);

    let name = 'New Moon';
    if (ratio < 0.03 || ratio >= 0.97) name = 'New Moon';
    else if (ratio < 0.22) name = 'Waxing Crescent';
    else if (ratio < 0.28) name = 'First Quarter';
    else if (ratio < 0.47) name = 'Waxing Gibbous';
    else if (ratio < 0.53) name = 'Full Moon';
    else if (ratio < 0.72) name = 'Waning Gibbous';
    else if (ratio < 0.78) name = 'Last Quarter';
    else name = 'Waning Crescent';

    return `${name} (${illum}%)`;
  }

  function getWmoWeatherInfo(code, isDay = 1) {
    if (code === 0) return { label: 'Clear Sky', icon: isDay ? 'fa-sun' : 'fa-moon' };
    if (code === 1) return { label: 'Mainly Clear', icon: isDay ? 'fa-sun' : 'fa-moon' };
    if (code === 2) return { label: 'Partly Cloudy', icon: isDay ? 'fa-cloud-sun' : 'fa-cloud-moon' };
    if (code === 3) return { label: 'Overcast', icon: 'fa-cloud' };
    if (code === 45 || code === 48) return { label: 'Foggy', icon: 'fa-smog' };
    if (code >= 51 && code <= 57) return { label: 'Drizzle', icon: 'fa-cloud-rain' };
    if (code >= 61 && code <= 67) return { label: 'Rain', icon: 'fa-cloud-showers-heavy' };
    if (code >= 71 && code <= 77) return { label: 'Snow', icon: 'fa-snowflake' };
    if (code >= 80 && code <= 82) return { label: 'Rain Showers', icon: 'fa-cloud-showers-heavy' };
    if (code >= 85 && code <= 86) return { label: 'Snow Showers', icon: 'fa-snowflake' };
    if (code >= 95) return { label: 'Thunderstorm', icon: 'fa-cloud-bolt' };
    return { label: 'Partly Cloudy', icon: 'fa-cloud-sun' };
  }

  function applyWeatherUi(data, timezone) {
    const weatherTemp = document.getElementById('weatherTemp');
    const weatherCond = document.getElementById('weatherCond');
    const weatherSub = document.getElementById('weatherSub');
    const weatherIcon = document.getElementById('weatherIcon');
    const weatherForecast = document.getElementById('weatherForecast');

    if (data && data.current) {
      const cur = data.current;
      const info = getWmoWeatherInfo(cur.weather_code, cur.is_day);
      if (weatherTemp) weatherTemp.textContent = `${Math.round(cur.temperature_2m)}°C`;
      if (weatherCond) weatherCond.textContent = info.label;
      if (weatherSub) weatherSub.textContent = `Humidity: ${Math.round(cur.relative_humidity_2m)}% • Wind: ${Math.round(cur.wind_speed_10m)} km/h`;
      if (weatherIcon) weatherIcon.className = `fa-solid ${info.icon} weather-icon`;
    }

    if (weatherForecast && data && data.daily && Array.isArray(data.daily.time)) {
      weatherForecast.innerHTML = data.daily.time.slice(0, 5).map((dateStr, idx) => {
        const [yr, mo, dy] = dateStr.split('-').map(Number);
        const dt = new Date(Date.UTC(yr, mo - 1, dy, 12, 0, 0));
        const dayName = new Intl.DateTimeFormat('en-US', { timeZone: timezone, weekday: 'short' }).format(dt);
        const code = data.daily.weather_code[idx];
        const maxT = Math.round(data.daily.temperature_2m_max[idx]);
        const iconInfo = getWmoWeatherInfo(code, 1);
        return `
          <div class="forecast-day">
            <span>${dayName}</span>
            <i class="fa-solid ${iconInfo.icon}"></i>
            <strong>${maxT}°</strong>
          </div>
        `;
      }).join('');
    }
  }

  function renderWeatherAndSunTimes() {
    const weatherCity = document.getElementById('weatherCity');
    const liveSunTimes = document.getElementById('liveSunTimes');
    const liveMoonPhase = document.getElementById('liveMoonPhase');

    if (weatherCity) {
      weatherCity.textContent = `${homeCity.name}, ${homeCity.country}`;
    }

    const lat = typeof homeCity.lat === 'number' ? homeCity.lat : 19.076;
    const lon = typeof homeCity.lon === 'number' ? homeCity.lon : 72.8777;
    const tz = homeCity.timezone || 'UTC';

    if (liveSunTimes) {
      const sun = calculateSunTimes(lat, lon, tz);
      liveSunTimes.textContent = `${sun.sunrise} / ${sun.sunset}`;
    }
    if (liveMoonPhase) {
      liveMoonPhase.textContent = calculateMoonPhase();
    }

    const cacheKey = `${lat.toFixed(2)},${lon.toFixed(2)},${tz}`;
    if (weatherCache[cacheKey]) {
      applyWeatherUi(weatherCache[cacheKey], tz);
      return;
    }

    const requestId = ++latestWeatherRequestId;
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m,is_day&daily=weather_code,temperature_2m_max&timezone=${encodeURIComponent(tz)}&forecast_days=5`;

    fetch(url)
      .then(res => {
        if (!res.ok) throw new Error('Weather fetch failed');
        return res.json();
      })
      .then(data => {
        weatherCache[cacheKey] = data;
        if (requestId === latestWeatherRequestId) {
          applyWeatherUi(data, tz);
        }
      })
      .catch(() => {
        // Keep existing UI gracefully if offline or API unavailable
      });
  }

  // --- SEARCH DROPDOWN ENGINE ---
  function handleCitySearch(val) {
    const query = val.toLowerCase().trim();
    if (!query) {
      searchResultsDropdown.classList.add('hidden');
      searchResultsDropdown.innerHTML = '';
      return;
    }

    const matches = WORLD_CITIES_DATA.filter(c => 
      c.name.toLowerCase().includes(query) || 
      c.country.toLowerCase().includes(query) ||
      c.timezone.toLowerCase().includes(query)
    ).slice(0, 8);

    if (matches.length === 0) {
      searchResultsDropdown.innerHTML = `<div class="search-item"><span>No matching places found</span></div>`;
    } else {
      searchResultsDropdown.innerHTML = matches.map(c => {
        const parts = getCityTimeParts(c.timezone);
        return `
          <div class="search-item" data-select-search="${c.id}">
            <div>
              <span class="city-name">${c.name}</span>
              <span style="font-size:11.5px; color:#666;">, ${c.country} (UTC ${c.utc})</span>
            </div>
            <span class="city-time">${parts.timeStr}</span>
          </div>
        `;
      }).join('');
    }
    searchResultsDropdown.classList.remove('hidden');
  }

  // --- EVENT LISTENERS ---
  function setupEventListeners() {
    // 12/24 Hour format toggle
    if (themeToggleBtn) {
      themeToggleBtn.addEventListener('click', () => {
        is24HourFormat = !is24HourFormat;
        if (formatLabel) formatLabel.textContent = is24HourFormat ? '24H' : '12H';
        updateLiveClocks();
        renderWeatherAndSunTimes();
        calculateTimeConversion();
      });
    }

    // Auto-detect / Quick Locate
    if (quickLocateBtn) {
      quickLocateBtn.addEventListener('click', () => {
        detectAndApplyUserCity(true);
      });
    }

    // World Clock Filters
    worldClockFilter.addEventListener('input', renderWorldClockTable);
    continentFilter.addEventListener('change', renderWorldClockTable);

    // City search in top card
    citySearchInput.addEventListener('input', (e) => handleCitySearch(e.target.value));
    searchBtn.addEventListener('click', () => handleCitySearch(citySearchInput.value));

    // Handle clicks inside search dropdown
    document.addEventListener('click', (e) => {
      const searchItem = e.target.closest('[data-select-search]');
      if (searchItem) {
        const cityId = searchItem.getAttribute('data-select-search');
        const city = WORLD_CITIES_DATA.find(c => c.id === cityId);
        if (city) {
          homeCity = city;
          updateLiveClocks();
          renderWeatherAndSunTimes();
          syncCalendarCountry(city.country);
          citySearchInput.value = '';
          searchResultsDropdown.classList.add('hidden');
        }
      } else if (!e.target.closest('.search-input-wrap')) {
        searchResultsDropdown.classList.add('hidden');
      }
    });

    // Table star favorite toggle & city name click
    worldClockTableBody.addEventListener('click', (e) => {
      const starCol = e.target.closest('[data-star-id]');
      if (starCol) {
        const id = starCol.getAttribute('data-star-id');
        toggleFavorite(id);
        return;
      }

      const cityLink = e.target.closest('[data-select-city]');
      if (cityLink) {
        const id = cityLink.getAttribute('data-select-city');
        const city = WORLD_CITIES_DATA.find(c => c.id === id);
        if (city) {
          homeCity = city;
          updateLiveClocks();
          renderWeatherAndSunTimes();
          syncCalendarCountry(city.country);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }
    });

    // Remove from favorites button
    favoritesGrid.addEventListener('click', (e) => {
      const removeBtn = e.target.closest('[data-remove-fav]');
      if (removeBtn) {
        const id = removeBtn.getAttribute('data-remove-fav');
        toggleFavorite(id);
      }
    });

    // Add fav button prompt
    document.getElementById('addFavPromptBtn').addEventListener('click', () => {
      const cityName = prompt("Enter city name to pin (e.g. Paris, Tokyo, Singapore, Cairo):");
      if (cityName) {
        const match = WORLD_CITIES_DATA.find(c => c.name.toLowerCase() === cityName.toLowerCase().trim());
        if (match) {
          if (!favoriteCityIds.includes(match.id)) {
            toggleFavorite(match.id);
          } else {
            alert(`${match.name} is already in your pinned list!`);
          }
        } else {
          alert(`City "${cityName}" not found. Try searching in the World Clock list below.`);
        }
      }
    });

    // Converter events
    convCityA.addEventListener('change', calculateTimeConversion);
    convCityB.addEventListener('change', calculateTimeConversion);
    convDateA.addEventListener('change', calculateTimeConversion);
    convTimeA.addEventListener('input', calculateTimeConversion);
    swapCitiesBtn.addEventListener('click', () => {
      const temp = convCityA.value;
      convCityA.value = convCityB.value;
      convCityB.value = temp;
      calculateTimeConversion();
    });

    // Calendar form submit
    calendarForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const yr = parseInt(calYearInput.value, 10) || 2026;
      const mo = parseInt(calMonthSelect.value, 10);
      calSelectedCountry = calCountrySelect.value;
      renderCalendar(yr, mo);
      document.getElementById('calendarDisplaySection').scrollIntoView({ behavior: 'smooth' });
    });

    calPrevBtn.addEventListener('click', () => {
      let yr = calCurrentYear;
      let mo = calCurrentMonth - 1;
      if (mo < 0) { mo = 11; yr--; }
      renderCalendar(yr, mo);
    });

    calNextBtn.addEventListener('click', () => {
      let yr = calCurrentYear;
      let mo = calCurrentMonth + 1;
      if (mo > 11) { mo = 0; yr++; }
      renderCalendar(yr, mo);
    });

    calTodayBtn.addEventListener('click', () => {
      const now = new Date();
      renderCalendar(now.getFullYear(), now.getMonth());
    });

    // DST button notification
    document.getElementById('btnDstOverview').addEventListener('click', () => {
      alert("Daylight Saving Time (DST) changes:\n• Most of Europe & US DST changes occur in March & October/November.\n• India, China, Japan, and UAE do not observe Daylight Saving Time.\n• All calculations in this app strictly respect current standard/daylight offsets.");
    });

    // Holidays worldwide button
    document.getElementById('btnHolidaysWorld').addEventListener('click', () => {
      document.getElementById('calendarDisplaySection').scrollIntoView({ behavior: 'smooth' });
    });

    // Change home modal
    btnChangeHome.addEventListener('click', () => {
      renderModalCityList('');
      locationModal.classList.remove('hidden');
    });

    closeLocModal.addEventListener('click', () => {
      locationModal.classList.add('hidden');
    });

    modalCitySearch.addEventListener('input', (e) => {
      renderModalCityList(e.target.value);
    });

    function renderModalCityList(query) {
      const q = query.toLowerCase().trim();
      const list = WORLD_CITIES_DATA.filter(c => c.name.toLowerCase().includes(q) || c.country.toLowerCase().includes(q));
      modalCityList.innerHTML = list.map(c => `
        <div class="modal-city-row" data-choose-home="${c.id}">
          <strong>${c.name}, ${c.country}</strong>
          <span style="color:#666; font-size:12px;">UTC ${c.utc}</span>
        </div>
      `).join('');
    }

    modalCityList.addEventListener('click', (e) => {
      const row = e.target.closest('[data-choose-home]');
      if (row) {
        const id = row.getAttribute('data-choose-home');
        const city = WORLD_CITIES_DATA.find(c => c.id === id);
        if (city) {
          homeCity = city;
          updateLiveClocks();
          renderWeatherAndSunTimes();
          syncCalendarCountry(city.country);
          locationModal.classList.add('hidden');
        }
      }
    });

    // Open Calendar trigger
    document.getElementById('btnOpenCalendarModal').addEventListener('click', () => {
      document.getElementById('calendarDisplaySection').scrollIntoView({ behavior: 'smooth' });
    });
  }

  // Run immediately when DOM is loaded
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

  function renderHolidays(country, year) {
    if (!holidayList || !holidayCountryName) return;
    holidayCountryName.textContent = country;
    holidayList.innerHTML = '';

    const list = typeof window.getHolidaysForYear === 'function'
      ? window.getHolidaysForYear(country, year)
      : [];

    if (list.length === 0) {
      holidayList.innerHTML = '<li style="grid-column: 1/-1; color:#94a3b8; font-style:italic;">No official holiday data found.</li>';
      return;
    }

    list.forEach(h => {
      const li = document.createElement('li');
      li.className = 'holiday-item';
      li.style.background = '#ffffff';
      li.style.border = '1px solid #e2e8f0';
      li.style.borderRadius = '8px';
      li.style.padding = '8px 12px';
      li.style.display = 'flex';
      li.style.justifyContent = 'space-between';
      li.style.alignItems = 'center';
      
      const monthNames = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
      li.innerHTML = `
        <span style="font-weight:600; color:#1e293b;"><i class="fa-solid fa-flag" style="color:#ef4444; font-size:0.8rem; margin-right:6px;"></i>${h.name}</span>
        <span style="font-weight:700; color:#2563eb; font-size:0.85rem; background:#eff6ff; padding:2px 8px; border-radius:6px;">${monthNames[h.month-1]} ${h.day}</span>
      `;
      holidayList.appendChild(li);
    });
  }

  // Dynamic article date stamp
  const articleDate = document.querySelector('.article-date');
  if (articleDate) {
    const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    const now = new Date();
    articleDate.textContent = `Updated: ${monthNames[now.getMonth()]} ${now.getFullYear()}`;
  }
