/* All videos on the site. One { ... } block = one video.
   The order here is the order in the showreel; the first one is shown first.
   How to add one: see HOW-TO-ADD-A-VIDEO.md

   id           short unique name, no spaces
   title        shown on the card and in the player
   client       who it was for ("" hides it)
   format       e.g. "Long-form YouTube, main style", "Short, 9:16", "Vertical ad"
   category     "long" (Long-form video), "short" (Shorts & ads) or "hl" (Highlights)
   runtime      "minutes:seconds"
   scope        what you did, as a list
   description  one or two sentences
   youtube      YouTube link or ID (leave out if there is none)
   file         local MP4, used only when there is no YouTube link
   poster       still image (optional for YouTube videos: YouTube's thumbnail is used) */
window.PROJECTS = [
  {
    id: "dean-main",
    title: "How to make £10,000 per month",
    client: "Dean, business coaching",
    format: "Long-form YouTube, main style",
    category: "long",
    runtime: "7:29",
    scope: ["Edit", "Animated diagrams", "Captions", "Sound design"],
    description: "The main-style version of the Dean video: the same story and pacing, finished in my main look.",
    youtube: "https://youtu.be/CL9XXa66eR0",
    poster: "v/dean-main.jpg"
  },
  {
    id: "dean-alt",
    title: "How to make £10,000 per month",
    client: "Dean, business coaching",
    format: "Long-form YouTube, alternate style",
    category: "long",
    runtime: "7:29",
    scope: ["Edit", "Animated diagrams", "Captions", "Sound design"],
    description: "A talking-head video about pricing and margins. The ideas land through clean animated diagrams and charts, timed to the exact words, with a dark blue look between the A-roll.",
    youtube: "https://youtu.be/_SecMDTf5gQ",
    poster: "v/dean.jpg"
  },
  {
    id: "remodel",
    title: "Remodel Pricing",
    client: "Long-form client",
    format: "Long-form YouTube, main style",
    category: "long",
    runtime: "13:13",
    scope: ["Edit", "Captions", "Sound design"],
    description: "A talking-head video on remodel pricing, cut in my main style.",
    youtube: "https://youtu.be/QFsINH0rjeA",
    poster: "v/remodel.jpg"
  },
  {
    id: "easiest10k",
    title: "Easiest 10k",
    client: "Long-form client",
    format: "Long-form YouTube, main style",
    category: "long",
    runtime: "10:30",
    scope: ["Edit", "Captions", "Sound design"],
    description: "A talking-head video, cut in my main style.",
    youtube: "https://youtu.be/XSYyD6YsOPo",
    poster: "v/easiest10k.jpg"
  },
  {
    id: "short-watch",
    title: "My first watch at 8",
    client: "Watch collector",
    format: "Short, 9:16",
    category: "short",
    runtime: "0:32",
    scope: ["Edit", "Captions", "On-screen cards"],
    description: "Talking head with captions that build word by word, a price tag, a product card and a savings bar that pop in on the line they belong to.",
    file: "v/short-watch.mp4",
    poster: "v/short-watch.jpg"
  },
  {
    id: "ad-trading",
    title: "Free trading masterclass",
    client: "Trading educator",
    format: "Vertical ad",
    category: "short",
    runtime: "0:35",
    scope: ["Edit", "Captions", "B-roll"],
    description: "A direct-response ad: talking head on a green glow, stock B-roll for the problem, YouTube screenshots as proof and the sign-up page as the close.",
    file: "v/ad-trading.mp4",
    poster: "v/ad-trading.jpg"
  },
  {
    id: "ad-youtube",
    title: "YouTube income training",
    client: "YouTube coach",
    format: "Vertical ad",
    category: "short",
    runtime: "0:52",
    scope: ["Edit", "Stock footage", "Captions"],
    description: "Built mostly from stock footage, press clippings and earnings screenshots around the creator's talking head, with captions carrying the pitch.",
    file: "v/ad-youtube.mp4",
    poster: "v/ad-youtube.jpg"
  },
  {
    id: "ad-graphics",
    title: "AD graphics",
    client: "",
    format: "Ad, 16:9",
    category: "short",
    runtime: "2:27",
    scope: ["Edit", "Animated graphics", "Captions"],
    description: "Talking head with captions, animated checklists and notification cards on dark blue, and screenshots shown on screen.",
    file: "v/ad-graphics.mp4",
    poster: "v/ad-graphics.jpg"
  },
  {
    id: "short-kate",
    title: "Short form KATE",
    client: "",
    format: "Short, 9:16",
    category: "short",
    runtime: "2:53",
    scope: ["Edit", "Captions", "On-screen inserts"],
    description: "An interview filmed on a run, with captions throughout and profile pages, posts and product shots cut in.",
    file: "v/short-kate.mp4",
    poster: "v/short-kate.jpg"
  },
  {
    id: "hl-1",
    title: "Growth system",
    client: "Highlight",
    format: "Highlight, 16:9",
    category: "hl",
    runtime: "0:10",
    scope: ["Edit", "Visual sequence"],
    description: "A fast sequence over a glowing planet: growth chart, rising bank balances and a burst of cash.",
    youtube: "https://youtu.be/2Z7txDEI_qc",
    poster: "v/hl-1.jpg"
  },
  {
    id: "hl-2",
    title: "Earnings reveal",
    client: "Highlight",
    format: "Highlight, 16:9",
    category: "hl",
    runtime: "0:09",
    scope: ["Edit", "Visual sequence"],
    description: "Portrait cut-outs, big money figures and balance cards counting up on a dark green glow.",
    youtube: "https://youtu.be/3kaavlQ1oxg",
    poster: "v/hl-2.jpg"
  },
  {
    id: "hl-3",
    title: "Your brand to $100M",
    client: "Highlight",
    format: "Highlight, 16:9",
    category: "hl",
    runtime: "0:09",
    scope: ["Edit", "Visual sequence"],
    description: "A brand growth chart, icon journey and banking app screens on a clean grid, closing on the headline number.",
    youtube: "https://youtu.be/b3B2Jmt0HB8",
    poster: "v/hl-3.jpg"
  }
];
