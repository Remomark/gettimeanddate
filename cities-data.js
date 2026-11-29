// Official Standard Global Cities and IANA Timezones Dataset
const WORLD_CITIES_DATA = [
  {
    "id": "mumbai",
    "name": "Mumbai",
    "country": "India",
    "region": "Asia",
    "timezone": "Asia/Kolkata",
    "utc": "+05:30",
    "lat": 19.076,
    "lon": 72.8777,
    "isHome": true
  },
  {
    "id": "delhi",
    "name": "New Delhi",
    "country": "India",
    "region": "Asia",
    "timezone": "Asia/Kolkata",
    "utc": "+05:30",
    "lat": 28.6139,
    "lon": 77.209
  },
  {
    "id": "bengaluru",
    "name": "Bengaluru",
    "country": "India",
    "region": "Asia",
    "timezone": "Asia/Kolkata",
    "utc": "+05:30",
    "lat": 12.9716,
    "lon": 77.5946
  },
  {
    "id": "hyderabad",
    "name": "Hyderabad",
    "country": "India",
    "region": "Asia",
    "timezone": "Asia/Kolkata",
    "utc": "+05:30",
    "lat": 17.385,
    "lon": 78.4867
  },
  {
    "id": "chennai",
    "name": "Chennai",
    "country": "India",
    "region": "Asia",
    "timezone": "Asia/Kolkata",
    "utc": "+05:30",
    "lat": 13.0827,
    "lon": 80.2707
  },
  {
    "id": "kolkata",
    "name": "Kolkata",
    "country": "India",
    "region": "Asia",
    "timezone": "Asia/Kolkata",
    "utc": "+05:30",
    "lat": 22.5726,
    "lon": 88.3639
  },
  {
    "id": "ahmedabad",
    "name": "Ahmedabad",
    "country": "India",
    "region": "Asia",
    "timezone": "Asia/Kolkata",
    "utc": "+05:30",
    "lat": 23.0225,
    "lon": 72.5714
  },
  {
    "id": "pune",
    "name": "Pune",
    "country": "India",
    "region": "Asia",
    "timezone": "Asia/Kolkata",
    "utc": "+05:30",
    "lat": 18.5204,
    "lon": 73.8567
  },
  {
    "id": "jaipur",
    "name": "Jaipur",
    "country": "India",
    "region": "Asia",
    "timezone": "Asia/Kolkata",
    "utc": "+05:30",
    "lat": 26.9124,
    "lon": 75.7873
  },
  {
    "id": "tokyo",
    "name": "Tokyo",
    "country": "Japan",
    "region": "Asia",
    "timezone": "Asia/Tokyo",
    "utc": "+09:00",
    "lat": 35.6762,
    "lon": 139.6503
  },
  {
    "id": "osaka",
    "name": "Osaka",
    "country": "Japan",
    "region": "Asia",
    "timezone": "Asia/Tokyo",
    "utc": "+09:00",
    "lat": 34.6937,
    "lon": 135.5023
  },
  {
    "id": "seoul",
    "name": "Seoul",
    "country": "South Korea",
    "region": "Asia",
    "timezone": "Asia/Seoul",
    "utc": "+09:00",
    "lat": 37.5665,
    "lon": 126.978
  },
  {
    "id": "beijing",
    "name": "Beijing",
    "country": "China",
    "region": "Asia",
    "timezone": "Asia/Shanghai",
    "utc": "+08:00",
    "lat": 39.9042,
    "lon": 116.4074
  },
  {
    "id": "shanghai",
    "name": "Shanghai",
    "country": "China",
    "region": "Asia",
    "timezone": "Asia/Shanghai",
    "utc": "+08:00",
    "lat": 31.2304,
    "lon": 121.4737
  },
  {
    "id": "hongkong",
    "name": "Hong Kong",
    "country": "Hong Kong",
    "region": "Asia",
    "timezone": "Asia/Hong_Kong",
    "utc": "+08:00",
    "lat": 22.3193,
    "lon": 114.1694
  },
  {
    "id": "taipei",
    "name": "Taipei",
    "country": "Taiwan",
    "region": "Asia",
    "timezone": "Asia/Taipei",
    "utc": "+08:00",
    "lat": 25.033,
    "lon": 121.5654
  },
  {
    "id": "singapore",
    "name": "Singapore",
    "country": "Singapore",
    "region": "Asia",
    "timezone": "Asia/Singapore",
    "utc": "+08:00",
    "lat": 1.3521,
    "lon": 103.8198
  },
  {
    "id": "kualalumpur",
    "name": "Kuala Lumpur",
    "country": "Malaysia",
    "region": "Asia",
    "timezone": "Asia/Kuala_Lumpur",
    "utc": "+08:00",
    "lat": 3.139,
    "lon": 101.6869
  },
  {
    "id": "bangkok",
    "name": "Bangkok",
    "country": "Thailand",
    "region": "Asia",
    "timezone": "Asia/Bangkok",
    "utc": "+07:00",
    "lat": 13.7563,
    "lon": 100.5018
  },
  {
    "id": "jakarta",
    "name": "Jakarta",
    "country": "Indonesia",
    "region": "Asia",
    "timezone": "Asia/Jakarta",
    "utc": "+07:00",
    "lat": -6.2088,
    "lon": 106.8456
  },
  {
    "id": "manila",
    "name": "Manila",
    "country": "Philippines",
    "region": "Asia",
    "timezone": "Asia/Manila",
    "utc": "+08:00",
    "lat": 14.5995,
    "lon": 120.9842
  },
  {
    "id": "hanoi",
    "name": "Hanoi",
    "country": "Vietnam",
    "region": "Asia",
    "timezone": "Asia/Bangkok",
    "utc": "+07:00",
    "lat": 21.0285,
    "lon": 105.8542
  },
  {
    "id": "dhaka",
    "name": "Dhaka",
    "country": "Bangladesh",
    "region": "Asia",
    "timezone": "Asia/Dhaka",
    "utc": "+06:00",
    "lat": 23.8103,
    "lon": 90.4125
  },
  {
    "id": "karachi",
    "name": "Karachi",
    "country": "Pakistan",
    "region": "Asia",
    "timezone": "Asia/Karachi",
    "utc": "+05:00",
    "lat": 24.8607,
    "lon": 67.0011
  },
  {
    "id": "lahore",
    "name": "Lahore",
    "country": "Pakistan",
    "region": "Asia",
    "timezone": "Asia/Karachi",
    "utc": "+05:00",
    "lat": 31.5204,
    "lon": 74.3587
  },
  {
    "id": "colombo",
    "name": "Colombo",
    "country": "Sri Lanka",
    "region": "Asia",
    "timezone": "Asia/Colombo",
    "utc": "+05:30",
    "lat": 6.9271,
    "lon": 79.8612
  },
  {
    "id": "kathmandu",
    "name": "Kathmandu",
    "country": "Nepal",
    "region": "Asia",
    "timezone": "Asia/Kathmandu",
    "utc": "+05:45",
    "lat": 27.7172,
    "lon": 85.324
  },
  {
    "id": "dubai",
    "name": "Dubai",
    "country": "United Arab Emirates",
    "region": "Middle East",
    "timezone": "Asia/Dubai",
    "utc": "+04:00",
    "lat": 25.2048,
    "lon": 55.2708
  },
  {
    "id": "abudhabi",
    "name": "Abu Dhabi",
    "country": "United Arab Emirates",
    "region": "Middle East",
    "timezone": "Asia/Dubai",
    "utc": "+04:00",
    "lat": 24.4539,
    "lon": 54.3773
  },
  {
    "id": "riyadh",
    "name": "Riyadh",
    "country": "Saudi Arabia",
    "region": "Middle East",
    "timezone": "Asia/Riyadh",
    "utc": "+03:00",
    "lat": 24.7136,
    "lon": 46.6753
  },
  {
    "id": "jeddah",
    "name": "Jeddah",
    "country": "Saudi Arabia",
    "region": "Middle East",
    "timezone": "Asia/Riyadh",
    "utc": "+03:00",
    "lat": 21.4858,
    "lon": 39.1925
  },
  {
    "id": "doha",
    "name": "Doha",
    "country": "Qatar",
    "region": "Middle East",
    "timezone": "Asia/Qatar",
    "utc": "+03:00",
    "lat": 25.2854,
    "lon": 51.531
  },
  {
    "id": "kuwait",
    "name": "Kuwait City",
    "country": "Kuwait",
    "region": "Middle East",
    "timezone": "Asia/Kuwait",
    "utc": "+03:00",
    "lat": 29.3759,
    "lon": 47.9774
  },
  {
    "id": "muscat",
    "name": "Muscat",
    "country": "Oman",
    "region": "Middle East",
    "timezone": "Asia/Muscat",
    "utc": "+04:00",
    "lat": 23.5859,
    "lon": 58.4059
  },
  {
    "id": "manama",
    "name": "Manama",
    "country": "Bahrain",
    "region": "Middle East",
    "timezone": "Asia/Bahrain",
    "utc": "+03:00",
    "lat": 26.2285,
    "lon": 50.586
  },
  {
    "id": "telaviv",
    "name": "Tel Aviv",
    "country": "Israel",
    "region": "Middle East",
    "timezone": "Asia/Jerusalem",
    "utc": "+02:00",
    "lat": 32.0853,
    "lon": 34.7818
  },
  {
    "id": "istanbul",
    "name": "Istanbul",
    "country": "Turkey",
    "region": "Middle East",
    "timezone": "Europe/Istanbul",
    "utc": "+03:00",
    "lat": 41.0082,
    "lon": 28.9784
  },
  {
    "id": "london",
    "name": "London",
    "country": "United Kingdom",
    "region": "Europe",
    "timezone": "Europe/London",
    "utc": "+00:00",
    "lat": 51.5074,
    "lon": -0.1278
  },
  {
    "id": "paris",
    "name": "Paris",
    "country": "France",
    "region": "Europe",
    "timezone": "Europe/Paris",
    "utc": "+01:00",
    "lat": 48.8566,
    "lon": 2.3522
  },
  {
    "id": "berlin",
    "name": "Berlin",
    "country": "Germany",
    "region": "Europe",
    "timezone": "Europe/Berlin",
    "utc": "+01:00",
    "lat": 52.52,
    "lon": 13.405
  },
  {
    "id": "frankfurt",
    "name": "Frankfurt",
    "country": "Germany",
    "region": "Europe",
    "timezone": "Europe/Berlin",
    "utc": "+01:00",
    "lat": 50.1109,
    "lon": 8.6821
  },
  {
    "id": "amsterdam",
    "name": "Amsterdam",
    "country": "Netherlands",
    "region": "Europe",
    "timezone": "Europe/Amsterdam",
    "utc": "+01:00",
    "lat": 52.3676,
    "lon": 4.9041
  },
  {
    "id": "rome",
    "name": "Rome",
    "country": "Italy",
    "region": "Europe",
    "timezone": "Europe/Rome",
    "utc": "+01:00",
    "lat": 41.9028,
    "lon": 12.4964
  },
  {
    "id": "madrid",
    "name": "Madrid",
    "country": "Spain",
    "region": "Europe",
    "timezone": "Europe/Madrid",
    "utc": "+01:00",
    "lat": 40.4168,
    "lon": -3.7038
  },
  {
    "id": "barcelona",
    "name": "Barcelona",
    "country": "Spain",
    "region": "Europe",
    "timezone": "Europe/Madrid",
    "utc": "+01:00",
    "lat": 41.3851,
    "lon": 2.1734
  },
  {
    "id": "zurich",
    "name": "Zurich",
    "country": "Switzerland",
    "region": "Europe",
    "timezone": "Europe/Zurich",
    "utc": "+01:00",
    "lat": 47.3769,
    "lon": 8.5417
  },
  {
    "id": "geneva",
    "name": "Geneva",
    "country": "Switzerland",
    "region": "Europe",
    "timezone": "Europe/Zurich",
    "utc": "+01:00",
    "lat": 46.2044,
    "lon": 6.1432
  },
  {
    "id": "vienna",
    "name": "Vienna",
    "country": "Austria",
    "region": "Europe",
    "timezone": "Europe/Vienna",
    "utc": "+01:00",
    "lat": 48.2082,
    "lon": 16.3738
  },
  {
    "id": "brussels",
    "name": "Brussels",
    "country": "Belgium",
    "region": "Europe",
    "timezone": "Europe/Brussels",
    "utc": "+01:00",
    "lat": 50.8503,
    "lon": 4.3517
  },
  {
    "id": "stockholm",
    "name": "Stockholm",
    "country": "Sweden",
    "region": "Europe",
    "timezone": "Europe/Stockholm",
    "utc": "+01:00",
    "lat": 59.3293,
    "lon": 18.0686
  },
  {
    "id": "oslo",
    "name": "Oslo",
    "country": "Norway",
    "region": "Europe",
    "timezone": "Europe/Oslo",
    "utc": "+01:00",
    "lat": 59.9139,
    "lon": 10.7522
  },
  {
    "id": "copenhagen",
    "name": "Copenhagen",
    "country": "Denmark",
    "region": "Europe",
    "timezone": "Europe/Copenhagen",
    "utc": "+01:00",
    "lat": 55.6761,
    "lon": 12.5683
  },
  {
    "id": "helsinki",
    "name": "Helsinki",
    "country": "Finland",
    "region": "Europe",
    "timezone": "Europe/Helsinki",
    "utc": "+02:00",
    "lat": 60.1699,
    "lon": 24.9384
  },
  {
    "id": "dublin",
    "name": "Dublin",
    "country": "Ireland",
    "region": "Europe",
    "timezone": "Europe/Dublin",
    "utc": "+00:00",
    "lat": 53.3498,
    "lon": -6.2603
  },
  {
    "id": "lisbon",
    "name": "Lisbon",
    "country": "Portugal",
    "region": "Europe",
    "timezone": "Europe/Lisbon",
    "utc": "+00:00",
    "lat": 38.7223,
    "lon": -9.1393
  },
  {
    "id": "athens",
    "name": "Athens",
    "country": "Greece",
    "region": "Europe",
    "timezone": "Europe/Athens",
    "utc": "+02:00",
    "lat": 37.9838,
    "lon": 23.7275
  },
  {
    "id": "warsaw",
    "name": "Warsaw",
    "country": "Poland",
    "region": "Europe",
    "timezone": "Europe/Warsaw",
    "utc": "+01:00",
    "lat": 52.2297,
    "lon": 21.0122
  },
  {
    "id": "prague",
    "name": "Prague",
    "country": "Czech Republic",
    "region": "Europe",
    "timezone": "Europe/Prague",
    "utc": "+01:00",
    "lat": 50.0755,
    "lon": 14.4378
  },
  {
    "id": "budapest",
    "name": "Budapest",
    "country": "Hungary",
    "region": "Europe",
    "timezone": "Europe/Budapest",
    "utc": "+01:00",
    "lat": 47.4979,
    "lon": 19.0402
  },
  {
    "id": "bucharest",
    "name": "Bucharest",
    "country": "Romania",
    "region": "Europe",
    "timezone": "Europe/Bucharest",
    "utc": "+02:00",
    "lat": 44.4268,
    "lon": 26.1025
  },
  {
    "id": "moscow",
    "name": "Moscow",
    "country": "Russia",
    "region": "Europe",
    "timezone": "Europe/Moscow",
    "utc": "+03:00",
    "lat": 55.7558,
    "lon": 37.6173
  },
  {
    "id": "newyork",
    "name": "New York",
    "country": "United States",
    "region": "North America",
    "timezone": "America/New_York",
    "utc": "-05:00",
    "lat": 40.7128,
    "lon": -74.006
  },
  {
    "id": "losangeles",
    "name": "Los Angeles",
    "country": "United States",
    "region": "North America",
    "timezone": "America/Los_Angeles",
    "utc": "-08:00",
    "lat": 34.0522,
    "lon": -118.2437
  },
  {
    "id": "chicago",
    "name": "Chicago",
    "country": "United States",
    "region": "North America",
    "timezone": "America/Chicago",
    "utc": "-06:00",
    "lat": 41.8781,
    "lon": -87.6298
  },
  {
    "id": "houston",
    "name": "Houston",
    "country": "United States",
    "region": "North America",
    "timezone": "America/Chicago",
    "utc": "-06:00",
    "lat": 29.7604,
    "lon": -95.3698
  },
  {
    "id": "phoenix",
    "name": "Phoenix",
    "country": "United States",
    "region": "North America",
    "timezone": "America/Phoenix",
    "utc": "-07:00",
    "lat": 33.4484,
    "lon": -112.074
  },
  {
    "id": "philadelphia",
    "name": "Philadelphia",
    "country": "United States",
    "region": "North America",
    "timezone": "America/New_York",
    "utc": "-05:00",
    "lat": 39.9526,
    "lon": -75.1652
  },
  {
    "id": "sanfrancisco",
    "name": "San Francisco",
    "country": "United States",
    "region": "North America",
    "timezone": "America/Los_Angeles",
    "utc": "-08:00",
    "lat": 37.7749,
    "lon": -122.4194
  },
  {
    "id": "seattle",
    "name": "Seattle",
    "country": "United States",
    "region": "North America",
    "timezone": "America/Los_Angeles",
    "utc": "-08:00",
    "lat": 47.6062,
    "lon": -122.3321
  },
  {
    "id": "denver",
    "name": "Denver",
    "country": "United States",
    "region": "North America",
    "timezone": "America/Denver",
    "utc": "-07:00",
    "lat": 39.7392,
    "lon": -104.9903
  },
  {
    "id": "boston",
    "name": "Boston",
    "country": "United States",
    "region": "North America",
    "timezone": "America/New_York",
    "utc": "-05:00",
    "lat": 42.3601,
    "lon": -71.0589
  },
  {
    "id": "miami",
    "name": "Miami",
    "country": "United States",
    "region": "North America",
    "timezone": "America/New_York",
    "utc": "-05:00",
    "lat": 25.7617,
    "lon": -80.1918
  },
  {
    "id": "atlanta",
    "name": "Atlanta",
    "country": "United States",
    "region": "North America",
    "timezone": "America/New_York",
    "utc": "-05:00",
    "lat": 33.749,
    "lon": -84.388
  },
  {
    "id": "dallas",
    "name": "Dallas",
    "country": "United States",
    "region": "North America",
    "timezone": "America/Chicago",
    "utc": "-06:00",
    "lat": 32.7767,
    "lon": -96.797
  },
  {
    "id": "honolulu",
    "name": "Honolulu",
    "country": "United States",
    "region": "North America",
    "timezone": "Pacific/Honolulu",
    "utc": "-10:00",
    "lat": 21.3069,
    "lon": -157.8583
  },
  {
    "id": "anchorage",
    "name": "Anchorage",
    "country": "United States",
    "region": "North America",
    "timezone": "America/Anchorage",
    "utc": "-09:00",
    "lat": 61.2181,
    "lon": -149.9003
  },
  {
    "id": "toronto",
    "name": "Toronto",
    "country": "Canada",
    "region": "North America",
    "timezone": "America/Toronto",
    "utc": "-05:00",
    "lat": 43.6532,
    "lon": -79.3832
  },
  {
    "id": "vancouver",
    "name": "Vancouver",
    "country": "Canada",
    "region": "North America",
    "timezone": "America/Vancouver",
    "utc": "-08:00",
    "lat": 49.2827,
    "lon": -123.1207
  },
  {
    "id": "montreal",
    "name": "Montreal",
    "country": "Canada",
    "region": "North America",
    "timezone": "America/Toronto",
    "utc": "-05:00",
    "lat": 45.5017,
    "lon": -73.5673
  },
  {
    "id": "calgary",
    "name": "Calgary",
    "country": "Canada",
    "region": "North America",
    "timezone": "America/Edmonton",
    "utc": "-07:00",
    "lat": 51.0447,
    "lon": -114.0719
  },
  {
    "id": "mexicocity",
    "name": "Mexico City",
    "country": "Mexico",
    "region": "North America",
    "timezone": "America/Mexico_City",
    "utc": "-06:00",
    "lat": 19.4326,
    "lon": -99.1332
  },
  {
    "id": "saopaulo",
    "name": "S\u00e3o Paulo",
    "country": "Brazil",
    "region": "South America",
    "timezone": "America/Sao_Paulo",
    "utc": "-03:00",
    "lat": -23.5505,
    "lon": -46.6333
  },
  {
    "id": "riodejaneiro",
    "name": "Rio de Janeiro",
    "country": "Brazil",
    "region": "South America",
    "timezone": "America/Sao_Paulo",
    "utc": "-03:00",
    "lat": -22.9068,
    "lon": -43.1729
  },
  {
    "id": "buenosaires",
    "name": "Buenos Aires",
    "country": "Argentina",
    "region": "South America",
    "timezone": "America/Argentina/Buenos_Aires",
    "utc": "-03:00",
    "lat": -34.6037,
    "lon": -58.3816
  },
  {
    "id": "santiago",
    "name": "Santiago",
    "country": "Chile",
    "region": "South America",
    "timezone": "America/Santiago",
    "utc": "-04:00",
    "lat": -33.4489,
    "lon": -70.6693
  },
  {
    "id": "bogota",
    "name": "Bogot\u00e1",
    "country": "Colombia",
    "region": "South America",
    "timezone": "America/Bogota",
    "utc": "-05:00",
    "lat": 4.711,
    "lon": -74.0721
  },
  {
    "id": "lima",
    "name": "Lima",
    "country": "Peru",
    "region": "South America",
    "timezone": "America/Lima",
    "utc": "-05:00",
    "lat": -12.0464,
    "lon": -77.0428
  },
  {
    "id": "sydney",
    "name": "Sydney",
    "country": "Australia",
    "region": "Oceania",
    "timezone": "Australia/Sydney",
    "utc": "+10:00",
    "lat": -33.8688,
    "lon": 151.2093
  },
  {
    "id": "melbourne",
    "name": "Melbourne",
    "country": "Australia",
    "region": "Oceania",
    "timezone": "Australia/Melbourne",
    "utc": "+10:00",
    "lat": -37.8136,
    "lon": 144.9631
  },
  {
    "id": "brisbane",
    "name": "Brisbane",
    "country": "Australia",
    "region": "Oceania",
    "timezone": "Australia/Brisbane",
    "utc": "+10:00",
    "lat": -27.4705,
    "lon": 153.026
  },
  {
    "id": "perth",
    "name": "Perth",
    "country": "Australia",
    "region": "Oceania",
    "timezone": "Australia/Perth",
    "utc": "+08:00",
    "lat": -31.9505,
    "lon": 115.8605
  },
  {
    "id": "auckland",
    "name": "Auckland",
    "country": "New Zealand",
    "region": "Oceania",
    "timezone": "Pacific/Auckland",
    "utc": "+12:00",
    "lat": -36.8485,
    "lon": 174.7633
  },
  {
    "id": "wellington",
    "name": "Wellington",
    "country": "New Zealand",
    "region": "Oceania",
    "timezone": "Pacific/Auckland",
    "utc": "+12:00",
    "lat": -41.2865,
    "lon": 174.7762
  },
  {
    "id": "cairo",
    "name": "Cairo",
    "country": "Egypt",
    "region": "Africa",
    "timezone": "Africa/Cairo",
    "utc": "+02:00",
    "lat": 30.0444,
    "lon": 31.2357
  },
  {
    "id": "johannesburg",
    "name": "Johannesburg",
    "country": "South Africa",
    "region": "Africa",
    "timezone": "Africa/Johannesburg",
    "utc": "+02:00",
    "lat": -26.2041,
    "lon": 28.0473
  },
  {
    "id": "capetown",
    "name": "Cape Town",
    "country": "South Africa",
    "region": "Africa",
    "timezone": "Africa/Johannesburg",
    "utc": "+02:00",
    "lat": -33.9249,
    "lon": 18.4241
  },
  {
    "id": "nairobi",
    "name": "Nairobi",
    "country": "Kenya",
    "region": "Africa",
    "timezone": "Africa/Nairobi",
    "utc": "+03:00",
    "lat": -1.2921,
    "lon": 36.8219
  },
  {
    "id": "lagos",
    "name": "Lagos",
    "country": "Nigeria",
    "region": "Africa",
    "timezone": "Africa/Lagos",
    "utc": "+01:00",
    "lat": 6.5244,
    "lon": 3.3792
  },
  {
    "id": "casablanca",
    "name": "Casablanca",
    "country": "Morocco",
    "region": "Africa",
    "timezone": "Africa/Casablanca",
    "utc": "+01:00",
    "lat": 33.5731,
    "lon": -7.5898
  }
];

if (typeof window !== 'undefined') window.WORLD_CITIES_DATA = WORLD_CITIES_DATA;
