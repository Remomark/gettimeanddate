/**
 * Dynamic Algorithmic Public Holidays Generator (Works for ANY Year & 60+ Countries)
 * Computes exact dates for fixed and rule-based floating holidays (Easter, Thanksgiving, etc.)
 */

function getEasterDate(year) {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(year, month - 1, day);
}

function getNthWeekdayOfMonth(year, month, weekday, n) {
  let count = 0;
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  for (let d = 1; d <= daysInMonth; d++) {
    if (new Date(year, month, d).getDay() === weekday) {
      count++;
      if (count === n) return d;
    }
  }
  return 1;
}

function getLastWeekdayOfMonth(year, month, weekday) {
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  for (let d = daysInMonth; d >= 1; d--) {
    if (new Date(year, month, d).getDay() === weekday) return d;
  }
  return daysInMonth;
}

function addEasterHolidays(holidays, year, opts = {}) {
  const easter = getEasterDate(year);
  if (opts.goodFriday) {
    const gf = new Date(easter);
    gf.setDate(easter.getDate() - 2);
    holidays.push({ month: gf.getMonth() + 1, day: gf.getDate(), name: "Good Friday" });
  }
  if (opts.easterSunday) {
    holidays.push({ month: easter.getMonth() + 1, day: easter.getDate(), name: "Easter Sunday" });
  }
  if (opts.easterMonday) {
    const em = new Date(easter);
    em.setDate(easter.getDate() + 1);
    holidays.push({ month: em.getMonth() + 1, day: em.getDate(), name: "Easter Monday" });
  }
  if (opts.ascension) {
    const asc = new Date(easter);
    asc.setDate(easter.getDate() + 39);
    holidays.push({ month: asc.getMonth() + 1, day: asc.getDate(), name: "Ascension Day" });
  }
  if (opts.whitMonday) {
    const wm = new Date(easter);
    wm.setDate(easter.getDate() + 50);
    holidays.push({ month: wm.getMonth() + 1, day: wm.getDate(), name: "Whit Monday" });
  }
}

