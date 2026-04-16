export const storyLibrary = [
  {
    id: "rainbow-garden",
    title: "Mia and the Rainbow Garden",
    preview:
      "Mia plants seeds, waters them every day, and proudly sees a rainbow garden bloom.",
    summary:
      "A short confidence-building story that helps children connect everyday actions with signs, sound, and visual storytelling.",
    theme: "Nature and patience",
    ageGroup: "5-10 years",
    learningFocus: ["GARDEN", "FLOWER", "WATER", "SUN", "SMILE"],
    coverEmoji: "🌈🌱",
    sceneEmoji: "🌱🌤️🌸😊",
    narration:
      "Mia planted tiny seeds in the soft soil. Every morning she gave them water and waved hello. The warm sun smiled on the garden. Soon bright flowers opened like a rainbow. Mia felt proud because her care helped the garden grow.",
    aslScript:
      "MIA PLANT SEEDS WATER EVERY DAY SUN FLOWERS GROW MIA SMILE",
    moral: "Small daily effort can create something beautiful."
  },
  {
    id: "brave-kite",
    title: "Arun and the Brave Kite",
    preview:
      "Arun learns that trying again with patience can make a windy day feel like a victory.",
    summary:
      "A simple perseverance story designed for sign-supported retelling and child-friendly narration.",
    theme: "Courage and practice",
    ageGroup: "5-10 years",
    learningFocus: ["SKY", "WIND", "TRY", "HELP", "HAPPY"],
    coverEmoji: "🪁💙",
    sceneEmoji: "🌤️🪁🤝😄",
    narration:
      "Arun wanted his blue kite to fly high in the sky. The wind pushed the kite down again and again. Arun took a deep breath and tried one more time. His sister held the string and helped him run. The kite danced above them, and both children laughed with joy.",
    aslScript:
      "ARUN BLUE KITE SKY WIND TRY AGAIN SISTER HELP KITE FLY HAPPY",
    moral: "With practice and support, hard things become possible."
  },
  {
    id: "kind-robot",
    title: "The Kind Robot at School",
    preview:
      "A friendly robot helps classmates share, learn, and communicate together.",
    summary:
      "A classroom inclusion story that supports discussion about accessibility and friendship.",
    theme: "Inclusion and teamwork",
    ageGroup: "6-12 years",
    learningFocus: ["FRIEND", "SCHOOL", "BOOK", "HELP", "LEARN"],
    coverEmoji: "🤖📚",
    sceneEmoji: "🏫🤖📘🤟",
    narration:
      "A small robot came to school with a bright screen and gentle hands. It showed signs for book, friend, and help. Children gathered in a circle and copied the signs together. By the end of the day, the class was smiling, learning, and sharing stories as one team.",
    aslScript:
      "ROBOT SCHOOL BOOK FRIEND HELP CHILDREN LEARN SIGNS TOGETHER",
    moral: "Accessible communication helps everyone belong."
  },
  {
    id: "moon-story",
    title: "Lila's Moonlight Story",
    preview:
      "At bedtime, Lila watches the moon and imagines a peaceful sign-filled dream.",
    summary:
      "A calm bedtime story that demonstrates audio narration paired with avatar-based sign animation.",
    theme: "Imagination and calm",
    ageGroup: "5-10 years",
    learningFocus: ["MOON", "STAR", "NIGHT", "DREAM", "LOVE"],
    coverEmoji: "🌙✨",
    sceneEmoji: "🌙⭐💤💛",
    narration:
      "Lila looked through her window at the moon and the sparkling stars. She hugged her pillow and signed good night to her family. In her dream, the stars moved like dancing hands across the sky. She woke up feeling calm, safe, and loved.",
    aslScript:
      "LILA MOON STARS NIGHT FAMILY GOOD NIGHT DREAM LOVE",
    moral: "Stories can comfort children and support emotional connection."
  }
];

export const storyMap = Object.fromEntries(
  storyLibrary.map((story) => [story.id, story])
);
