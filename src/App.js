import { useState, useEffect, useMemo, useCallback } from "react";

const VENUE_CONFIG = {
  uber: {
    name: "Uber Arena",
    short: "UBER",
    color: "#E8C547",
    url: "https://www.uber-arena.de/events-tickets",
  },
  lido: {
    name: "Lido Berlin",
    short: "LIDO",
    color: "#FF6B9D",
    url: "https://www.lido-berlin.de",
  },
  so36: {
    name: "SO36",
    short: "SO36",
    color: "#4ADEAA",
    url: "https://www.so36.com/veranstalter/so36",
  },
  binuu: {
    name: "Bi Nuu",
    short: "BINUU",
    color: "#A78BFA",
    url: "https://binuu.de/de/events",
  },
  festsaal: {
    name: "Festsaal Kreuzberg",
    short: "FSAAL",
    color: "#FB923C",
    url: "https://festsaal-kreuzberg.de/de",
  },
};

const CATEGORY_CONFIG = {
  konzert: { label: "Konzert", color: "#E8C547", icon: "♪" },
  party: { label: "Party", color: "#FF6B9D", icon: "✦" },
  comedy: { label: "Comedy", color: "#6EE7B7", icon: "☺" },
  show: { label: "Show", color: "#A78BFA", icon: "★" },
  sport: { label: "Sport", color: "#60A5FA", icon: "⚡" },
  festival: { label: "Festival", color: "#FB923C", icon: "◈" },
};

