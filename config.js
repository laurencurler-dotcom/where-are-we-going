/*
 * ============================================================
 *  TRIP SURVEY — EDIT EVERYTHING HERE
 * ============================================================
 *  This is the only file you need to change for a new trip.
 *  Tip: "{host}" anywhere in a string is replaced with host.name.
 *  Emoji are fine anywhere. Keep the commas and quotes intact.
 * ============================================================
 */
window.SURVEY_CONFIG = {

  // Who is sending the survey (shown in the header and the final screen)
  host: {
    name: "Lauren",
    pronoun: "She" // used in "She takes it from here." on the last screen
  },

  // Browser tab title
  pageTitle: "Your 40th, Your Vibe",

  // ---------- Header ("boarding pass") ----------
  header: {
    eyebrow: "Boarding pass · From {host}",
    title: "Your 40th, your vibe",
    titleEmoji: "👑",          // set to "" to hide
    lede: "Five quick picks, about a minute. You tell me the vibe, and I'll pick the place.",
    // The three little fields under the perforation. Add/remove as you like (1–4 works best).
    stub: [
      { label: "From", value: "JFK" },
      { label: "To",   value: "TBD" },
      { label: "When", value: "Early Nov" }
    ]
  },

  footer: "No wrong answers. Just the truth.",

  // ---------- Questions ----------
  // Each question: id (unique, no spaces), key (short label used in results),
  // title, hint (or null), and options. Option "d" is an optional description (or null).
  questions: [
    {
      id: "temp", key: "Temperature", title: "Pick your November weather", hint: null,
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
      id: "energy", key: "Energy", title: "Wherever we are, what are we doing?", hint: null,
      options: [
        { t: "🕶️ More horizontal", d: "Mostly lounging, wherever we are, with a little adventure on the side." },
        { t: "👟 More vertical",   d: "On the move: 20,000+ steps, exploring, day trips. A rest day is the reward." }
      ]
    },
    {
      id: "digs", key: "Digs", title: "Where are we sleeping?", hint: null,
      options: [
        { t: "Posh hotel", d: null },
        { t: "Vibey Airbnb", d: null },
        { t: "The best location, even if it's rustic", d: null }
      ]
    },
    {
      id: "bday", key: "Birthday", title: "How about the big day itself?", hint: null,
      options: [
        { t: "I need to be there on my actual birthday", d: null },
        { t: "Celebrating on either side of the day is fine", d: null }
      ]
    }
  ],

  // ---------- Final "crown what matters" step ----------
  priorities: {
    maxPicks: 2,
    icon: "👑",
    eyebrow: "Last step · What matters most",
    title: "Crown what matters most",
    hint: "Tap {icon} on up to {max}. I'll protect those. Everything else is my call.",
    needOne: "Crown at least 1 to finish.",
    counter: "{n} of {max} crowned",
    nextButton: "See my results",
    requestsLabel: "Special requests?",
    requestsHint: "Optional. Examples: must have water, a spa day, no red-eyes.",
    requestsPlaceholder: "Type it here…"
  },

  // ---------- Results screen ----------
  results: {
    eyebrow: "All set",
    title: "Now send it to {host}",
    hint: "Copy your answers and text them over. {pronoun} takes it from here.",
    summaryHeading: "My 40th trip vibe 👑",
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
