const words = {
  easy: [
    "apple", "chair", "house", "water", "bread", "smile", "plant", "river",
    "cloud", "train", "music", "light", "dream", "beach", "candle", "garden",
    "market", "pencil", "window", "basket", "rocket", "forest", "jacket", "orange",
    "planet", "silver", "honey", "tiger", "lemon", "storm"
  ],
  medium: [
    "harvest", "journey", "lantern", "balance", "compass", "crystal", "fortune",
    "kingdom", "mystery", "pyramid", "voyage", "whistle", "blanket", "chimney",
    "trumpet", "volcano", "gravity", "orchard", "shelter", "triumph", "dolphin",
    "fragile", "glimpse", "horizon", "justice", "liberty", "pursuit", "quarrel",
    "rhythm", "scholar"
  ],
  hard: [
    "ambiguous", "benevolent", "cacophony", "diligent", "ephemeral", "facetious",
    "gregarious", "harbinger", "idiosyncrasy", "juxtapose", "labyrinth", "meticulous",
    "nostalgia", "obfuscate", "paradigm", "quintessential", "resilient", "serendipity",
    "tenacious", "ubiquitous", "vicarious", "whimsical", "zealous", "eloquent",
    "pernicious", "sycophant", "anomaly", "enigmatic", "mnemonic", "onomatopoeia"
  ]
}

export default function getRandomWord(difficulty){
    const randomIndex = Math.floor(Math.random()* words[difficulty].length);
    return words[difficulty][randomIndex]
}