const STATIC_EVENTS = [
  // UBER ARENA
  {
    date: "2026-03-31",
    time: "19:30",
    title: "Eisbären Berlin vs. Straubing Tigers",
    venue: "uber",
    category: "sport",
    price: "ab 19 €",
    url: "https://www.uber-arena.de/events/detail/eisbaeren-berlin-2026-po_vf4/2026-03-31-1930",
  },
  {
    date: "2026-04-01",
    time: "19:00",
    title: "Louis Tomlinson",
    venue: "uber",
    category: "konzert",
    price: "ab 71,50 €",
    url: "https://www.uber-arena.de/events/detail/louis-tomlinson/2026-04-01-1900",
  },
  {
    date: "2026-04-05",
    time: "15:00",
    title: "ALBA BERLIN vs. EWE Baskets Oldenburg",
    venue: "uber",
    category: "sport",
    price: "ab 55 €",
    url: "https://www.uber-arena.de/events/detail/alba-berlin-oldenburg-4/2026-04-05-1500",
  },
  {
    date: "2026-04-11",
    time: "20:00",
    title: "Santiano",
    venue: "uber",
    category: "konzert",
    price: "ab 62,40 €",
    url: "https://www.uber-arena.de/events/detail/santiano-2026/2026-04-11-2000",
  },
  {
    date: "2026-04-13",
    time: "20:00",
    title: "Alex Warren",
    venue: "uber",
    category: "konzert",
    price: "ab 54,25 €",
    url: "https://www.uber-arena.de/events/detail/alex-warren/2026-04-13-2000",
  },
  {
    date: "2026-04-16",
    time: "20:00",
    title: "Howard Carpendale – Abschiedstournee",
    venue: "uber",
    category: "konzert",
    price: "ab 72,40 €",
    url: "https://www.uber-arena.de/events/detail/howard-carpendale-2026/2026-04-16-2000",
  },
  {
    date: "2026-04-18",
    time: "19:30",
    title: "ABBAMANIA THE SHOW",
    venue: "uber",
    category: "konzert",
    price: "ab 62,40 €",
    url: "https://www.uber-arena.de/events/detail/abbamania-26/2026-04-18-1930",
  },
  {
    date: "2026-04-20",
    time: "20:00",
    title: "ALBA BERLIN vs. Telekom Baskets Bonn",
    venue: "uber",
    category: "sport",
    price: "ab 55 €",
    url: "https://www.uber-arena.de/events/detail/alba-berlin-bonn-3/2026-04-20-2000",
  },
  {
    date: "2026-04-21",
    time: "19:00",
    title: "5 Seconds of Summer",
    venue: "uber",
    category: "konzert",
    price: "ab 72,85 €",
    url: "https://www.uber-arena.de/events/detail/5sos-26/2026-04-21-1900",
  },
  {
    date: "2026-04-25",
    time: "20:00",
    title: "Nico Stank",
    venue: "uber",
    category: "comedy",
    price: "ab 52,20 €",
    url: "https://www.uber-arena.de/events/detail/nico-stank/2026-04-25-2000",
  },
  {
    date: "2026-04-29",
    time: "19:30",
    title: "Tame Impala",
    venue: "uber",
    category: "konzert",
    price: "ab 80,47 €",
    url: "https://www.uber-arena.de/events/detail/tame-impala/2026-04-29-1930",
  },
  {
    date: "2026-05-01",
    time: "20:30",
    title: "ROSALÍA",
    venue: "uber",
    category: "konzert",
    price: "ab 71 €",
    url: "https://www.uber-arena.de/events/detail/rosalia/2026-05-01-2030",
  },
  {
    date: "2026-05-02",
    time: "19:30",
    title: "Johannes Oerding",
    venue: "uber",
    category: "konzert",
    price: "ab 68 €",
    url: "https://www.uber-arena.de/events/detail/johannes-oerding-2026/2026-05-02-1930",
  },
  {
    date: "2026-05-03",
    time: "15:00",
    title: "ALBA BERLIN vs. NINERS Chemnitz",
    venue: "uber",
    category: "sport",
    price: "ab 55 €",
    url: "https://www.uber-arena.de/events/detail/alba-berlin-bonn-4/2026-05-03-1500",
  },
  {
    date: "2026-05-08",
    time: "20:00",
    title: "Michael Patrick Kelly",
    venue: "uber",
    category: "konzert",
    price: "ab 59,50 €",
    url: "https://www.uber-arena.de/events/detail/michael-patrick-kelly-2026/2026-05-08-2000",
  },
  {
    date: "2026-05-09",
    time: "14:00",
    title: "Ehrlich Brothers: Diamonds (14 Uhr)",
    venue: "uber",
    category: "show",
    price: "ab 54,75 €",
    url: "https://www.uber-arena.de/events/detail/diamonds-zusatz/2026-05-09-1400",
  },
  {
    date: "2026-05-09",
    time: "19:00",
    title: "Ehrlich Brothers: Diamonds (19 Uhr)",
    venue: "uber",
    category: "show",
    price: "ab 54,75 €",
    url: "https://www.uber-arena.de/events/detail/diamonds-zusatz/2026-05-09-1900",
  },
  {
    date: "2026-05-10",
    time: "11:00",
    title: "Ehrlich Brothers: Diamonds (11 Uhr)",
    venue: "uber",
    category: "show",
    price: "ab 54,75 €",
    url: "https://www.uber-arena.de/events/detail/diamonds-zusatz/2026-05-10-1100",
  },
  {
    date: "2026-05-10",
    time: "17:00",
    title: "Ehrlich Brothers: Diamonds (17 Uhr)",
    venue: "uber",
    category: "show",
    price: "ab 54,75 €",
    url: "https://www.uber-arena.de/events/detail/diamonds-zusatz/2026-05-10-1700",
  },
  {
    date: "2026-05-15",
    time: "20:00",
    title: "FREI.WILD",
    venue: "uber",
    category: "konzert",
    price: "ab 60,15 €",
    url: "https://www.uber-arena.de/events/detail/freiwild-2026/2026-05-15-2000",
  },
  {
    date: "2026-05-16",
    time: "20:00",
    title: "Schiller",
    venue: "uber",
    category: "konzert",
    price: "ab 62,30 €",
    url: "https://www.uber-arena.de/events/detail/schiller-2026/2026-05-16-2000",
  },
  {
    date: "2026-05-23",
    time: "20:00",
    title: "TWICE",
    venue: "uber",
    category: "konzert",
    price: "ab 77,25 €",
    url: "https://www.uber-arena.de/events/detail/twice-2026/2026-05-23-2000",
  },
  {
    date: "2026-05-28",
    time: "20:00",
    title: "NE-YO & AKON",
    venue: "uber",
    category: "konzert",
    price: "ab 65,75 €",
    url: "https://www.uber-arena.de/events/detail/ne-yo-akon/2026-05-28-2000",
  },
  {
    date: "2026-06-04",
    time: "20:00",
    title: "KAYTRANADA",
    venue: "uber",
    category: "konzert",
    price: "ab 60 €",
    url: "https://www.uber-arena.de/events/detail/kaytranada/2026-06-04-2000",
  },
  {
    date: "2026-06-05",
    time: "20:00",
    title: "Zucchero",
    venue: "uber",
    category: "konzert",
    price: "ab 64,45 €",
    url: "https://www.uber-arena.de/events/detail/zucchero-26/2026-06-05-2000",
  },
  {
    date: "2026-06-06",
    time: "20:00",
    title: "Tutty Tran",
    venue: "uber",
    category: "comedy",
    price: "ab 44,70 €",
    url: "https://www.uber-arena.de/events/detail/tutty-tran/2026-06-06-2000",
  },
  {
    date: "2026-06-11",
    time: "19:00",
    title: "6K UNITED!",
    venue: "uber",
    category: "konzert",
    price: "ab 27,40 €",
    url: "https://www.uber-arena.de/events/detail/6kunited-26/2026-06-11-1900",
  },
  {
    date: "2026-06-12",
    time: "19:00",
    title: "6K UNITED!",
    venue: "uber",
    category: "konzert",
    price: "ab 27,40 €",
    url: "https://www.uber-arena.de/events/detail/6kunited-26/2026-06-12-1900",
  },
  {
    date: "2026-06-13",
    time: "20:00",
    title: "DJ BoBo",
    venue: "uber",
    category: "konzert",
    price: "ab 40,15 €",
    url: "https://www.uber-arena.de/events/detail/djbobo_2026/2026-06-13-2000",
  },
  {
    date: "2026-06-14",
    time: "18:00",
    title: "DJ BoBo",
    venue: "uber",
    category: "konzert",
    price: "ab 40,15 €",
    url: "https://www.uber-arena.de/events/detail/djbobo_2026/2026-06-14-1800",
  },
  {
    date: "2026-06-17",
    time: "20:00",
    title: "Doja Cat",
    venue: "uber",
    category: "konzert",
    price: "ab 65,75 €",
    url: "https://www.uber-arena.de/events/detail/doja-cat/2026-06-17-2000",
  },
  {
    date: "2026-06-18",
    time: "19:30",
    title: "Jimmy Carr",
    venue: "uber",
    category: "comedy",
    price: "ab 63,75 €",
    url: "https://www.uber-arena.de/events/detail/jimmy-carr/2026-06-18-1930",
  },
  {
    date: "2026-06-20",
    time: "18:00",
    title: "OKTAGON 90",
    venue: "uber",
    category: "sport",
    price: "ab 49 €",
    url: "https://www.uber-arena.de/events/detail/oktagon/2026-06-20-1800",
  },
  {
    date: "2026-06-23",
    time: "20:00",
    title: "Guns N' Roses",
    venue: "uber",
    category: "konzert",
    price: "ab 77,25 €",
    url: "https://www.uber-arena.de/events/detail/guns-n-roses/2026-06-23-2000",
  },
  {
    date: "2026-06-25",
    time: "20:00",
    title: "Guns N' Roses",
    venue: "uber",
    category: "konzert",
    price: "ab 77,25 €",
    url: "https://www.uber-arena.de/events/detail/guns-n-roses/2026-06-25-2000",
  },
  {
    date: "2026-07-04",
    time: "17:00",
    title: "DIKKA",
    venue: "uber",
    category: "konzert",
    price: "ab 52,25 €",
    url: "https://www.uber-arena.de/events/detail/dikka-2026/2026-07-04-1700",
  },
  {
    date: "2026-07-05",
    time: "17:00",
    title: "DIKKA",
    venue: "uber",
    category: "konzert",
    price: "ab 52,25 €",
    url: "https://www.uber-arena.de/events/detail/dikka-2026/2026-07-05-1700",
  },
  {
    date: "2026-07-08",
    time: "19:00",
    title: "Robyn",
    venue: "uber",
    category: "konzert",
    price: "ab 87,40 €",
    url: "https://www.uber-arena.de/events/detail/robyn/2026-07-08-1900",
  },
  {
    date: "2026-07-27",
    time: "20:00",
    title: "Lenny Kravitz",
    venue: "uber",
    category: "konzert",
    price: "ab 80,40 €",
    url: "https://www.uber-arena.de/events/detail/lenny-kravitz-26/2026-07-27-2000",
  },
  {
    date: "2026-09-15",
    time: "20:00",
    title: "Apache 207",
    venue: "uber",
    category: "konzert",
    price: "ab 69,90 €",
    url: "https://www.uber-arena.de/events/detail/apache207-zusatzshows/2026-09-15-2000",
  },
  {
    date: "2026-09-16",
    time: "20:00",
    title: "Apache 207",
    venue: "uber",
    category: "konzert",
    price: "ab 69,90 €",
    url: "https://www.uber-arena.de/events/detail/apache207-zusatzshows/2026-09-16-2000",
  },
  {
    date: "2026-09-28",
    time: "19:30",
    title: "A$AP Rocky",
    venue: "uber",
    category: "konzert",
    price: "ab 65,75 €",
    url: "https://www.uber-arena.de/events/detail/asap-rocky/2026-09-28-1930",
  },
  {
    date: "2026-10-02",
    time: "20:00",
    title: "Bryan Adams",
    venue: "uber",
    category: "konzert",
    price: "ab 60 €",
    url: "https://www.uber-arena.de/events/detail/bryan-adams-berlin/2026-10-02-2000",
  },
  {
    date: "2026-10-07",
    time: "20:00",
    title: "J. Cole",
    venue: "uber",
    category: "konzert",
    price: "ab 71,50 €",
    url: "https://www.uber-arena.de/events/detail/j-cole/2026-10-07-2000",
  },
  {
    date: "2026-10-29",
    time: "19:30",
    title: "The World of Hans Zimmer",
    venue: "uber",
    category: "konzert",
    price: "ab 67,15 €",
    url: "https://www.uber-arena.de/events/detail/hanszimmer-26/2026-10-29-1930",
  },
  {
    date: "2026-11-04",
    time: "19:30",
    title: "Deep Purple",
    venue: "uber",
    category: "konzert",
    price: "ab 98,88 €",
    url: "https://www.uber-arena.de/events/detail/deep-purple-26/2026-11-04-1930",
  },
  {
    date: "2026-11-07",
    time: "20:00",
    title: "Tokio Hotel",
    venue: "uber",
    category: "konzert",
    price: "ab 72,10 €",
    url: "https://www.uber-arena.de/events/detail/tokio-hotel-2026/2026-11-07-2000",
  },
  {
    date: "2026-11-08",
    time: "20:00",
    title: "Jungle",
    venue: "uber",
    category: "konzert",
    price: "ab 65,60 €",
    url: "https://www.uber-arena.de/events/detail/jungle-26/2026-11-08-2000",
  },
  {
    date: "2026-11-11",
    time: "19:15",
    title: "Bloc Party & Interpol",
    venue: "uber",
    category: "konzert",
    price: "ab 54,25 €",
    url: "https://www.uber-arena.de/events/detail/bloc-party-interpol/2026-11-11-1915",
  },
  {
    date: "2026-11-14",
    time: "19:00",
    title: "koRn",
    venue: "uber",
    category: "konzert",
    price: "ab 79,65 €",
    url: "https://www.uber-arena.de/events/detail/korn-berlin/2026-11-14-1900",
  },
  {
    date: "2026-11-16",
    time: "20:00",
    title: "Placebo",
    venue: "uber",
    category: "konzert",
    price: "ab 89,15 €",
    url: "https://www.uber-arena.de/events/detail/placebo-26/2026-11-16-2000",
  },
  {
    date: "2026-12-17",
    time: "20:00",
    title: "Die Fantastischen Vier",
    venue: "uber",
    category: "konzert",
    price: "ab 69,90 €",
    url: "https://www.uber-arena.de/events/detail/die-fantastischen-vier-2/2026-12-17-2000",
  },
  {
    date: "2027-02-21",
    time: "20:00",
    title: "RUSH",
    venue: "uber",
    category: "konzert",
    price: "ab 117,60 €",
    url: "https://www.uber-arena.de/events/detail/rush-berlin/2027-02-21-2000",
  },
  // LIDO
  {
    date: "2026-04-02",
    time: "19:00",
    title: "Il Civetto",
    venue: "lido",
    category: "konzert",
    note: "AUSVERKAUFT",
    url: "https://www.lido-berlin.de/events/2026-04-02-il-civetto",
  },
  {
    date: "2026-04-03",
    time: "19:00",
    title: "SIOVO",
    venue: "lido",
    category: "konzert",
    url: "https://www.lido-berlin.de/events/2026-04-03-siovo",
  },
  {
    date: "2026-04-03",
    time: "23:59",
    title: "The Early Days – Throwback Indie Party",
    venue: "lido",
    category: "party",
    url: "https://www.lido-berlin.de/events/2026-04-03-the-early-days---let-s-dance-to-joy-division",
  },
  {
    date: "2026-04-04",
    time: "19:00",
    title: "Nils Hoffmann",
    venue: "lido",
    category: "konzert",
    url: "https://www.lido-berlin.de/events/2026-04-04-nils-hoffmann",
  },
  {
    date: "2026-04-08",
    time: "19:00",
    title: "LAGUM",
    venue: "lido",
    category: "konzert",
    url: "https://www.lido-berlin.de/events/2026-04-08-lagum",
  },
  {
    date: "2026-04-09",
    time: "19:00",
    title: "Agatha Is Dead!",
    venue: "lido",
    category: "konzert",
    note: "AUSVERKAUFT",
    url: "https://www.lido-berlin.de/events/2026-04-09-agatha-is-dead",
  },
  {
    date: "2026-04-12",
    time: "19:00",
    title: "TURF & Kanaku Y El Tigre",
    venue: "lido",
    category: "konzert",
    url: "https://www.lido-berlin.de/events/2026-04-12-turf---kanaku-y-el-tigre-",
  },
  {
    date: "2026-04-14",
    time: "19:00",
    title: "Melody's Echo Chamber",
    venue: "lido",
    category: "konzert",
    url: "https://www.lido-berlin.de/events/2026-04-14-melody-s-echo-chamber",
  },
  {
    date: "2026-04-18",
    time: "19:00",
    title: "Chalk",
    venue: "lido",
    category: "konzert",
    url: "https://www.lido-berlin.de/events/2026-04-18-chalk",
  },
  {
    date: "2026-04-20",
    time: "19:00",
    title: "Tide Lines",
    venue: "lido",
    category: "konzert",
    url: "https://www.lido-berlin.de/events/2026-04-20-tide-lines",
  },
  {
    date: "2026-04-25",
    time: "17:00",
    title: "Dark Spring Festival 2026",
    venue: "lido",
    category: "festival",
    url: "https://www.lido-berlin.de/events/2026-04-25-dark-spring-festival-2026",
  },
  {
    date: "2026-04-30",
    time: "19:00",
    title: "Haiyti",
    venue: "lido",
    category: "konzert",
    url: "https://www.lido-berlin.de/events/2026-04-30-haiyti",
  },
  {
    date: "2026-05-03",
    time: "19:00",
    title: "Atmosphere",
    venue: "lido",
    category: "konzert",
    url: "https://www.lido-berlin.de/events/2026-05-03-atmosphere",
  },
  {
    date: "2026-05-05",
    time: "19:00",
    title: "Peter Bjorn & John",
    venue: "lido",
    category: "konzert",
    url: "https://www.lido-berlin.de/events/2026-05-05-peter-bjorn---john",
  },
  {
    date: "2026-05-21",
    time: "19:00",
    title: "Israel Nash",
    venue: "lido",
    category: "konzert",
    url: "https://www.lido-berlin.de/events/2026-05-21-israel-nash",
  },
  {
    date: "2026-05-23",
    time: "23:59",
    title: "Wilde Herzen – Indie Pop Party",
    venue: "lido",
    category: "party",
    url: "https://www.lido-berlin.de/events/2026-05-23-wilde-herzen",
  },
  {
    date: "2026-06-07",
    time: "19:00",
    title: "Seafret",
    venue: "lido",
    category: "konzert",
    url: "https://www.lido-berlin.de/events/2026-06-07-seafret",
  },
  {
    date: "2026-07-16",
    time: "19:00",
    title: "Pansy Division",
    venue: "lido",
    category: "konzert",
    url: "https://www.lido-berlin.de/events/2026-07-16-pansy-division",
  },
  {
    date: "2026-07-31",
    time: "19:00",
    title: "Sacred Reich",
    venue: "lido",
    category: "konzert",
    url: "https://www.lido-berlin.de/events/2026-07-31-sacred-reich",
  },
  {
    date: "2026-08-02",
    time: "19:00",
    title: "Mothers Finest",
    venue: "lido",
    category: "konzert",
    url: "https://www.lido-berlin.de/events/2026-08-02-mothers-finest",
  },
  {
    date: "2026-08-26",
    time: "19:00",
    title: "Shakey Graves",
    venue: "lido",
    category: "konzert",
    url: "https://www.lido-berlin.de/events/2026-08-26-shakey-graves",
  },
  {
    date: "2026-11-04",
    time: "19:00",
    title: "Death Valley Girls",
    venue: "lido",
    category: "konzert",
    url: "https://www.lido-berlin.de/events/2026-11-04-death-valley-girls",
  },
  // SO36
  {
    date: "2026-04-01",
    time: "20:00",
    title: "Kennen Sie Kino?",
    venue: "so36",
    category: "show",
    url: "https://www.so36.com/produkte/92734-tickets-kennen-sie-kino-so36-berlin-am-01-04-2026",
  },
  {
    date: "2026-04-02",
    time: "20:00",
    title: "Retrogott & Hulk Hodn",
    venue: "so36",
    category: "konzert",
    url: "https://www.so36.com/produkte/92217-tickets-retrogott-hulk-hodn-so36-berlin-am-02-04-2026",
  },
  {
    date: "2026-04-03",
    time: "20:00",
    title: "Easter Beardance",
    venue: "so36",
    category: "party",
    url: "https://www.so36.com/produkte/93813-tickets-easter-beardance-so36-berlin-am-03-04-2026",
  },
  {
    date: "2026-04-04",
    time: "20:00",
    title: "Hgich.T Live + Acid Aftershow",
    venue: "so36",
    category: "konzert",
    url: "https://www.so36.com/produkte/84071-tickets-hgich-t-live-acid-aftershow-so36-berlin-am-04-04-2026",
  },
  {
    date: "2026-04-06",
    time: "20:00",
    title: "Roller Disco",
    venue: "so36",
    category: "party",
    url: "https://www.so36.com/produkte/93938-tickets-roller-disco-so36-berlin-am-06-04-2026",
  },
  {
    date: "2026-04-07",
    time: "20:00",
    title: "Thy Catafalque",
    venue: "so36",
    category: "konzert",
    url: "https://www.so36.com/produkte/92218-tickets-thy-catafalque-hu-so36-berlin-am-07-04-2026",
  },
  {
    date: "2026-04-08",
    time: "20:00",
    title: "Mamoré",
    venue: "so36",
    category: "konzert",
    url: "https://www.so36.com/produkte/91752-tickets-mamore-so36-berlin-am-08-04-2026",
  },
  {
    date: "2026-04-09",
    time: "20:00",
    title: "From Ashes to New",
    venue: "so36",
    category: "konzert",
    url: "https://www.so36.com/produkte/93796-tickets-from-ashes-to-new-so36-berlin-am-09-04-2026",
  },
  {
    date: "2026-04-10",
    time: "20:00",
    title: "Kreuzberg Calling",
    venue: "so36",
    category: "konzert",
    url: "https://www.so36.com/produkte/93798-tickets-kreuzberg-calling-so36-berlin-am-10-04-2026",
  },
  {
    date: "2026-04-11",
    time: "23:00",
    title: "Madonnamania",
    venue: "so36",
    category: "party",
    url: "https://www.so36.com/produkte/93500-tickets-madonnamania-so36-berlin-am-11-04-2026",
  },
  {
    date: "2026-04-12",
    time: "20:00",
    title: "Mobb Deep Havoc",
    venue: "so36",
    category: "konzert",
    url: "https://www.so36.com/produkte/86287-tickets-mobb-deep-havoc-so36-berlin-am-12-04-2026",
  },
  {
    date: "2026-04-14",
    time: "20:00",
    title: "Kiezbingo",
    venue: "so36",
    category: "show",
    url: "https://www.so36.com/produkte/93821-tickets-kiezbingo-so36-berlin-am-14-04-2026",
  },
  {
    date: "2026-04-16",
    time: "20:00",
    title: "Martin Dupont",
    venue: "so36",
    category: "konzert",
    url: "https://www.so36.com/produkte/93820-tickets-martin-dupont-so36-berlin-am-16-04-2026",
  },
  {
    date: "2026-04-17",
    time: "22:00",
    title: "La Casa del Perreo",
    venue: "so36",
    category: "party",
    url: "https://www.so36.com/produkte/93673-tickets-la-casa-del-perreo-so36-berlin-am-17-04-2026",
  },
  {
    date: "2026-04-18",
    time: "22:00",
    title: "Dancing With Tears In Your Eyes",
    venue: "so36",
    category: "party",
    url: "https://www.so36.com/produkte/89375-tickets-dancing-with-tears-in-your-eyes-so36-berlin-am-18-04-2026",
  },
  {
    date: "2026-04-21",
    time: "20:00",
    title: "Anda Morts",
    venue: "so36",
    category: "konzert",
    url: "https://www.so36.com/produkte/86207-tickets-anda-morts-so36-berlin-am-21-04-2026",
  },
  {
    date: "2026-04-22",
    time: "20:00",
    title: "Anda Morts",
    venue: "so36",
    category: "konzert",
    url: "https://www.so36.com/produkte/86208-tickets-anda-morts-so36-berlin-am-22-04-2026",
  },
  {
    date: "2026-04-24",
    time: "20:00",
    title: "Full of Hell",
    venue: "so36",
    category: "konzert",
    url: "https://www.so36.com/produkte/84216-tickets-full-of-hell-so36-berlin-am-24-04-2026",
  },
  {
    date: "2026-04-25",
    time: "22:00",
    title: "Gayhane",
    venue: "so36",
    category: "party",
    url: "https://www.so36.com/produkte/89394-tickets-gayhane-so36-berlin-am-25-04-2026",
  },
  {
    date: "2026-04-27",
    time: "20:00",
    title: "Drevo",
    venue: "so36",
    category: "konzert",
    url: "https://www.so36.com/produkte/93679-tickets-drevo-so36-berlin-am-27-04-2026",
  },
  {
    date: "2026-04-29",
    time: "20:00",
    title: "Kultur Shock",
    venue: "so36",
    category: "konzert",
    url: "https://www.so36.com/produkte/92172-tickets-kultur-shock-so36-berlin-am-29-04-2026",
  },
  {
    date: "2026-04-30",
    time: "22:00",
    title: "Electric Ballroom",
    venue: "so36",
    category: "party",
    url: "https://www.so36.com/produkte/93068-tickets-electric-ballroom-so36-berlin-am-30-04-2026",
  },
  {
    date: "2026-05-01",
    time: "20:00",
    title: "Cosmic Psychos",
    venue: "so36",
    category: "konzert",
    url: "https://www.so36.com/produkte/89123-tickets-cosmic-psychos-so36-berlin-am-01-05-2026",
  },
  {
    date: "2026-05-04",
    time: "20:00",
    title: "Romano",
    venue: "so36",
    category: "konzert",
    url: "https://www.so36.com/produkte/81936-tickets-romano-so36-berlin-am-04-05-2026",
  },
  {
    date: "2026-05-08",
    time: "20:00",
    title: "Grim104",
    venue: "so36",
    category: "konzert",
    url: "https://www.so36.com/produkte/93830-tickets-grim104-so36-berlin-am-08-05-2026",
  },
  {
    date: "2026-05-09",
    time: "20:00",
    title: "Grim104 (2. Show)",
    venue: "so36",
    category: "konzert",
    url: "https://www.so36.com/produkte/89378-tickets-grim104-so36-berlin-am-09-05-2026",
  },
  {
    date: "2026-05-14",
    time: "20:00",
    title: "The Ruts DC / The Not Amused",
    venue: "so36",
    category: "konzert",
    url: "https://www.so36.com/produkte/94012-tickets-the-ruts-dc-the-not-amused-so36-berlin-am-14-05-2026",
  },
  {
    date: "2026-05-18",
    time: "20:00",
    title: "Deerhoof",
    venue: "so36",
    category: "konzert",
    url: "https://www.so36.com/produkte/91513-tickets-deerhoof-so36-berlin-am-18-05-2026",
  },
  {
    date: "2026-05-21",
    time: "20:00",
    title: "Sheer Terror",
    venue: "so36",
    category: "konzert",
    url: "https://www.so36.com/produkte/92516-tickets-sheer-terror-so36-berlin-am-21-05-2026",
  },
  {
    date: "2026-05-27",
    time: "20:00",
    title: "Carlo Karacho",
    venue: "so36",
    category: "konzert",
    url: "https://www.so36.com/produkte/92328-tickets-carlo-karacho-so36-berlin-am-27-05-2026",
  },
  {
    date: "2026-05-30",
    time: "20:00",
    title: "Mad Caddies",
    venue: "so36",
    category: "konzert",
    url: "https://www.so36.com/produkte/91744-tickets-mad-caddies-so36-berlin-am-30-05-2026",
  },
  {
    date: "2026-05-30",
    time: "22:00",
    title: "Gayhane",
    venue: "so36",
    category: "party",
    url: "https://www.so36.com/produkte/89395-tickets-gayhane-so36-berlin-am-30-05-2026",
  },
  {
    date: "2026-06-08",
    time: "20:00",
    title: "Tom Morello",
    venue: "so36",
    category: "konzert",
    url: "https://www.so36.com/produkte/92160-tickets-tom-morello-so36-berlin-am-08-06-2026",
  },
  {
    date: "2026-06-20",
    time: "22:00",
    title: "Dancing With Tears In Your Eyes",
    venue: "so36",
    category: "party",
    url: "https://www.so36.com/produkte/89377-tickets-dancing-with-tears-in-your-eyes-so36-berlin-am-20-06-2026",
  },
  {
    date: "2026-06-26",
    time: "20:00",
    title: "Diät",
    venue: "so36",
    category: "konzert",
    url: "https://www.so36.com/produkte/93119-tickets-diaet-so36-berlin-am-26-06-2026",
  },
  {
    date: "2026-06-27",
    time: "22:00",
    title: "Gayhane",
    venue: "so36",
    category: "party",
    url: "https://www.so36.com/produkte/89396-tickets-gayhane-so36-berlin-am-27-06-2026",
  },
  {
    date: "2026-06-30",
    time: "20:00",
    title: "Converge",
    venue: "so36",
    category: "konzert",
    url: "https://www.so36.com/produkte/92181-tickets-converge-so36-berlin-am-30-06-2026",
  },
  {
    date: "2026-07-04",
    time: "20:00",
    title: "Koma Amed",
    venue: "so36",
    category: "konzert",
    url: "https://www.so36.com/produkte/93680-tickets-koma-amed-so36-berlin-am-04-07-2026",
  },
  {
    date: "2026-08-01",
    time: "20:00",
    title: "The Dickies",
    venue: "so36",
    category: "konzert",
    url: "https://www.so36.com/produkte/94013-tickets-the-dickies-so36-berlin-am-01-08-2026",
  },
  {
    date: "2026-08-02",
    time: "20:00",
    title: "Good Riddance",
    venue: "so36",
    category: "konzert",
    url: "https://www.so36.com/produkte/90270-tickets-good-riddance-so36-berlin-am-02-08-2026",
  },
  {
    date: "2026-08-12",
    time: "20:00",
    title: "Lagwagon",
    venue: "so36",
    category: "konzert",
    url: "https://www.so36.com/produkte/93100-tickets-lagwagon-so36-berlin-am-12-08-2026",
  },
  {
    date: "2026-09-12",
    time: "20:00",
    title: "La Coka Nostra",
    venue: "so36",
    category: "konzert",
    url: "https://www.so36.com/produkte/92180-tickets-la-coka-nostra-so36-berlin-am-12-09-2026",
  },
  {
    date: "2026-10-07",
    time: "20:00",
    title: "Baba Zula",
    venue: "so36",
    category: "konzert",
    url: "https://www.so36.com/produkte/85918-tickets-baba-zula-so36-berlin-am-07-10-2026",
  },
  {
    date: "2026-10-15",
    time: "20:00",
    title: "Tito & Tarantula",
    venue: "so36",
    category: "konzert",
    url: "https://www.so36.com/produkte/90813-tickets-tito-tarantula-so36-berlin-am-15-10-2026",
  },
  {
    date: "2026-11-02",
    time: "20:00",
    title: "Sports",
    venue: "so36",
    category: "konzert",
    url: "https://www.so36.com/produkte/88560-tickets-sports-so36-berlin-am-02-11-2026",
  },
  {
    date: "2026-11-26",
    time: "20:00",
    title: "UK Subs",
    venue: "so36",
    category: "konzert",
    url: "https://www.so36.com/produkte/91521-tickets-uk-subs-so36-berlin-am-26-11-2026",
  },
  {
    date: "2026-12-01",
    time: "20:00",
    title: "Shantel & Bucovina Club Soundsystem",
    venue: "so36",
    category: "konzert",
    url: "https://www.so36.com/produkte/91779-tickets-shantel-bucovina-club-soundsystem-so36-berlin-am-01-12-2026",
  },
  {
    date: "2026-12-11",
    time: "20:00",
    title: "Kai & Funky von Ton Steine Scherben",
    venue: "so36",
    category: "konzert",
    url: "https://www.so36.com/produkte/91753-tickets-kai-funky-von-ton-steine-scherben-so36-berlin-am-11-12-2026",
  },
  {
    date: "2026-12-18",
    time: "20:00",
    title: "Zombiez",
    venue: "so36",
    category: "konzert",
    url: "https://www.so36.com/produkte/91959-tickets-zombiez-so36-berlin-am-18-12-2026",
  },
  {
    date: "2027-01-22",
    time: "20:00",
    title: "Götz Widmann",
    venue: "so36",
    category: "konzert",
    url: "https://www.so36.com/produkte/92402-tickets-goetz-widmann-so36-berlin-am-22-01-2027",
  },
  {
    date: "2027-02-25",
    time: "20:00",
    title: "Agatha Is Dead!",
    venue: "so36",
    category: "konzert",
    url: "https://www.so36.com/produkte/92282-tickets-agatha-is-dead-so36-berlin-am-25-02-2027",
  },
  // BI NUU
  {
    date: "2026-04-02",
    time: "20:00",
    title: "REGARD – Thorn",
    venue: "binuu",
    category: "konzert",
    url: "https://binuu.de/de/events/f536sty2kzf1prr",
  },
  {
    date: "2026-04-07",
    time: "20:00",
    title: "Fine – Melodi Ghazal",
    venue: "binuu",
    category: "konzert",
    url: "https://binuu.de/de/events/n8n2yzlbn3i7tze",
  },
  {
    date: "2026-04-08",
    time: "20:00",
    title: "Aachen Demon – Handychillen World Tour",
    venue: "binuu",
    category: "konzert",
    url: "https://binuu.de/de/events/pf0mu427mywj5dp",
  },
  {
    date: "2026-04-11",
    time: "20:00",
    title: "Chamos Live",
    venue: "binuu",
    category: "konzert",
    url: "https://binuu.de/de/events/1s3dj8k5zgwm0nd",
  },
  {
    date: "2026-04-12",
    time: "20:00",
    title: "Casey – EU April 2026 Tour",
    venue: "binuu",
    category: "konzert",
    url: "https://binuu.de/de/events/xnze1eagaqow1nk",
  },
  {
    date: "2026-04-15",
    time: "20:00",
    title: "Marlon Magnée / Unknown Callers",
    venue: "binuu",
    category: "konzert",
    url: "https://binuu.de/de/events/2jd8q8nn25x8nt3",
  },
  {
    date: "2026-04-16",
    time: "20:00",
    title: "Baran Kok – #FREEBARANKOK Tour",
    venue: "binuu",
    category: "konzert",
    note: "AUSVERKAUFT",
    url: "https://binuu.de/de/events/wz9b8ud909nxwa1",
  },
  {
    date: "2026-04-17",
    time: "20:00",
    title: "Baran Kok – #FREEBARANKOK Tour",
    venue: "binuu",
    category: "konzert",
    note: "AUSVERKAUFT",
    url: "https://binuu.de/de/events/nhf1zfvq4njhm3j",
  },
  {
    date: "2026-04-19",
    time: "20:00",
    title: "Mark William Lewis / Ashley Plomer",
    venue: "binuu",
    category: "konzert",
    url: "https://binuu.de/de/events/l3222iuku0dtskb",
  },
  {
    date: "2026-04-22",
    time: "20:00",
    title: "Michael Pipoquinha Quartet",
    venue: "binuu",
    category: "konzert",
    url: "https://binuu.de/de/events/9yy3emqpxz5cuqe",
  },
  {
    date: "2026-04-23",
    time: "20:00",
    title: "Los Bitchos + Las Petunias",
    venue: "binuu",
    category: "konzert",
    url: "https://binuu.de/de/events/5hv4q21ty6xre1a",
  },
  {
    date: "2026-04-25",
    time: "20:00",
    title: "The Roop – EUROOPE TOUR 2026",
    venue: "binuu",
    category: "konzert",
    url: "https://binuu.de/de/events/ppw0wedsa9r3njb",
  },
  {
    date: "2026-05-01",
    time: "20:00",
    title: "Miljö – Veedeldelphia Tour 2026",
    venue: "binuu",
    category: "konzert",
    url: "https://binuu.de/de/events/dpbwisxqgthou94",
  },
  {
    date: "2026-05-09",
    time: "20:00",
    title: "Hoochie Koo – Rock'n'Roll Night",
    venue: "binuu",
    category: "party",
    url: "https://binuu.de/de/events/mwdel49i04tpsht",
  },
  {
    date: "2026-05-13",
    time: "20:00",
    title: "Golden Hours & Lone Assembly",
    venue: "binuu",
    category: "konzert",
    url: "https://binuu.de/de/events/q04cpymi6ov7xrz",
  },
  {
    date: "2026-05-21",
    time: "20:00",
    title: "Man / Woman / Chainsaw",
    venue: "binuu",
    category: "konzert",
    url: "https://binuu.de/de/events/x92zctw7aln15nv",
  },
  {
    date: "2026-05-22",
    time: "20:00",
    title: "Omri Smadar Live",
    venue: "binuu",
    category: "konzert",
    url: "https://binuu.de/de/events/9bqusax98kjss7k",
  },
  {
    date: "2026-06-06",
    time: "20:00",
    title: "Kitty Craft – UK/EU Tour 2026",
    venue: "binuu",
    category: "konzert",
    url: "https://binuu.de/de/events/v9fu679yqbwqwag",
  },
  {
    date: "2026-06-17",
    time: "20:00",
    title: "Amanda Shires",
    venue: "binuu",
    category: "konzert",
    url: "https://binuu.de/de/events/4ayquoctfv2tuxo",
  },
  {
    date: "2026-06-28",
    time: "20:00",
    title: "Eyehategod / The Dwarves",
    venue: "binuu",
    category: "konzert",
    url: "https://binuu.de/de/events/09c47adr4yuf1be",
  },
  {
    date: "2026-07-03",
    time: "20:00",
    title: "No Fun At All",
    venue: "binuu",
    category: "konzert",
    url: "https://binuu.de/de/events/kn1nu20o4znkrnx",
  },
  {
    date: "2026-07-19",
    time: "20:00",
    title: "Arch Enemy",
    venue: "binuu",
    category: "konzert",
    note: "AUSVERKAUFT",
    url: "https://binuu.de/de/events/inzpqdgvi1eab2q",
  },
  {
    date: "2026-08-07",
    time: "20:00",
    title: "This Will Destroy You",
    venue: "binuu",
    category: "konzert",
    url: "https://binuu.de/de/events/aufm93tii76xvp5",
  },
  {
    date: "2026-09-04",
    time: "20:00",
    title: "Haze – Jubiläumstour 2026",
    venue: "binuu",
    category: "konzert",
    url: "https://binuu.de/de/events/0me4l6cx77l7092",
  },
  {
    date: "2026-09-19",
    time: "20:00",
    title: "Ultra Night – Depeche Mode Special",
    venue: "binuu",
    category: "party",
    url: "https://binuu.de/de/events/54er4r05ou76bkn",
  },
  {
    date: "2026-10-11",
    time: "20:00",
    title: "YFG PAVE – Niemand Tour 2026",
    venue: "binuu",
    category: "konzert",
    url: "https://binuu.de/de/events/nefzvos304zrra6",
  },
  {
    date: "2026-11-14",
    time: "20:00",
    title: "$ONO$ CLIQ – Planet Kumpel Tour",
    venue: "binuu",
    category: "konzert",
    url: "https://binuu.de/de/events/d86hqfetv0t8py5",
  },
  {
    date: "2026-12-05",
    time: "20:00",
    title: "Smile and Burn + PLAIINS + THE PILL",
    venue: "binuu",
    category: "konzert",
    url: "https://binuu.de/de/events/reebt8b6l8fv7bv",
  },
  {
    date: "2026-12-19",
    time: "20:00",
    title: "Herzblut – Jahresabschluss",
    venue: "binuu",
    category: "konzert",
    url: "https://binuu.de/de/events/cjoquni18onytbu",
  },
  {
    date: "2026-12-29",
    time: "20:00",
    title: "Die Liga der Gewöhnlichen Gentlemen",
    venue: "binuu",
    category: "konzert",
    url: "https://binuu.de/de/events/aad84i5o5ls7noi",
  },
  // FESTSAAL KREUZBERG
  {
    date: "2026-04-02",
    time: "20:00",
    title: "$ONO$ CLIQ",
    venue: "festsaal",
    category: "konzert",
    url: "https://festsaal-kreuzberg.de/de",
  },
  {
    date: "2026-04-05",
    time: "20:30",
    title: "Ati242",
    venue: "festsaal",
    category: "konzert",
    url: "https://festsaal-kreuzberg.de/de",
  },
  {
    date: "2026-04-07",
    time: "20:00",
    title: "Dry Cleaning",
    venue: "festsaal",
    category: "konzert",
    url: "https://festsaal-kreuzberg.de/de",
  },
  {
    date: "2026-04-15",
    time: "20:00",
    title: "Papooz",
    venue: "festsaal",
    category: "konzert",
    note: "ABGESAGT",
    url: "https://festsaal-kreuzberg.de/de",
  },
  {
    date: "2026-04-18",
    time: "20:00",
    title: "Mutabor – 35 Jahre Jubiläumstour",
    venue: "festsaal",
    category: "konzert",
    url: "https://festsaal-kreuzberg.de/de",
  },
  {
    date: "2026-04-19",
    time: "20:00",
    title: "GWF Mystery Mayhem 2026 (Wrestling)",
    venue: "festsaal",
    category: "sport",
    url: "https://festsaal-kreuzberg.de/de",
  },
  {
    date: "2026-04-25",
    time: "19:00",
    title: "Colour Haze & My Sleeping Karma",
    venue: "festsaal",
    category: "konzert",
    url: "https://festsaal-kreuzberg.de/de",
  },
  {
    date: "2026-04-27",
    time: "20:00",
    title: "SKYND",
    venue: "festsaal",
    category: "konzert",
    url: "https://festsaal-kreuzberg.de/de",
  },
  {
    date: "2026-04-30",
    time: "20:00",
    title: "SALÒ – Hardcore Ist Tot Tour",
    venue: "festsaal",
    category: "konzert",
    url: "https://festsaal-kreuzberg.de/de",
  },
  {
    date: "2026-05-02",
    time: "20:00",
    title: "The Toten Crackhuren Im Kofferraum",
    venue: "festsaal",
    category: "konzert",
    url: "https://festsaal-kreuzberg.de/de",
  },
  {
    date: "2026-05-08",
    time: "20:00",
    title: "Rokko Weissensee",
    venue: "festsaal",
    category: "konzert",
    url: "https://festsaal-kreuzberg.de/de",
  },
  {
    date: "2026-05-10",
    time: "18:00",
    title: "GWF World Cup 2026 (Wrestling)",
    venue: "festsaal",
    category: "sport",
    url: "https://festsaal-kreuzberg.de/de",
  },
  {
    date: "2026-05-12",
    time: "20:00",
    title: "Xzibit",
    venue: "festsaal",
    category: "konzert",
    url: "https://festsaal-kreuzberg.de/de",
  },
  {
    date: "2026-05-14",
    time: "20:00",
    title: "Tropikel Ltd. – Betriebstemperatour",
    venue: "festsaal",
    category: "konzert",
    url: "https://festsaal-kreuzberg.de/de",
  },
  {
    date: "2026-05-15",
    time: "20:00",
    title: "Kafvka",
    venue: "festsaal",
    category: "konzert",
    url: "https://festsaal-kreuzberg.de/de",
  },
  {
    date: "2026-05-25",
    time: "20:00",
    title: "16 Horsepower",
    venue: "festsaal",
    category: "konzert",
    url: "https://festsaal-kreuzberg.de/de",
  },
  {
    date: "2026-06-05",
    time: "17:00",
    title: "Erobiques Große Gartenparty",
    venue: "festsaal",
    category: "party",
    url: "https://festsaal-kreuzberg.de/de/programm/EROBIQUES-GROSSE-GARTENPARTY",
  },
  {
    date: "2026-06-07",
    time: "18:00",
    title: "GWF Rising Heat 2026 (Wrestling)",
    venue: "festsaal",
    category: "sport",
    url: "https://festsaal-kreuzberg.de/de",
  },
  {
    date: "2026-06-29",
    time: "20:00",
    title: "CocoRosie",
    venue: "festsaal",
    category: "konzert",
    url: "https://festsaal-kreuzberg.de/de",
  },
  {
    date: "2026-09-13",
    time: "19:00",
    title: "The Gardener & The Tree",
    venue: "festsaal",
    category: "konzert",
    url: "https://festsaal-kreuzberg.de/de",
  },
  {
    date: "2026-09-14",
    time: "20:00",
    title: "Ty Segall",
    venue: "festsaal",
    category: "konzert",
    url: "https://festsaal-kreuzberg.de/de",
  },
  {
    date: "2026-09-25",
    time: "20:00",
    title: "Lotte",
    venue: "festsaal",
    category: "konzert",
    url: "https://festsaal-kreuzberg.de/de",
  },
  {
    date: "2026-10-16",
    time: "20:00",
    title: "BLUTHUND",
    venue: "festsaal",
    category: "konzert",
    url: "https://festsaal-kreuzberg.de/de",
  },
  {
    date: "2026-10-17",
    time: "20:00",
    title: "Future Palace",
    venue: "festsaal",
    category: "konzert",
    url: "https://festsaal-kreuzberg.de/de",
  },
  {
    date: "2026-10-21",
    time: "20:00",
    title: "Mal Élevé",
    venue: "festsaal",
    category: "konzert",
    url: "https://festsaal-kreuzberg.de/de",
  },
  {
    date: "2026-10-23",
    time: "20:00",
    title: "Tiavo – Hotel Tiavo Tour",
    venue: "festsaal",
    category: "konzert",
    url: "https://festsaal-kreuzberg.de/de",
  },
  {
    date: "2026-11-02",
    time: "20:00",
    title: "Eli Preiss",
    venue: "festsaal",
    category: "konzert",
    url: "https://festsaal-kreuzberg.de/de",
  },
  {
    date: "2026-11-03",
    time: "20:00",
    title: "Gloryhammer",
    venue: "festsaal",
    category: "konzert",
    url: "https://festsaal-kreuzberg.de/de",
  },
  {
    date: "2026-11-07",
    time: "20:00",
    title: "Mariybu",
    venue: "festsaal",
    category: "konzert",
    url: "https://festsaal-kreuzberg.de/de",
  },
  {
    date: "2026-11-13",
    time: "20:00",
    title: "KYTES – Indie Rave Tour",
    venue: "festsaal",
    category: "konzert",
    url: "https://festsaal-kreuzberg.de/de",
  },
  {
    date: "2026-11-15",
    time: "20:00",
    title: "Stoppok – Rund-Reise Tour",
    venue: "festsaal",
    category: "konzert",
    url: "https://festsaal-kreuzberg.de/de",
  },
  {
    date: "2026-11-21",
    time: "20:00",
    title: "Burnout Ostwest",
    venue: "festsaal",
    category: "konzert",
    url: "https://festsaal-kreuzberg.de/de",
  },
  {
    date: "2026-11-22",
    time: "20:00",
    title: "Fatoumata Diawara",
    venue: "festsaal",
    category: "konzert",
    url: "https://festsaal-kreuzberg.de/de",
  },
  {
    date: "2026-11-23",
    time: "20:00",
    title: "Any Given Day",
    venue: "festsaal",
    category: "konzert",
    url: "https://festsaal-kreuzberg.de/de",
  },
  {
    date: "2026-11-28",
    time: "20:00",
    title: "Muff Potter – Klepto Tour",
    venue: "festsaal",
    category: "konzert",
    url: "https://festsaal-kreuzberg.de/de",
  },
  {
    date: "2026-12-09",
    time: "20:00",
    title: "Herrenmagazin",
    venue: "festsaal",
    category: "konzert",
    url: "https://festsaal-kreuzberg.de/de",
  },
  {
    date: "2026-12-16",
    time: "19:30",
    title: "Mika Noé – Live 2026",
    venue: "festsaal",
    category: "konzert",
    url: "https://festsaal-kreuzberg.de/de",
  },
  {
    date: "2026-12-22",
    time: "20:00",
    title: "MoLa",
    venue: "festsaal",
    category: "konzert",
    url: "https://festsaal-kreuzberg.de/de",
  },
  {
    date: "2027-01-23",
    time: "20:00",
    title: "Buster Shuffle",
    venue: "festsaal",
    category: "konzert",
    url: "https://festsaal-kreuzberg.de/de",
  },
  {
    date: "2027-03-05",
    time: "20:00",
    title: "Karate Andi",
    venue: "festsaal",
    category: "konzert",
    url: "https://festsaal-kreuzberg.de/de",
  },
];

