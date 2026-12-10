/*
 * ============================================================
 *  TRIP SURVEY: EDIT EVERYTHING HERE
 * ============================================================
 *  This is the only file you need to change.
 *  - "{host}" anywhere in a string is replaced with host.name.
 *  - Emoji are fine anywhere. Keep the commas and quotes intact.
 *  - Want a real-world example? See examples/40th-birthday.js
 * ============================================================
 */
window.SURVEY_CONFIG = {

  // Who is sending the survey (the planner). Shown in the header and the last screen.
  host: {
    name: "Sam",
    pronoun: "They" // only used if you write "{pronoun}" in any text below
  },

  // Browser tab title
  pageTitle: "Tell me the vibe",

  // ---------- Header ("boarding pass") ----------
  header: {
    eyebrow: "Boarding pass · From {host}",
    title: "Tell me the vibe. I'll pick the place.",
    titleEmoji: "✈️",          // set to "" to hide
    lede: "A few quick picks, about a minute. You set the vibe, and I'll do the planning.",
    // Small fields under the perforation. 1–4 work best; use [] to hide.
    stub: [
      { label: "From", value: "Home" },
      { label: "To",   value: "TBD" },
      { label: "When", value: "Soon" }
    ]
  },

  footer: "No wrong answers. Just the truth.",

  // ---------- Questions ----------
  // Each question: id (unique, no spaces), key (short label used in results),
  // title, hint (or null), and options. Option "d" is an optional description (or null).
  questions: [
    {
      id: "temp", key: "Temperature", title: "Pick your weather", hint: null,
      options: [
        { t: "🌴 Beaches and patios", d: "75°F and up" },
        { t: "🧥 Sweater weather",   d: "50s to 60s" },
        { t: "🧣 Coats and boots",   d: "30s to 40s" }
      ]
    },
    {
      id: "access", key: "Access", title: "What's outside your door?", hint: "Access is what's around us.",
      options: [
        { t: "Nothing",    d: "Everything's on property, and getting anywhere takes a plan." },
        { t: "A little",   d: "A few cafés, dinner spots and activities within walking distance." },
        { t: "Everything", d: "All the gifts of a big city, from a charming neighborhood home base." }
      ]
    },
    {
      id: "energy", key: "Energy", title: "Wherever we are, what are we doing?", hint: "Energy is how much of that access we actually use.",
      options: [
        { t: "🕶️ More horizontal", d: "Mostly lounging, wherever we are, with a little adventure on the side." },
        { t: "👟 More vertical",   d: "On the move: lots of steps, exploring, day trips. A rest day is the reward." }
      ]
    },
    {
      id: "budget", key: "Budget", title: "What's the budget?", hint: "Roughly. Think about how we sleep and how we eat.",
      options: [
        { t: "🥪 Hostels and sandwiches",   d: "Cheap and cheerful. Save it for the experiences." },
        { t: "🧳 Grown-ups, but reasonable", d: "Comfortable and clean. Nothing flashy." },
        { t: "🥂 Treat ourselves",           d: "A nice hotel and a couple of great dinners." },
        { t: "💎 Go big",                    d: "Five stars and Michelin. It's an occasion." }
      ]
    },
    {
      id: "digs", key: "Digs", title: "Where are we sleeping?", hint: null,
      options: [
        { t: "A hotel", d: "Someone else makes the bed." },
        { t: "A vibey rental", d: "Airbnb-style, with a kitchen and some character." },
        { t: "The best location, even if it's rustic", d: null }
      ]
    },
    {
      id: "dates", key: "Dates", title: "How fixed are the dates?", hint: null,
      options: [
        { t: "Locked", d: "These exact dates, no moving them." },
        { t: "A little wiggle room", d: "A day or two either way is fine." },
        { t: "Wide open", d: "Pick the best time to go." }
      ]
    }
  ],

  // ---------- Final "what matters most" step ----------
  priorities: {
    maxPicks: 2,
    icon: "🔥",
    eyebrow: "Last step · What matters most",
    title: "What matters most?",
    hint: "Tap {icon} on up to {max}. I'll protect those. Everything else is my call.",
    needOne: "Pick at least 1 to finish.",
    counter: "{n} of {max} picked",
    nextButton: "See my results",
    requestsLabel: "Special requests?",
    requestsHint: "Optional. Examples: must have water, a spa day, no red-eyes.",
    requestsPlaceholder: "Type it here…"
  },

  // ---------- Results screen ----------
  results: {
    eyebrow: "All set",
    title: "Now send it to {host}",
    hint: "Copy your answers and text them over. I'll take it from here.",
    summaryHeading: "My trip vibe ✈️",
    requestsLine: "Special requests",
    requestsNone: "none",
    copyButton: "Copy my answers",
    editButton: "Change an answer",
    copied: "Copied. Paste it into a text to {host}.",
    selected: "Selected. Copy it and paste it into a text to {host}."
  },

  // ---------- Buttons ----------
  buttons: { back: "Back", next: "Next" },

  // ---------- Colors (optional) ----------
  // Any CSS color. Delete a line to keep the default.
  theme: {
    light: { bg: "#EAF0F7", surface: "#FFFFFF", ink: "#16233A", muted: "#5A6982", line: "#D3DCE8",
             gold: "#E9A23B", goldSoft: "#FBEBD2", sea: "#1F7F78", seaSoft: "#DCEFEC" },
    dark:  { bg: "#0E1626", surface: "#172238", ink: "#EAF0F7", muted: "#9AA8BF", line: "#2A3854",
             gold: "#F2B458", goldSoft: "#3A2E1A", sea: "#4FC1B6", seaSoft: "#15343A" }
  }
};
