//? ============================================
//? MOCK GAME DATA
//? Structure matches RAWG.io API response format
//? ============================================

export const MOCK_GAMES = [
  {
    id: 1,
    name: "Neon Parkour",
    background_image: "https://via.placeholder.com/400x225/9333ea/ffffff?text=Neon+Parkour",
    description: "A fast-paced platformer with stunning visuals and tight controls that will test your reflexes",
    genres: [
      { id: 1, name: "Platformer" },
      { id: 2, name: "Action" },
      { id: 3, name: "Indie" }
    ]
  },
  {
    id: 2,
    name: "Quantum Realms",
    background_image: "https://via.placeholder.com/400x225/a855f7/ffffff?text=Quantum+Realms",
    description: "Strategic RPG with time manipulation mechanics and a deep storyline",
    genres: [
      { id: 4, name: "RPG" },
      { id: 5, name: "Strategy" }
    ]
  },
  {
    id: 3,
    name: "Synthwave Racer",
    background_image: "https://via.placeholder.com/400x225/ec4899/ffffff?text=Synthwave+Racer",
    description: "Arcade racing in a neon-drenched cyberpunk world with killer soundtrack",
    genres: [
      { id: 6, name: "Racing" },
      { id: 7, name: "Arcade" }
    ]
  },
  {
    id: 4,
    name: "Maple Valley Tales",
    background_image: "https://via.placeholder.com/400x225/10b981/ffffff?text=Maple+Valley",
    description: "Heartwarming adventure about finding home and building connections",
    genres: [
      { id: 8, name: "Adventure" },
      { id: 3, name: "Indie" }
    ]
  },
  {
    id: 5,
    name: "Puzzle Paradox",
    background_image: "https://via.placeholder.com/400x225/f59e0b/ffffff?text=Puzzle+Paradox",
    description: "Mind-bending puzzles across dimensions that challenge your perception",
    genres: [
      { id: 9, name: "Puzzle" },
      { id: 3, name: "Indie" }
    ]
  },
  {
    id: 6,
    name: "The Last Letter",
    background_image: "https://via.placeholder.com/400x225/6366f1/ffffff?text=The+Last+Letter",
    description: "Emotional narrative about connection and loss that will stay with you",
    genres: [
      { id: 8, name: "Adventure" },
      { id: 10, name: "Narrative" }
    ]
  },
  {
    id: 7,
    name: "Starbound Odyssey",
    background_image: "https://via.placeholder.com/400x225/8b5cf6/ffffff?text=Starbound",
    description: "Explore the cosmos in this space exploration game with endless possibilities",
    genres: [
      { id: 8, name: "Adventure" },
      { id: 11, name: "Simulation" }
    ]
  },
  {
    id: 8,
    name: "Shadow Protocol",
    background_image: "https://via.placeholder.com/400x225/ef4444/ffffff?text=Shadow+Protocol",
    description: "Tactical stealth game where every decision matters and danger lurks",
    genres: [
      { id: 2, name: "Action" },
      { id: 12, name: "Stealth" }
    ]
  },
  {
    id: 9,
    name: "Crystal Chronicles",
    background_image: "https://via.placeholder.com/400x225/06b6d4/ffffff?text=Crystal+Chronicles",
    description: "Classic JRPG with turn-based combat and an epic quest to save the world",
    genres: [
      { id: 4, name: "RPG" },
      { id: 13, name: "Turn-Based" }
    ]
  },
  {
    id: 10,
    name: "Pixel Dungeon Delve",
    background_image: "https://via.placeholder.com/400x225/84cc16/ffffff?text=Pixel+Dungeon",
    description: "Roguelike dungeon crawler with procedurally generated levels and permadeath",
    genres: [
      { id: 14, name: "Roguelike" },
      { id: 3, name: "Indie" }
    ]
  },
  {
    id: 11,
    name: "Neon City Nights",
    background_image: "https://via.placeholder.com/400x225/f43f5e/ffffff?text=Neon+City",
    description: "Detective noir adventure in a cyberpunk metropolis full of secrets",
    genres: [
      { id: 8, name: "Adventure" },
      { id: 15, name: "Detective" }
    ]
  },
  {
    id: 12,
    name: "Mech Warriors Arena",
    background_image: "https://via.placeholder.com/400x225/a3e635/ffffff?text=Mech+Warriors",
    description: "Pilot giant mechs in intense PvP battles with customizable loadouts",
    genres: [
      { id: 2, name: "Action" },
      { id: 16, name: "Multiplayer" }
    ]
  },
  {
    id: 13,
    name: "Woodland Spirits",
    background_image: "https://via.placeholder.com/400x225/22d3ee/ffffff?text=Woodland",
    description: "Peaceful farming sim meets magical creature collecting in an enchanted forest",
    genres: [
      { id: 11, name: "Simulation" },
      { id: 3, name: "Indie" }
    ]
  },
  {
    id: 14,
    name: "Time Loop Tactics",
    background_image: "https://via.placeholder.com/400x225/fb923c/ffffff?text=Time+Loop",
    description: "Strategic puzzle game where you must manipulate time to solve challenges",
    genres: [
      { id: 5, name: "Strategy" },
      { id: 9, name: "Puzzle" }
    ]
  },
  {
    id: 15,
    name: "Echoes of Eternity",
    background_image: "https://via.placeholder.com/400x225/c084fc/ffffff?text=Echoes",
    description: "Atmospheric horror adventure with psychological elements and branching paths",
    genres: [
      { id: 17, name: "Horror" },
      { id: 8, name: "Adventure" }
    ]
  },
  {
    id: 16,
    name: "Sky Pirates Legacy",
    background_image: "https://via.placeholder.com/400x225/14b8a6/ffffff?text=Sky+Pirates",
    description: "Airship combat and trading game set in a steampunk world above the clouds",
    genres: [
      { id: 2, name: "Action" },
      { id: 8, name: "Adventure" }
    ]
  },
  {
    id: 17,
    name: "Rhythm Revolution",
    background_image: "https://via.placeholder.com/400x225/f472b6/ffffff?text=Rhythm",
    description: "Music rhythm game with original soundtrack and competitive leaderboards",
    genres: [
      { id: 18, name: "Music" },
      { id: 7, name: "Arcade" }
    ]
  },
  {
    id: 18,
    name: "Demon Slayer Chronicles",
    background_image: "https://via.placeholder.com/400x225/dc2626/ffffff?text=Demon+Slayer",
    description: "Hack and slash action game with combo-based combat and boss battles",
    genres: [
      { id: 2, name: "Action" },
      { id: 4, name: "RPG" }
    ]
  },
  {
    id: 19,
    name: "Cosmic Garden",
    background_image: "https://via.placeholder.com/400x225/4ade80/ffffff?text=Cosmic+Garden",
    description: "Zen gardening simulator in space where you grow alien plants and ecosystems",
    genres: [
      { id: 11, name: "Simulation" },
      { id: 19, name: "Relaxing" }
    ]
  },
  {
    id: 20,
    name: "Vault Breaker",
    background_image: "https://via.placeholder.com/400x225/facc15/ffffff?text=Vault+Breaker",
    description: "Heist strategy game where you plan and execute elaborate robberies",
    genres: [
      { id: 5, name: "Strategy" },
      { id: 12, name: "Stealth" }
    ]
  }
];