const MONTHS_DE = [
  "Januar",
  "Februar",
  "März",
  "April",
  "Mai",
  "Juni",
  "Juli",
  "August",
  "September",
  "Oktober",
  "November",
  "Dezember",
];
const DAYS_DE = ["So", "Mo", "Di", "Mi", "Do", "Fr", "Sa"];
const toDateStr = (d) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(
    d.getDate()
  ).padStart(2, "0")}`;

// ─── REFRESH MODAL ───────────────────────────────────────────────────────────
function RefreshModal({ onClose, onAddEvents }) {
  const [status, setStatus] = useState("loading");
  const [log, setLog] = useState([]);
  const [newEvents, setNewEvents] = useState([]);

  useEffect(() => {
    let cancelled = false;
    const today = toDateStr(new Date());
    const venues = [
      {
        key: "uber",
        name: "Uber Arena",
        url: "https://www.uber-arena.de/events-tickets",
      },
      { key: "lido", name: "Lido Berlin", url: "https://www.lido-berlin.de" },
      {
        key: "so36",
        name: "SO36",
        url: "https://www.so36.com/veranstalter/so36",
      },
      { key: "binuu", name: "Bi Nuu", url: "https://binuu.de/de/events" },
      {
        key: "festsaal",
        name: "Festsaal Kreuzberg",
        url: "https://festsaal-kreuzberg.de/de",
      },
    ];

    (async () => {
      const collected = [];
      for (const v of venues) {
        if (cancelled) return;
        setLog((l) => [...l, { t: "loading", m: `⟳ Scanne ${v.name}...` }]);
        try {
          const res = await fetch("https://api.anthropic.com/v1/messages", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              model: "claude-sonnet-4-20250514",
              max_tokens: 1000,
              system: `Du bist ein Event-Extraktor für Berlin-Venues. Suche aktuelle Events auf der Website. Antworte NUR mit einem JSON-Array ohne Markdown. Format: [{"date":"YYYY-MM-DD","time":"HH:MM","title":"Künstler/Event","category":"konzert|party|comedy|show|sport|festival","note":"AUSVERKAUFT oder ABGESAGT oder leer","price":"ab X € oder leer"}]. Nur Events ab ${today}. Maximal 40 Events.`,
              messages: [
                {
                  role: "user",
                  content: `Finde alle kommenden Events für ${v.name} (${v.url}). Venue-Key: "${v.key}". Nur JSON-Array.`,
                },
              ],
              tools: [{ type: "web_search_20250305", name: "web_search" }],
            }),
          });
          const data = await res.json();
          if (data.error) throw new Error(data.error.message);
          const txt = (data.content || [])
            .filter((b) => b.type === "text")
            .map((b) => b.text)
            .join("");
          const s = txt.indexOf("["),
            e = txt.lastIndexOf("]");
          if (s < 0 || e < 0) throw new Error("Kein JSON");
          const arr = JSON.parse(txt.slice(s, e + 1));
          const mapped = arr
            .filter((x) => x.date && x.title)
            .map((x) => ({ ...x, venue: v.key, url: v.url }));
          collected.push(...mapped);
          if (!cancelled)
            setLog((l) => [
              ...l,
              { t: "ok", m: `✓ ${v.name}: ${mapped.length} Events` },
            ]);
        } catch (err) {
          if (!cancelled)
            setLog((l) => [
              ...l,
              { t: "err", m: `✗ ${v.name}: ${err.message}` },
            ]);
        }
      }
      if (!cancelled) {
        setNewEvents(collected);
        setStatus("done");
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const colors = { loading: "#666", ok: "#4ADEAA", err: "#FF6B6B" };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(4,4,12,0.92)",
        zIndex: 1000,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backdropFilter: "blur(6px)",
      }}
    >
      <div
        style={{
          background: "#0C0C1A",
          border: "1px solid #222235",
          borderRadius: 2,
          width: "min(500px,92vw)",
          maxHeight: "78vh",
          display: "flex",
          flexDirection: "column",
          boxShadow: "0 0 60px #00000088",
        }}
      >
        {/* Header */}
        <div
          style={{
            padding: "18px 22px",
            borderBottom: "1px solid #181828",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div>
            <div
              style={{
                fontFamily: "'Bebas Neue',sans-serif",
                fontSize: 18,
                letterSpacing: ".08em",
                color:
                  status === "loading"
                    ? "#4ADEAA"
                    : status === "done"
                    ? "#E8C547"
                    : "#FF6B6B",
              }}
            >
              {status === "loading"
                ? "⟳ KI SUCHT EVENTS..."
                : status === "done"
                ? "✓ SUCHE ABGESCHLOSSEN"
                : "FEHLER"}
            </div>
            <div
              style={{
                fontSize: 9,
                color: "#333",
                letterSpacing: ".18em",
                marginTop: 2,
              }}
            >
              WEB-RECHERCHE ÜBER 5 VENUES
            </div>
          </div>
          {status !== "loading" && (
            <button
              onClick={onClose}
              style={{
                background: "none",
                border: "1px solid #1E1E2A",
                color: "#555",
                cursor: "pointer",
                padding: "5px 10px",
                fontFamily: "inherit",
                fontSize: 10,
                borderRadius: 1,
                letterSpacing: ".1em",
              }}
            >
              ✕
            </button>
          )}
        </div>
        {/* Log */}
        <div
          style={{
            flex: 1,
            overflowY: "auto",
            padding: "14px 22px",
            display: "flex",
            flexDirection: "column",
            gap: 4,
          }}
        >
          {log.map((l, i) => (
            <div
              key={i}
              style={{
                fontSize: 11,
                fontFamily: "monospace",
                color: colors[l.t],
                padding: "3px 0",
                borderBottom: "1px solid #0A0A14",
              }}
            >
              {l.m}
            </div>
          ))}
          {status === "loading" && (
            <div
              style={{ display: "flex", gap: 5, marginTop: 8, paddingLeft: 2 }}
            >
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  style={{
                    width: 5,
                    height: 5,
                    borderRadius: "50%",
                    background: "#4ADEAA",
                    opacity: 0.8,
                    animation: `blink 1.1s ${i * 0.18}s infinite ease-in-out`,
                  }}
                />
              ))}
            </div>
          )}
        </div>
        {/* Footer */}
        {status === "done" && (
          <div style={{ padding: "14px 22px", borderTop: "1px solid #181828" }}>
            <div
              style={{
                fontSize: 10,
                color: "#444",
                letterSpacing: ".12em",
                marginBottom: 10,
              }}
            >
              {newEvents.length} NEUE EVENTS GEFUNDEN · BESTEHENDE DATEN WERDEN
              ERGÄNZT
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <button
                onClick={() => {
                  onAddEvents(newEvents);
                  onClose();
                }}
                style={{
                  flex: 1,
                  padding: "10px",
                  background: "#4ADEAA22",
                  color: "#4ADEAA",
                  border: "1px solid #4ADEAA44",
                  cursor: "pointer",
                  fontFamily: "inherit",
                  fontSize: 11,
                  letterSpacing: ".12em",
                  borderRadius: 1,
                  transition: "all .15s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "#4ADEAA33";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "#4ADEAA22";
                }}
              >
                ✓ ÜBERNEHMEN
              </button>
              <button
                onClick={onClose}
                style={{
                  padding: "10px 16px",
                  background: "none",
                  color: "#555",
                  border: "1px solid #1E1E2A",
                  cursor: "pointer",
                  fontFamily: "inherit",
                  fontSize: 11,
                  borderRadius: 1,
                }}
              >
                ABBRECHEN
              </button>
            </div>
          </div>
        )}
      </div>
      <style>{`@keyframes blink{0%,100%{opacity:.15;transform:scale(.75)}50%{opacity:1;transform:scale(1)}}`}</style>
    </div>
  );
}

// ─── MAIN APP ────────────────────────────────────────────────────────────────
export default function App() {
  const today = new Date();
  const todayStr = toDateStr(today);
  const [events, setEvents] = useState(STATIC_EVENTS);
  const [selectedDate, setSelectedDate] = useState(todayStr);
  const [calMonth, setCalMonth] = useState(
    new Date(today.getFullYear(), today.getMonth(), 1)
  );
  const [venueFilter, setVenueFilter] = useState("all");
  const [view, setView] = useState("today");
  const [showRefresh, setShowRefresh] = useState(false);
  const [lastRefresh, setLastRefresh] = useState(null);
  const [addedCount, setAddedCount] = useState(0);

  const eventDays = useMemo(() => {
    const s = new Set();
    events.forEach((e) => s.add(e.date));
    return s;
  }, [events]);

  const upcomingDays = useMemo(
    () =>
      [...new Set(events.filter((e) => e.date >= todayStr).map((e) => e.date))]
        .sort()
        .slice(0, 20),
    [events]
  );

  const filteredForDay = useCallback(
    (ds) =>
      events
        .filter((e) => e.date === ds)
        .filter((e) => venueFilter === "all" || e.venue === venueFilter)
        .sort((a, b) => a.time.localeCompare(b.time)),
    [events, venueFilter]
  );

  const displayedEvents = useMemo(
    () => filteredForDay(view === "today" ? todayStr : selectedDate),
    [filteredForDay, view, selectedDate]
  );

  const calDays = useMemo(() => {
    const first = new Date(calMonth.getFullYear(), calMonth.getMonth(), 1);
    const last = new Date(calMonth.getFullYear(), calMonth.getMonth() + 1, 0);
    const days = [];
    const cur = new Date(first);
    cur.setDate(cur.getDate() - ((cur.getDay() + 6) % 7));
    while (cur <= last || days.length % 7 !== 0) {
      days.push(new Date(cur));
      cur.setDate(cur.getDate() + 1);
      if (days.length > 42) break;
    }
    return days;
  }, [calMonth]);

  const handleAddEvents = (newEvs) => {
    let added = 0;
    setEvents((prev) => {
      const merged = [...prev];
      newEvs.forEach((ne) => {
        if (!ne.date || !ne.title) return;
        const dup = merged.some(
          (e) =>
            e.date === ne.date &&
            e.title.toLowerCase() === ne.title.toLowerCase() &&
            e.venue === ne.venue
        );
        if (!dup) {
          merged.push(ne);
          added++;
        }
      });
      return merged;
    });
    setLastRefresh(new Date());
    setAddedCount(added);
  };

  const displayDate =
    view === "today" ? today : new Date(selectedDate + "T12:00:00");
  const displayDateStr = view === "today" ? todayStr : selectedDate;

  const venueCounts = useMemo(() => {
    const c = {};
    Object.keys(VENUE_CONFIG).forEach((k) => {
      c[k] = events.filter((e) => e.venue === k).length;
    });
    return c;
  }, [events]);

  const todayEvs = events.filter((e) => e.date === todayStr);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#070710",
        color: "#EDE8DF",
        fontFamily: "'DM Mono','Courier New',monospace",
        overflowX: "hidden",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@300;400;500&family=Bebas+Neue&display=swap');
        *{box-sizing:border-box;margin:0;padding:0}
        ::-webkit-scrollbar{width:3px}::-webkit-scrollbar-thumb{background:#1A1A2A}
        .ec{display:block;text-decoration:none;border:1px solid #111120;padding:13px 17px;background:#0A0A17;cursor:pointer;transition:all .15s;position:relative;overflow:hidden;border-radius:1px}
        .ec::before{content:'';position:absolute;left:0;top:0;bottom:0;width:3px;background:var(--ac);opacity:.65}
        .ec:hover{border-color:#252538;background:#0F0F1E;transform:translateX(3px)}
        .ec.gone{opacity:.38}
        .bd{display:inline-flex;align-items:center;gap:3px;padding:2px 6px;border-radius:1px;font-size:8px;letter-spacing:.12em;font-weight:500}
        .tb{padding:5px 13px;border:1px solid transparent;background:transparent;color:#444;cursor:pointer;font-family:inherit;font-size:10px;letter-spacing:.12em;transition:all .15s;border-radius:1px}
        .tb.on{border-color:#1E1E30;color:#EDE8DF;background:#0D0D1C}
        .tb:hover:not(.on){color:#777}
        .fc{padding:4px 9px;border:1px solid #141425;background:transparent;color:#444;cursor:pointer;font-family:inherit;font-size:9px;letter-spacing:.1em;transition:all .15s;border-radius:1px;text-align:left;display:block;width:100%}
        .fc.on{background:#111122;color:#EDE8DF;border-color:#232338}
        .fc:hover:not(.on){border-color:#232338;color:#888}
        .cd{width:32px;height:32px;display:flex;align-items:center;justify-content:center;cursor:pointer;border-radius:1px;font-size:11px;transition:all .1s;position:relative}
        .cd:hover{background:#111122}
        .cd.hev::after{content:'';position:absolute;bottom:3px;width:3px;height:3px;border-radius:50%;background:#E8C547}
        .cd.sel{background:#E8C547!important;color:#070710!important;font-weight:600}
        .cd.tod{color:#E8C547}
        .cd.dim{opacity:.15}
        .rb{display:flex;align-items:center;gap:7px;padding:7px 14px;background:#0C1A10;border:1px solid #1A3520;color:#4ADEAA;cursor:pointer;font-family:inherit;font-size:9px;letter-spacing:.14em;transition:all .2s;border-radius:1px}
        .rb:hover{background:#112018;border-color:#28503A;box-shadow:0 0 16px #4ADEAA18}
        .no{text-align:center;padding:52px 20px;color:#1C1C28}
      `}</style>

      {showRefresh && (
        <RefreshModal
          onClose={() => setShowRefresh(false)}
          onAddEvents={handleAddEvents}
        />
      )}

      {/* HEADER */}
      <div
        style={{
          borderBottom: "1px solid #111120",
          padding: "13px 22px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          position: "sticky",
          top: 0,
          background: "#070710",
          zIndex: 50,
        }}
      >
        <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
          <span
            style={{
              fontFamily: "'Bebas Neue',sans-serif",
              fontSize: 21,
              letterSpacing: ".08em",
              color: "#E8C547",
            }}
          >
            BERLIN
          </span>
          <span
            style={{
              fontFamily: "'Bebas Neue',sans-serif",
              fontSize: 21,
              letterSpacing: ".08em",
            }}
          >
            EVENTS
          </span>
          <span
            style={{
              fontSize: 8,
              color: "#252535",
              letterSpacing: ".2em",
              marginLeft: 3,
            }}
          >
            {events.length} EVENTS · 5 VENUES
          </span>
        </div>
        <div style={{ display: "flex", gap: 5, alignItems: "center" }}>
          <div style={{ display: "flex", gap: 2 }}>
            {[
              ["today", "HEUTE"],
              ["calendar", "KALENDER"],
              ["upcoming", "DEMNÄCHST"],
            ].map(([v, l]) => (
              <button
                key={v}
                className={`tb ${view === v ? "on" : ""}`}
                onClick={() => setView(v)}
              >
                {l}
              </button>
            ))}
          </div>
          <div
            style={{
              width: 1,
              height: 20,
              background: "#181828",
              margin: "0 4px",
            }}
          />
          <button className="rb" onClick={() => setShowRefresh(true)}>
            <span style={{ fontSize: 16, lineHeight: 1 }}>↻</span>
            AKTUALISIEREN
            {lastRefresh && (
              <span style={{ fontSize: 8, opacity: 0.5, marginLeft: 2 }}>
                {lastRefresh.toLocaleTimeString("de-DE", {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </span>
            )}
            {addedCount > 0 && (
              <span
                style={{
                  fontSize: 8,
                  background: "#4ADEAA22",
                  color: "#4ADEAA",
                  padding: "1px 5px",
                  borderRadius: 1,
                }}
              >
                +{addedCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* TICKER */}
      <div
        style={{
          display: "flex",
          borderBottom: "1px solid #0F0F1E",
          borderTop: "1px solid #0F0F1E",
          marginBottom: 26,
          overflowX: "auto",
          scrollbarWidth: "none",
        }}
      >
        {upcomingDays.slice(0, 12).map((d) => {
          const cnt = events.filter(
            (e) =>
              e.date === d && (venueFilter === "all" || e.venue === venueFilter)
          ).length;
          if (!cnt) return null;
          const dObj = new Date(d + "T12:00:00");
          const isT = d === todayStr;
          return (
            <div
              key={d}
              onClick={() => {
                setSelectedDate(d);
                setView("calendar");
              }}
              style={{
                whiteSpace: "nowrap",
                padding: "5px 16px",
                fontSize: 9,
                letterSpacing: ".14em",
                color: isT ? "#E8C547" : "#2A2A3A",
                borderRight: "1px solid #0F0F1E",
                cursor: "pointer",
                flexShrink: 0,
                transition: "color .15s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#666")}
              onMouseLeave={(e) =>
                (e.currentTarget.style.color = isT ? "#E8C547" : "#2A2A3A")
              }
            >
              {DAYS_DE[dObj.getDay()]} {dObj.getDate()}.{dObj.getMonth() + 1}
              {isT ? " · HEUTE" : ""} · {cnt}
            </div>
          );
        })}
      </div>

      <div
        style={{
          display: "flex",
          maxWidth: 1060,
          margin: "0 auto",
          padding: "0 22px 56px",
          gap: 0,
        }}
      >
        {/* SIDEBAR */}
        <div style={{ width: 220, flexShrink: 0, marginRight: 26 }}>
          {/* Venue filter */}
          <div style={{ marginBottom: 20 }}>
            <div
              style={{
                fontSize: 8,
                letterSpacing: ".24em",
                color: "#252530",
                marginBottom: 9,
              }}
            >
              LOCATION
            </div>
            <button
              className={`fc ${venueFilter === "all" ? "on" : ""}`}
              onClick={() => setVenueFilter("all")}
              style={{ marginBottom: 3 }}
            >
              {venueFilter === "all" ? "▸ " : "  "}ALLE ({events.length})
            </button>
            {Object.entries(VENUE_CONFIG).map(([k, v]) => (
              <button
                key={k}
                className={`fc ${venueFilter === k ? "on" : ""}`}
                onClick={() => setVenueFilter(k)}
                style={{ marginBottom: 3 }}
              >
                <span style={{ color: v.color, marginRight: 5 }}>▪</span>
                {v.short} ({venueCounts[k] || 0})
              </button>
            ))}
          </div>

          {/* Today box */}
          <div
            style={{
              border: "1px solid #0F0F1E",
              padding: "13px 15px",
              marginBottom: 20,
              background: "#090914",
            }}
          >
            <div
              style={{
                fontSize: 8,
                letterSpacing: ".22em",
                color: "#252530",
                marginBottom: 9,
              }}
            >
              HEUTE
            </div>
            {todayEvs.length > 0 ? (
              <>
                <div
                  style={{
                    fontFamily: "'Bebas Neue',sans-serif",
                    fontSize: 34,
                    color: "#E8C547",
                    lineHeight: 1,
                  }}
                >
                  {todayEvs.length}
                </div>
                <div
                  style={{ fontSize: 8, color: "#333", letterSpacing: ".14em" }}
                >
                  EVENTS HEUTE
                </div>
                <div
                  style={{ height: 1, background: "#0F0F1E", margin: "10px 0" }}
                />
                {Object.entries(VENUE_CONFIG).map(([k, v]) => {
                  const c = todayEvs.filter((e) => e.venue === k).length;
                  return c > 0 ? (
                    <div
                      key={k}
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        fontSize: 9,
                        color: "#444",
                        padding: "2px 0",
                        letterSpacing: ".08em",
                      }}
                    >
                      <span style={{ color: v.color }}>{v.short}</span>
                      <span>{c}</span>
                    </div>
                  ) : null;
                })}
              </>
            ) : (
              <div
                style={{ fontSize: 9, color: "#1A1A28", letterSpacing: ".1em" }}
              >
                KEIN PROGRAMM
              </div>
            )}
          </div>

          {/* Category legend */}
          <div>
            <div
              style={{
                fontSize: 8,
                letterSpacing: ".24em",
                color: "#252530",
                marginBottom: 8,
              }}
            >
              KATEGORIEN
            </div>
            {Object.entries(CATEGORY_CONFIG).map(([k, c]) => (
              <div
                key={k}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 7,
                  padding: "3px 0",
                  fontSize: 9,
                  color: "#333",
                  letterSpacing: ".1em",
                }}
              >
                <span style={{ color: c.color }}>{c.icon}</span>
                {c.label.toUpperCase()}
              </div>
            ))}
          </div>
        </div>

        {/* CONTENT */}
        <div style={{ flex: 1, minWidth: 0 }}>
          {view === "today" && (
            <>
              <div style={{ marginBottom: 20 }}>
                <div
                  style={{
                    fontSize: 8,
                    letterSpacing: ".22em",
                    color: "#252530",
                    marginBottom: 4,
                  }}
                >
                  HEUTE
                </div>
                <div
                  style={{
                    fontFamily: "'Bebas Neue',sans-serif",
                    fontSize: 30,
                    letterSpacing: ".04em",
                    lineHeight: 1,
                  }}
                >
                  {`${DAYS_DE[today.getDay()]}, ${today.getDate()}. ${
                    MONTHS_DE[today.getMonth()]
                  } ${today.getFullYear()}`.toUpperCase()}
                </div>
              </div>
              <EventList events={displayedEvents} />
            </>
          )}

          {view === "calendar" && (
            <>
              {/* Calendar */}
              <div
                style={{
                  border: "1px solid #0F0F1E",
                  padding: 16,
                  marginBottom: 20,
                  background: "#090914",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    marginBottom: 12,
                  }}
                >
                  <button
                    onClick={() =>
                      setCalMonth(
                        new Date(
                          calMonth.getFullYear(),
                          calMonth.getMonth() - 1,
                          1
                        )
                      )
                    }
                    style={{
                      background: "none",
                      border: "1px solid #1A1A28",
                      color: "#666",
                      cursor: "pointer",
                      padding: "3px 9px",
                      fontFamily: "inherit",
                      fontSize: 11,
                      borderRadius: 1,
                    }}
                  >
                    ←
                  </button>
                  <span
                    style={{
                      fontFamily: "'Bebas Neue',sans-serif",
                      fontSize: 15,
                      letterSpacing: ".1em",
                    }}
                  >
                    {MONTHS_DE[calMonth.getMonth()].toUpperCase()}{" "}
                    {calMonth.getFullYear()}
                  </span>
                  <button
                    onClick={() =>
                      setCalMonth(
                        new Date(
                          calMonth.getFullYear(),
                          calMonth.getMonth() + 1,
                          1
                        )
                      )
                    }
                    style={{
                      background: "none",
                      border: "1px solid #1A1A28",
                      color: "#666",
                      cursor: "pointer",
                      padding: "3px 9px",
                      fontFamily: "inherit",
                      fontSize: 11,
                      borderRadius: 1,
                    }}
                  >
                    →
                  </button>
                </div>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(7,32px)",
                    gap: 2,
                  }}
                >
                  {["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"].map((d) => (
                    <div
                      key={d}
                      style={{
                        width: 32,
                        height: 20,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: 8,
                        color: "#222230",
                        letterSpacing: ".1em",
                      }}
                    >
                      {d}
                    </div>
                  ))}
                  {calDays.map((d, i) => {
                    const ds = toDateStr(d);
                    const inM = d.getMonth() === calMonth.getMonth();
                    const isT = ds === todayStr,
                      isSel = ds === selectedDate;
                    const hasEv =
                      eventDays.has(ds) &&
                      (venueFilter === "all" ||
                        events.some(
                          (e) => e.date === ds && e.venue === venueFilter
                        ));
                    return (
                      <div
                        key={i}
                        className={`cd ${isSel ? "sel" : ""} ${
                          !isSel && isT ? "tod" : ""
                        } ${!inM ? "dim" : ""} ${!isSel && hasEv ? "hev" : ""}`}
                        onClick={() => setSelectedDate(ds)}
                      >
                        {d.getDate()}
                      </div>
                    );
                  })}
                </div>
              </div>
              <div style={{ marginBottom: 16 }}>
                <div
                  style={{
                    fontSize: 8,
                    letterSpacing: ".22em",
                    color: "#252530",
                    marginBottom: 4,
                  }}
                >
                  {displayedEvents.length} EVENTS
                </div>
                <div
                  style={{
                    fontFamily: "'Bebas Neue',sans-serif",
                    fontSize: 24,
                    letterSpacing: ".04em",
                    lineHeight: 1,
                  }}
                >
                  {`${
                    DAYS_DE[displayDate.getDay()]
                  }, ${displayDate.getDate()}. ${
                    MONTHS_DE[displayDate.getMonth()]
                  } ${displayDate.getFullYear()}`.toUpperCase()}
                </div>
              </div>
              <EventList events={displayedEvents} />
            </>
          )}

          {view === "upcoming" && (
            <>
              <div style={{ marginBottom: 20 }}>
                <div
                  style={{
                    fontSize: 8,
                    letterSpacing: ".22em",
                    color: "#252530",
                    marginBottom: 4,
                  }}
                >
                  DEMNÄCHST
                </div>
                <div
                  style={{
                    fontFamily: "'Bebas Neue',sans-serif",
                    fontSize: 28,
                    letterSpacing: ".04em",
                  }}
                >
                  KOMMENDE EVENTS
                </div>
              </div>
              {upcomingDays.map((ds) => {
                const evs = filteredForDay(ds);
                if (!evs.length) return null;
                const dObj = new Date(ds + "T12:00:00");
                const isT = ds === todayStr;
                return (
                  <div key={ds} style={{ marginBottom: 22 }}>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 9,
                        marginBottom: 9,
                        borderBottom: "1px solid #0F0F1E",
                        paddingBottom: 7,
                      }}
                    >
                      <span
                        style={{
                          fontFamily: "'Bebas Neue',sans-serif",
                          fontSize: 17,
                          letterSpacing: ".04em",
                          color: isT ? "#E8C547" : "#EDE8DF",
                        }}
                      >
                        {DAYS_DE[dObj.getDay()]}, {dObj.getDate()}.{" "}
                        {MONTHS_DE[dObj.getMonth()]}
                      </span>
                      {isT && (
                        <span
                          style={{
                            fontSize: 8,
                            color: "#E8C547",
                            border: "1px solid #E8C54730",
                            padding: "1px 5px",
                            letterSpacing: ".14em",
                          }}
                        >
                          HEUTE
                        </span>
                      )}
                      <span
                        style={{
                          fontSize: 8,
                          color: "#252530",
                          marginLeft: "auto",
                          letterSpacing: ".1em",
                        }}
                      >
                        {evs.length} Event{evs.length > 1 ? "s" : ""}
                      </span>
                    </div>
                    <EventList events={evs} compact />
                  </div>
                );
              })}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function EventList({ events, compact }) {
  if (!events.length)
    return (
      <div className="no">
        <div
          style={{
            fontFamily: "'Bebas Neue',sans-serif",
            fontSize: 40,
            letterSpacing: ".05em",
            marginBottom: 5,
          }}
        >
          KEIN PROGRAMM
        </div>
        <div style={{ fontSize: 8, letterSpacing: ".22em" }}>AN DIESEM TAG</div>
      </div>
    );
  return (
    <div
      style={{ display: "flex", flexDirection: "column", gap: compact ? 4 : 6 }}
    >
      {events.map((e, i) => {
        const cat = CATEGORY_CONFIG[e.category] || CATEGORY_CONFIG.konzert;
        const venue = VENUE_CONFIG[e.venue];
        const cancelled = e.note === "ABGESAGT",
          soldout = e.note === "AUSVERKAUFT";
        return (
          <a
            key={i}
            href={e.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`ec ${cancelled ? "gone" : ""}`}
            style={{ "--ac": venue?.color || "#888" }}
          >
            {soldout && (
              <span
                style={{
                  position: "absolute",
                  top: 9,
                  right: 11,
                  fontSize: 8,
                  letterSpacing: ".14em",
                  color: "#FF6B9D",
                  border: "1px solid #FF6B9D28",
                  padding: "1px 5px",
                  borderRadius: 1,
                }}
              >
                AUSVERKAUFT
              </span>
            )}
            {cancelled && (
              <span
                style={{
                  position: "absolute",
                  top: 9,
                  right: 11,
                  fontSize: 8,
                  letterSpacing: ".14em",
                  color: "#FF4444",
                  border: "1px solid #FF444428",
                  padding: "1px 5px",
                  borderRadius: 1,
                }}
              >
                ABGESAGT
              </span>
            )}
            <div style={{ display: "flex", alignItems: "flex-start", gap: 13 }}>
              <div style={{ flexShrink: 0, width: 42 }}>
                <div
                  style={{
                    fontFamily: "'Bebas Neue',sans-serif",
                    fontSize: 16,
                    color: venue?.color || "#888",
                    letterSpacing: ".04em",
                    lineHeight: 1,
                  }}
                >
                  {e.time}
                </div>
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div
                  style={{
                    fontSize: compact ? 11 : 13,
                    color: cancelled ? "#383840" : "#EDE8DF",
                    lineHeight: 1.35,
                    marginBottom: 5,
                    textDecoration: cancelled ? "line-through" : "none",
                    letterSpacing: ".01em",
                  }}
                >
                  {e.title}
                </div>
                <div
                  style={{
                    display: "flex",
                    gap: 4,
                    flexWrap: "wrap",
                    alignItems: "center",
                  }}
                >
                  {venue && (
                    <span
                      className="bd"
                      style={{
                        background: venue.color + "16",
                        color: venue.color,
                        border: `1px solid ${venue.color}22`,
                      }}
                    >
                      {venue.short}
                    </span>
                  )}
                  <span
                    className="bd"
                    style={{
                      background: cat.color + "14",
                      color: cat.color,
                      border: `1px solid ${cat.color}20`,
                    }}
                  >
                    {cat.icon} {cat.label.toUpperCase()}
                  </span>
                  {e.price && (
                    <span
                      style={{
                        fontSize: 8,
                        color: "#333",
                        letterSpacing: ".08em",
                      }}
                    >
                      {e.price}
                    </span>
                  )}
                </div>
              </div>
              <div
                style={{
                  fontSize: 13,
                  color: "#18182A",
                  alignSelf: "center",
                  flexShrink: 0,
                }}
              >
                →
              </div>
            </div>
          </a>
        );
      })}
    </div>
  );
}