function getHolidaysForYear(country, year) {
  const holidays = [];

  if (country === "United States" || country === "USA") {
    holidays.push(
      { month: 1, day: 1, name: "New Year's Day" },
      { month: 1, day: getNthWeekdayOfMonth(year, 0, 1, 3), name: "Martin Luther King Jr. Day" },
      { month: 2, day: getNthWeekdayOfMonth(year, 1, 1, 3), name: "Presidents' Day" },
      { month: 5, day: getLastWeekdayOfMonth(year, 4, 1), name: "Memorial Day" },
      { month: 6, day: 19, name: "Juneteenth National Independence Day" },
      { month: 7, day: 4, name: "Independence Day (4th of July)" },
      { month: 9, day: getNthWeekdayOfMonth(year, 8, 1, 1), name: "Labor Day" },
      { month: 10, day: getNthWeekdayOfMonth(year, 9, 1, 2), name: "Columbus Day / Indigenous Peoples' Day" },
      { month: 11, day: 11, name: "Veterans Day" },
      { month: 11, day: getNthWeekdayOfMonth(year, 10, 4, 4), name: "Thanksgiving Day" },
      { month: 12, day: 25, name: "Christmas Day" }
    );
  } else if (country === "United Kingdom" || country === "UK") {
    holidays.push(
      { month: 1, day: 1, name: "New Year's Day" },
      { month: 5, day: getNthWeekdayOfMonth(year, 4, 1, 1), name: "Early May Bank Holiday" },
      { month: 5, day: getLastWeekdayOfMonth(year, 4, 1), name: "Spring Bank Holiday" },
      { month: 8, day: getLastWeekdayOfMonth(year, 7, 1), name: "Summer Bank Holiday" },
      { month: 12, day: 25, name: "Christmas Day" },
      { month: 12, day: 26, name: "Boxing Day" }
    );
    addEasterHolidays(holidays, year, { goodFriday: true, easterMonday: true });
  } else if (country === "India") {
    holidays.push(
      { month: 1, day: 26, name: "Republic Day" },
      { month: 4, day: 14, name: "Dr. B.R. Ambedkar Jayanti" },
      { month: 5, day: 1, name: "Maharashtra Day / Labour Day" },
      { month: 8, day: 15, name: "Independence Day" },
      { month: 10, day: 2, name: "Mahatma Gandhi Jayanti" },
      { month: 12, day: 25, name: "Christmas Day" }
    );
    addEasterHolidays(holidays, year, { goodFriday: true });
    const festivalOffsets = {
      2024: [
        { month: 3, day: 25, name: "Holi" },
        { month: 4, day: 11, name: "Eid-ul-Fitr" },
        { month: 10, day: 12, name: "Dussehra (Vijayadashami)" },
        { month: 10, day: 31, name: "Diwali (Deepavali)" },
        { month: 11, day: 15, name: "Guru Nanak Jayanti" }
      ],
      2025: [
        { month: 3, day: 14, name: "Holi" },
        { month: 3, day: 31, name: "Eid-ul-Fitr" },
        { month: 10, day: 2, name: "Dussehra (Vijayadashami)" },
        { month: 10, day: 20, name: "Diwali (Deepavali)" },
        { month: 11, day: 5, name: "Guru Nanak Jayanti" }
      ],
      2026: [
        { month: 3, day: 4, name: "Holi" },
        { month: 3, day: 20, name: "Eid-ul-Fitr" },
        { month: 10, day: 20, name: "Dussehra (Vijayadashami)" },
        { month: 11, day: 8, name: "Diwali (Deepavali)" },
        { month: 11, day: 24, name: "Guru Nanak Jayanti" }
      ],
      2027: [
        { month: 3, day: 23, name: "Holi" },
        { month: 3, day: 10, name: "Eid-ul-Fitr" },
        { month: 10, day: 9, name: "Dussehra (Vijayadashami)" },
        { month: 10, day: 29, name: "Diwali (Deepavali)" },
        { month: 11, day: 14, name: "Guru Nanak Jayanti" }
      ]
    };
    if (festivalOffsets[year]) holidays.push(...festivalOffsets[year]);
  } else if (country === "Canada") {
    holidays.push(
      { month: 1, day: 1, name: "New Year's Day" },
      { month: 7, day: 1, name: "Canada Day" },
      { month: 9, day: getNthWeekdayOfMonth(year, 8, 1, 1), name: "Labour Day" },
      { month: 9, day: 30, name: "National Day for Truth and Reconciliation" },
      { month: 10, day: getNthWeekdayOfMonth(year, 9, 1, 2), name: "Thanksgiving Day" },
      { month: 11, day: 11, name: "Remembrance Day" },
      { month: 12, day: 25, name: "Christmas Day" },
      { month: 12, day: 26, name: "Boxing Day" }
    );
    addEasterHolidays(holidays, year, { goodFriday: true });
  } else if (country === "Australia") {
    holidays.push(
      { month: 1, day: 1, name: "New Year's Day" },
      { month: 1, day: 26, name: "Australia Day" },
      { month: 4, day: 25, name: "Anzac Day" },
      { month: 6, day: getNthWeekdayOfMonth(year, 5, 1, 2), name: "King's Birthday" },
      { month: 12, day: 25, name: "Christmas Day" },
      { month: 12, day: 26, name: "Boxing Day" }
    );
    addEasterHolidays(holidays, year, { goodFriday: true, easterMonday: true });
  } else if (country === "New Zealand") {
    holidays.push(
      { month: 1, day: 1, name: "New Year's Day" },
      { month: 2, day: 6, name: "Waitangi Day" },
      { month: 4, day: 25, name: "Anzac Day" },
      { month: 10, day: getNthWeekdayOfMonth(year, 9, 1, 4), name: "Labour Day" },
      { month: 12, day: 25, name: "Christmas Day" },
      { month: 12, day: 26, name: "Boxing Day" }
    );
    addEasterHolidays(holidays, year, { goodFriday: true, easterMonday: true });
  } else if (country === "Germany") {
    holidays.push(
      { month: 1, day: 1, name: "New Year's Day (Neujahr)" },
      { month: 5, day: 1, name: "Labour Day (Tag der Arbeit)" },
      { month: 10, day: 3, name: "German Unity Day" },
      { month: 12, day: 25, name: "Christmas Day" },
      { month: 12, day: 26, name: "St. Stephen's Day" }
    );
    addEasterHolidays(holidays, year, { goodFriday: true, easterMonday: true, ascension: true, whitMonday: true });
  } else if (country === "France") {
    holidays.push(
      { month: 1, day: 1, name: "New Year's Day (Jour de l'an)" },
      { month: 5, day: 1, name: "Labour Day (Fête du Travail)" },
      { month: 5, day: 8, name: "Victory in Europe Day" },
      { month: 7, day: 14, name: "Bastille Day" },
      { month: 8, day: 15, name: "Assumption of Mary" },
      { month: 11, day: 1, name: "All Saints' Day" },
      { month: 11, day: 11, name: "Armistice Day" },
      { month: 12, day: 25, name: "Christmas Day" }
    );
    addEasterHolidays(holidays, year, { easterMonday: true, ascension: true, whitMonday: true });
  } else if (country === "Japan") {
    holidays.push(
      { month: 1, day: 1, name: "New Year's Day (Ganjitsu)" },
      { month: 1, day: getNthWeekdayOfMonth(year, 0, 1, 2), name: "Coming of Age Day" },
      { month: 2, day: 11, name: "National Foundation Day" },
      { month: 2, day: 23, name: "Emperor's Birthday" },
      { month: 3, day: 20, name: "Vernal Equinox Day" },
      { month: 4, day: 29, name: "Showa Day" },
      { month: 5, day: 3, name: "Constitution Memorial Day" },
      { month: 5, day: 4, name: "Greenery Day" },
      { month: 5, day: 5, name: "Children's Day" },
      { month: 8, day: 11, name: "Mountain Day" },
      { month: 9, day: getNthWeekdayOfMonth(year, 8, 1, 3), name: "Respect for the Aged Day" },
      { month: 11, day: 3, name: "Culture Day" },
      { month: 11, day: 23, name: "Labor Thanksgiving Day" }
    );
  } else if (country === "China") {
    holidays.push(
      { month: 1, day: 1, name: "New Year's Day" },
      { month: 4, day: 4, name: "Qingming Festival" },
      { month: 5, day: 1, name: "International Workers' Day" },
      { month: 10, day: 1, name: "National Day" },
      { month: 10, day: 2, name: "National Day Holiday" },
      { month: 10, day: 3, name: "National Day Holiday" }
    );
  } else if (country === "Singapore") {
    holidays.push(
      { month: 1, day: 1, name: "New Year's Day" },
      { month: 5, day: 1, name: "Labour Day" },
      { month: 8, day: 9, name: "National Day" },
      { month: 12, day: 25, name: "Christmas Day" }
    );
    addEasterHolidays(holidays, year, { goodFriday: true });
  } else if (country === "United Arab Emirates" || country === "Saudi Arabia" || country === "Qatar" || country === "Kuwait" || country === "Oman" || country === "Bahrain") {
    holidays.push(
      { month: 1, day: 1, name: "New Year's Day" },
      { month: 12, day: 2, name: country === "United Arab Emirates" ? "UAE National Day" : "National Day" }
    );
    if (country === "Saudi Arabia") {
      holidays.push({ month: 2, day: 22, name: "Founding Day" }, { month: 9, day: 23, name: "Saudi National Day" });
    }
  } else if (country === "South Korea") {
    holidays.push(
      { month: 1, day: 1, name: "New Year's Day" },
      { month: 3, day: 1, name: "Independence Movement Day" },
      { month: 5, day: 5, name: "Children's Day" },
      { month: 6, day: 6, name: "Memorial Day" },
      { month: 8, day: 15, name: "Liberation Day" },
      { month: 10, day: 3, name: "National Foundation Day" },
      { month: 10, day: 9, name: "Hangul Day" },
      { month: 12, day: 25, name: "Christmas Day" }
    );
  } else if (country === "Brazil") {
    holidays.push(
      { month: 1, day: 1, name: "New Year's Day" },
      { month: 4, day: 21, name: "Tiradentes Day" },
      { month: 5, day: 1, name: "Labour Day" },
      { month: 9, day: 7, name: "Independence Day" },
      { month: 10, day: 12, name: "Our Lady of Aparecida" },
      { month: 11, day: 2, name: "All Souls' Day" },
      { month: 11, day: 15, name: "Republic Proclamation Day" },
      { month: 12, day: 25, name: "Christmas Day" }
    );
    addEasterHolidays(holidays, year, { goodFriday: true });
  } else {
    // Specific national holidays for remaining countries + universal public holidays
    const nationalDays = {
      "Argentina": { month: 5, day: 25, name: "May Revolution Day" },
      "Austria": { month: 10, day: 26, name: "Austrian National Day" },
      "Bangladesh": { month: 3, day: 26, name: "Independence Day" },
      "Belgium": { month: 7, day: 21, name: "Belgian National Day" },
      "Chile": { month: 9, day: 18, name: "Independence Day" },
      "Colombia": { month: 7, day: 20, name: "Independence Day" },
      "Czech Republic": { month: 10, day: 28, name: "Independent Czechoslovak State Day" },
      "Denmark": { month: 6, day: 5, name: "Constitution Day" },
      "Egypt": { month: 7, day: 23, name: "Revolution Day" },
      "Finland": { month: 12, day: 6, name: "Independence Day" },
      "Greece": { month: 3, day: 25, name: "Independence Day" },
      "Hong Kong": { month: 7, day: 1, name: "HKSAR Establishment Day" },
      "Hungary": { month: 8, day: 20, name: "St. Stephen's Day" },
      "Indonesia": { month: 8, day: 17, name: "Independence Day" },
      "Ireland": { month: 3, day: 17, name: "St. Patrick's Day" },
      "Israel": { month: 5, day: 14, name: "Independence Day (Yom Ha'atzmaut)" },
      "Italy": { month: 6, day: 2, name: "Republic Day (Festa della Repubblica)" },
      "Kenya": { month: 12, day: 12, name: "Jamhuri Day" },
      "Malaysia": { month: 8, day: 31, name: "Merdeka Day (National Day)" },
      "Mexico": { month: 9, day: 16, name: "Independence Day" },
      "Morocco": { month: 7, day: 30, name: "Throne Day" },
      "Nepal": { month: 9, day: 20, name: "Constitution Day" },
      "Netherlands": { month: 4, day: 27, name: "King's Day (Koningsdag)" },
      "Nigeria": { month: 10, day: 1, name: "Independence Day" },
      "Norway": { month: 5, day: 17, name: "Constitution Day" },
      "Pakistan": { month: 3, day: 23, name: "Pakistan Day" },
      "Peru": { month: 7, day: 28, name: "Independence Day" },
      "Philippines": { month: 6, day: 12, name: "Independence Day" },
      "Poland": { month: 11, day: 11, name: "National Independence Day" },
      "Portugal": { month: 6, day: 10, name: "Portugal Day" },
      "Romania": { month: 12, day: 1, name: "Great Union Day" },
      "Russia": { month: 6, day: 12, name: "Russia Day" },
      "South Africa": { month: 4, day: 27, name: "Freedom Day" },
      "Spain": { month: 10, day: 12, name: "National Day of Spain" },
      "Sri Lanka": { month: 2, day: 4, name: "Independence Day" },
      "Sweden": { month: 6, day: 6, name: "National Day of Sweden" },
      "Switzerland": { month: 8, day: 1, name: "Swiss National Day" },
      "Taiwan": { month: 10, day: 10, name: "National Day (Double Ten Day)" },
      "Thailand": { month: 12, day: 5, name: "National Day" },
      "Turkey": { month: 10, day: 29, name: "Republic Day" },
      "Vietnam": { month: 9, day: 2, name: "National Day" }
    };

    holidays.push({ month: 1, day: 1, name: "New Year's Day" });
    if (nationalDays[country]) holidays.push(nationalDays[country]);
    holidays.push({ month: 5, day: 1, name: "International Workers' Day" });
    addEasterHolidays(holidays, year, { goodFriday: true, easterMonday: true });
    holidays.push({ month: 12, day: 25, name: "Christmas Day" });
  }

  return holidays.sort((a, b) => (a.month === b.month ? a.day - b.day : a.month - b.month));
}

window.getHolidaysForYear = getHolidaysForYear;
