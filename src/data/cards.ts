import type { Card, ThemeInfo, ThemeId } from "../types";

export const APP_VERSION = "v14";

export const TEAM_PRESETS: ReadonlyArray<{ name: string; emoji: string }> = [
  { name: "Team Tigers", emoji: "🐯" },
  { name: "Team Penguins", emoji: "🐧" },
  { name: "Team Lions", emoji: "🦁" },
  { name: "Team Pandas", emoji: "🐼" },
  { name: "Team Foxes", emoji: "🦊" },
  { name: "Team Frogs", emoji: "🐸" }
];

export const THEME_ACCENTS: Record<Exclude<ThemeId, "all">, string> = {
  animals: "#2d936c",
  food: "#d65a31",
  adventure: "#3b5998",
  everyday: "#c27d2c",
  sports: "#2563eb",
  nature: "#3f7d58",
  arts: "#9b4dca",
  party: "#c9485b"
};

export const THEMES: Record<ThemeId, ThemeInfo> = {
  all: { id: "all", label: "All Decks (1,000 Cards)", emoji: "🎲" },
  animals: { id: "animals", label: "Wild Animals", emoji: "🦁" },
  food: { id: "food", label: "Yummy Food", emoji: "🍕" },
  adventure: { id: "adventure", label: "Space & Magic", emoji: "🚀" },
  everyday: { id: "everyday", label: "Everyday Fun", emoji: "🏠" },
  sports: { id: "sports", label: "Sports & Games", emoji: "⚽" },
  nature: { id: "nature", label: "Nature & Weather", emoji: "🌦️" },
  arts: { id: "arts", label: "Arts & Jobs", emoji: "🎨" },
  party: { id: "party", label: "Party & Holidays", emoji: "🎉" }
};

export const CARDS: Card[] = [
  {
    "word": "PENGUIN",
    "taboo": [
      "Bird",
      "Ice",
      "Black",
      "Waddle"
    ],
    "theme": "animals"
  },
  {
    "word": "GIRAFFE",
    "taboo": [
      "Neck",
      "Tall",
      "Spots",
      "Zoo"
    ],
    "theme": "animals"
  },
  {
    "word": "OCTOPUS",
    "taboo": [
      "Eight",
      "Tentacles",
      "Ocean",
      "Squid"
    ],
    "theme": "animals"
  },
  {
    "word": "KANGAROO",
    "taboo": [
      "Jump",
      "Pouch",
      "Australia",
      "Hop"
    ],
    "theme": "animals"
  },
  {
    "word": "BUTTERFLY",
    "taboo": [
      "Wings",
      "Caterpillar",
      "Fly",
      "Bug"
    ],
    "theme": "animals"
  },
  {
    "word": "DINOSAUR",
    "taboo": [
      "T-Rex",
      "Extinct",
      "Old",
      "Roar"
    ],
    "theme": "animals"
  },
  {
    "word": "PUPPY",
    "taboo": [
      "Dog",
      "Bark",
      "Baby",
      "Pet"
    ],
    "theme": "animals"
  },
  {
    "word": "FROG",
    "taboo": [
      "Green",
      "Hop",
      "Ribbit",
      "Pond"
    ],
    "theme": "animals"
  },
  {
    "word": "ELEPHANT",
    "taboo": [
      "Trunk",
      "Big",
      "Ears",
      "Gray"
    ],
    "theme": "animals"
  },
  {
    "word": "SHARK",
    "taboo": [
      "Teeth",
      "Ocean",
      "Fin",
      "Swim"
    ],
    "theme": "animals"
  },
  {
    "word": "OWL",
    "taboo": [
      "Hoot",
      "Night",
      "Bird",
      "Tree"
    ],
    "theme": "animals"
  },
  {
    "word": "TURTLE",
    "taboo": [
      "Shell",
      "Slow",
      "Green",
      "Walk"
    ],
    "theme": "animals"
  },
  {
    "word": "BEE",
    "taboo": [
      "Honey",
      "Buzz",
      "Sting",
      "Yellow"
    ],
    "theme": "animals"
  },
  {
    "word": "MONKEY",
    "taboo": [
      "Banana",
      "Tree",
      "Tail",
      "Swing"
    ],
    "theme": "animals"
  },
  {
    "word": "FLAMINGO",
    "taboo": [
      "Pink",
      "Leg",
      "Bird",
      "Stand"
    ],
    "theme": "animals"
  },
  {
    "word": "DOLPHIN",
    "taboo": [
      "Ocean",
      "Swim",
      "Jump",
      "Smart"
    ],
    "theme": "animals"
  },
  {
    "word": "ZEBRA",
    "taboo": [
      "Stripes",
      "Horse",
      "Black",
      "White"
    ],
    "theme": "animals"
  },
  {
    "word": "KITTEN",
    "taboo": [
      "Cat",
      "Meow",
      "Baby",
      "Purr"
    ],
    "theme": "animals"
  },
  {
    "word": "LION",
    "taboo": [
      "Roar",
      "Mane",
      "King",
      "Jungle"
    ],
    "theme": "animals"
  },
  {
    "word": "PANDA",
    "taboo": [
      "Bamboo",
      "Black",
      "White",
      "Bear"
    ],
    "theme": "animals"
  },
  {
    "word": "CHEETAH",
    "taboo": [
      "Fast",
      "Spots",
      "Run",
      "Cat"
    ],
    "theme": "animals"
  },
  {
    "word": "WHALE",
    "taboo": [
      "Ocean",
      "Big",
      "Spout",
      "Swim"
    ],
    "theme": "animals"
  },
  {
    "word": "RABBIT",
    "taboo": [
      "Hop",
      "Ears",
      "Carrot",
      "Bunny"
    ],
    "theme": "animals"
  },
  {
    "word": "LADYBUG",
    "taboo": [
      "Red",
      "Spots",
      "Bug",
      "Fly"
    ],
    "theme": "animals"
  },
  {
    "word": "PEACOCK",
    "taboo": [
      "Feathers",
      "Tail",
      "Blue",
      "Bird"
    ],
    "theme": "animals"
  },
  {
    "word": "CRAB",
    "taboo": [
      "Claws",
      "Beach",
      "Sand",
      "Sideways"
    ],
    "theme": "animals"
  },
  {
    "word": "KOALA",
    "taboo": [
      "Australia",
      "Tree",
      "Bear",
      "Sleep"
    ],
    "theme": "animals"
  },
  {
    "word": "HEDGEHOG",
    "taboo": [
      "Spikes",
      "Small",
      "Roll",
      "Cute"
    ],
    "theme": "animals"
  },
  {
    "word": "PARROT",
    "taboo": [
      "Talk",
      "Bird",
      "Feathers",
      "Pirate"
    ],
    "theme": "animals"
  },
  {
    "word": "SQUIRREL",
    "taboo": [
      "Acorn",
      "Tree",
      "Tail",
      "Nuts"
    ],
    "theme": "animals"
  },
  {
    "word": "PIZZA",
    "taboo": [
      "Cheese",
      "Slice",
      "Pepperoni",
      "Oven"
    ],
    "theme": "food"
  },
  {
    "word": "ICE CREAM",
    "taboo": [
      "Cold",
      "Cone",
      "Scoop",
      "Sweet"
    ],
    "theme": "food"
  },
  {
    "word": "BANANA",
    "taboo": [
      "Yellow",
      "Peel",
      "Fruit",
      "Monkey"
    ],
    "theme": "food"
  },
  {
    "word": "POPCORN",
    "taboo": [
      "Movie",
      "Butter",
      "White",
      "Snack"
    ],
    "theme": "food"
  },
  {
    "word": "PANCAKE",
    "taboo": [
      "Breakfast",
      "Syrup",
      "Flat",
      "Round"
    ],
    "theme": "food"
  },
  {
    "word": "WATERMELON",
    "taboo": [
      "Red",
      "Seeds",
      "Green",
      "Summer"
    ],
    "theme": "food"
  },
  {
    "word": "COOKIE",
    "taboo": [
      "Chocolate",
      "Bake",
      "Sweet",
      "Milk"
    ],
    "theme": "food"
  },
  {
    "word": "SPAGHETTI",
    "taboo": [
      "Noodles",
      "Sauce",
      "Pasta",
      "Meatball"
    ],
    "theme": "food"
  },
  {
    "word": "TACO",
    "taboo": [
      "Shell",
      "Tuesday",
      "Meat",
      "Salsa"
    ],
    "theme": "food"
  },
  {
    "word": "APPLE",
    "taboo": [
      "Red",
      "Tree",
      "Fruit",
      "Crunch"
    ],
    "theme": "food"
  },
  {
    "word": "MARSHMALLOW",
    "taboo": [
      "Campfire",
      "White",
      "Soft",
      "Smore"
    ],
    "theme": "food"
  },
  {
    "word": "FRENCH FRIES",
    "taboo": [
      "Potato",
      "Ketchup",
      "Salt",
      "Burger"
    ],
    "theme": "food"
  },
  {
    "word": "BIRTHDAY CAKE",
    "taboo": [
      "Candles",
      "Frosting",
      "Party",
      "Sweet"
    ],
    "theme": "food"
  },
  {
    "word": "DONUT",
    "taboo": [
      "Hole",
      "Glaze",
      "Sprinkles",
      "Round"
    ],
    "theme": "food"
  },
  {
    "word": "STRAWBERRY",
    "taboo": [
      "Red",
      "Berry",
      "Seeds",
      "Fruit"
    ],
    "theme": "food"
  },
  {
    "word": "PEANUT BUTTER",
    "taboo": [
      "Jelly",
      "Sandwich",
      "Bread",
      "Sticky"
    ],
    "theme": "food"
  },
  {
    "word": "HOT DOG",
    "taboo": [
      "Bun",
      "Mustard",
      "Ketchup",
      "Grill"
    ],
    "theme": "food"
  },
  {
    "word": "CUPCAKE",
    "taboo": [
      "Frosting",
      "Mini",
      "Bake",
      "Sweet"
    ],
    "theme": "food"
  },
  {
    "word": "WAFFLE",
    "taboo": [
      "Squares",
      "Syrup",
      "Breakfast",
      "Toaster"
    ],
    "theme": "food"
  },
  {
    "word": "PRETZEL",
    "taboo": [
      "Twist",
      "Salt",
      "Snack",
      "Dough"
    ],
    "theme": "food"
  },
  {
    "word": "CHEESEBURGER",
    "taboo": [
      "Bun",
      "Patty",
      "Grill",
      "Ketchup"
    ],
    "theme": "food"
  },
  {
    "word": "PINEAPPLE",
    "taboo": [
      "Yellow",
      "Spiky",
      "Tropical",
      "Fruit"
    ],
    "theme": "food"
  },
  {
    "word": "MAC AND CHEESE",
    "taboo": [
      "Pasta",
      "Yellow",
      "Noodles",
      "Bowl"
    ],
    "theme": "food"
  },
  {
    "word": "LEMONADE",
    "taboo": [
      "Yellow",
      "Sour",
      "Drink",
      "Summer"
    ],
    "theme": "food"
  },
  {
    "word": "AVOCADO",
    "taboo": [
      "Green",
      "Guacamole",
      "Pit",
      "Toast"
    ],
    "theme": "food"
  },
  {
    "word": "CINNAMON ROLL",
    "taboo": [
      "Swirl",
      "Icing",
      "Sweet",
      "Bake"
    ],
    "theme": "food"
  },
  {
    "word": "CHICKEN NUGGET",
    "taboo": [
      "Dip",
      "Crispy",
      "Kids",
      "Sauce"
    ],
    "theme": "food"
  },
  {
    "word": "GRAPES",
    "taboo": [
      "Purple",
      "Green",
      "Bunch",
      "Fruit"
    ],
    "theme": "food"
  },
  {
    "word": "MUFFIN",
    "taboo": [
      "Blueberry",
      "Bake",
      "Breakfast",
      "Cup"
    ],
    "theme": "food"
  },
  {
    "word": "SMOOTHIE",
    "taboo": [
      "Blender",
      "Fruit",
      "Drink",
      "Cold"
    ],
    "theme": "food"
  },
  {
    "word": "ASTRONAUT",
    "taboo": [
      "Space",
      "Moon",
      "Rocket",
      "Helmet"
    ],
    "theme": "adventure"
  },
  {
    "word": "PIRATE",
    "taboo": [
      "Ship",
      "Treasure",
      "Eye Patch",
      "Arrr"
    ],
    "theme": "adventure"
  },
  {
    "word": "RAINBOW",
    "taboo": [
      "Colors",
      "Sky",
      "Rain",
      "Sun"
    ],
    "theme": "adventure"
  },
  {
    "word": "DRAGON",
    "taboo": [
      "Fire",
      "Wings",
      "Fly",
      "Monster"
    ],
    "theme": "adventure"
  },
  {
    "word": "SUPERHERO",
    "taboo": [
      "Cape",
      "Fly",
      "Powers",
      "Save"
    ],
    "theme": "adventure"
  },
  {
    "word": "CASTLE",
    "taboo": [
      "King",
      "Queen",
      "Knight",
      "Tower"
    ],
    "theme": "adventure"
  },
  {
    "word": "ROBOT",
    "taboo": [
      "Metal",
      "Machine",
      "Beep",
      "Batteries"
    ],
    "theme": "adventure"
  },
  {
    "word": "MERMAID",
    "taboo": [
      "Tail",
      "Fish",
      "Ocean",
      "Princess"
    ],
    "theme": "adventure"
  },
  {
    "word": "UNICORN",
    "taboo": [
      "Horn",
      "Horse",
      "Magic",
      "Rainbow"
    ],
    "theme": "adventure"
  },
  {
    "word": "VOLCANO",
    "taboo": [
      "Lava",
      "Hot",
      "Mountain",
      "Erupt"
    ],
    "theme": "adventure"
  },
  {
    "word": "CAMPING",
    "taboo": [
      "Tent",
      "Fire",
      "Woods",
      "Sleep"
    ],
    "theme": "adventure"
  },
  {
    "word": "WIZARD",
    "taboo": [
      "Magic",
      "Wand",
      "Hat",
      "Spell"
    ],
    "theme": "adventure"
  },
  {
    "word": "TREASURE",
    "taboo": [
      "Gold",
      "Map",
      "Chest",
      "Pirate"
    ],
    "theme": "adventure"
  },
  {
    "word": "MOON",
    "taboo": [
      "Night",
      "Sky",
      "Stars",
      "Round"
    ],
    "theme": "adventure"
  },
  {
    "word": "GHOST",
    "taboo": [
      "Boo",
      "White",
      "Scary",
      "Halloween"
    ],
    "theme": "adventure"
  },
  {
    "word": "ROCKET",
    "taboo": [
      "Space",
      "Blast",
      "Fly",
      "Stars"
    ],
    "theme": "adventure"
  },
  {
    "word": "ALIEN",
    "taboo": [
      "Space",
      "Green",
      "UFO",
      "Mars"
    ],
    "theme": "adventure"
  },
  {
    "word": "SUBMARINE",
    "taboo": [
      "Ocean",
      "Underwater",
      "Yellow",
      "Boat"
    ],
    "theme": "adventure"
  },
  {
    "word": "SPACESHIP",
    "taboo": [
      "Fly",
      "Stars",
      "Rocket",
      "Astronaut"
    ],
    "theme": "adventure"
  },
  {
    "word": "GENIE",
    "taboo": [
      "Lamp",
      "Wish",
      "Magic",
      "Rub"
    ],
    "theme": "adventure"
  },
  {
    "word": "KNIGHT",
    "taboo": [
      "Armor",
      "Sword",
      "Castle",
      "Horse"
    ],
    "theme": "adventure"
  },
  {
    "word": "FAIRY",
    "taboo": [
      "Wings",
      "Magic",
      "Wand",
      "Tooth"
    ],
    "theme": "adventure"
  },
  {
    "word": "MUMMY",
    "taboo": [
      "Egypt",
      "Wrap",
      "Bandage",
      "Tomb"
    ],
    "theme": "adventure"
  },
  {
    "word": "COMPASS",
    "taboo": [
      "North",
      "Direction",
      "Map",
      "Lost"
    ],
    "theme": "adventure"
  },
  {
    "word": "PLANET",
    "taboo": [
      "Earth",
      "Mars",
      "Space",
      "Orbit"
    ],
    "theme": "adventure"
  },
  {
    "word": "TREE FORT",
    "taboo": [
      "Climb",
      "Secret",
      "Clubhouse",
      "Wood"
    ],
    "theme": "adventure"
  },
  {
    "word": "JETPACK",
    "taboo": [
      "Fly",
      "Back",
      "Rocket",
      "Air"
    ],
    "theme": "adventure"
  },
  {
    "word": "TIME MACHINE",
    "taboo": [
      "Past",
      "Future",
      "Clock",
      "Travel"
    ],
    "theme": "adventure"
  },
  {
    "word": "CROWN",
    "taboo": [
      "King",
      "Queen",
      "Head",
      "Gold"
    ],
    "theme": "adventure"
  },
  {
    "word": "TELESCOPE",
    "taboo": [
      "Stars",
      "Look",
      "Moon",
      "Sky"
    ],
    "theme": "adventure"
  },
  {
    "word": "BICYCLE",
    "taboo": [
      "Wheels",
      "Ride",
      "Pedal",
      "Helmet"
    ],
    "theme": "everyday"
  },
  {
    "word": "TOOTHBRUSH",
    "taboo": [
      "Teeth",
      "Paste",
      "Clean",
      "Mouth"
    ],
    "theme": "everyday"
  },
  {
    "word": "TRAMPOLINE",
    "taboo": [
      "Jump",
      "Bounce",
      "High",
      "Backyard"
    ],
    "theme": "everyday"
  },
  {
    "word": "BACKPACK",
    "taboo": [
      "School",
      "Bag",
      "Books",
      "Shoulders"
    ],
    "theme": "everyday"
  },
  {
    "word": "UMBRELLA",
    "taboo": [
      "Rain",
      "Wet",
      "Open",
      "Sky"
    ],
    "theme": "everyday"
  },
  {
    "word": "PAJAMAS",
    "taboo": [
      "Sleep",
      "Bed",
      "Night",
      "Wear"
    ],
    "theme": "everyday"
  },
  {
    "word": "SNOWMAN",
    "taboo": [
      "Cold",
      "Carrot",
      "Winter",
      "White"
    ],
    "theme": "everyday"
  },
  {
    "word": "GUITAR",
    "taboo": [
      "Music",
      "Strings",
      "Play",
      "Song"
    ],
    "theme": "everyday"
  },
  {
    "word": "CAMERA",
    "taboo": [
      "Picture",
      "Photo",
      "Smile",
      "Click"
    ],
    "theme": "everyday"
  },
  {
    "word": "SOCCER BALL",
    "taboo": [
      "Kick",
      "Goal",
      "Black",
      "White"
    ],
    "theme": "everyday"
  },
  {
    "word": "PILLOW",
    "taboo": [
      "Bed",
      "Soft",
      "Head",
      "Sleep"
    ],
    "theme": "everyday"
  },
  {
    "word": "FIRE TRUCK",
    "taboo": [
      "Red",
      "Siren",
      "Water",
      "Hose"
    ],
    "theme": "everyday"
  },
  {
    "word": "SUNGLASSES",
    "taboo": [
      "Eyes",
      "Sun",
      "Bright",
      "Wear"
    ],
    "theme": "everyday"
  },
  {
    "word": "BALLOON",
    "taboo": [
      "Float",
      "Air",
      "Pop",
      "Party"
    ],
    "theme": "everyday"
  },
  {
    "word": "SWING",
    "taboo": [
      "Park",
      "Push",
      "High",
      "Chain"
    ],
    "theme": "everyday"
  },
  {
    "word": "TELEPHONE",
    "taboo": [
      "Call",
      "Talk",
      "Ring",
      "Number"
    ],
    "theme": "everyday"
  },
  {
    "word": "FLASHLIGHT",
    "taboo": [
      "Dark",
      "Light",
      "Battery",
      "Shine"
    ],
    "theme": "everyday"
  },
  {
    "word": "ROLLERCOASTER",
    "taboo": [
      "Ride",
      "Fast",
      "Park",
      "Track"
    ],
    "theme": "everyday"
  },
  {
    "word": "SCOOTER",
    "taboo": [
      "Wheels",
      "Push",
      "Handlebars",
      "Ride"
    ],
    "theme": "everyday"
  },
  {
    "word": "BLANKET",
    "taboo": [
      "Warm",
      "Bed",
      "Soft",
      "Cover"
    ],
    "theme": "everyday"
  },
  {
    "word": "BUBBLE BATH",
    "taboo": [
      "Tub",
      "Soap",
      "Water",
      "Clean"
    ],
    "theme": "everyday"
  },
  {
    "word": "LEGO",
    "taboo": [
      "Bricks",
      "Build",
      "Blocks",
      "Toy"
    ],
    "theme": "everyday"
  },
  {
    "word": "LUNCHBOX",
    "taboo": [
      "School",
      "Food",
      "Sandwich",
      "Bag"
    ],
    "theme": "everyday"
  },
  {
    "word": "SNEAKERS",
    "taboo": [
      "Shoes",
      "Run",
      "Feet",
      "Laces"
    ],
    "theme": "everyday"
  },
  {
    "word": "CLOCK",
    "taboo": [
      "Time",
      "Hands",
      "Tick",
      "Hour"
    ],
    "theme": "everyday"
  },
  {
    "word": "MIRROR",
    "taboo": [
      "Look",
      "Reflection",
      "Glass",
      "Face"
    ],
    "theme": "everyday"
  },
  {
    "word": "KEY",
    "taboo": [
      "Lock",
      "Door",
      "Open",
      "Metal"
    ],
    "theme": "everyday"
  },
  {
    "word": "BOOK",
    "taboo": [
      "Read",
      "Pages",
      "Story",
      "Library"
    ],
    "theme": "everyday"
  },
  {
    "word": "STROLLER",
    "taboo": [
      "Baby",
      "Push",
      "Wheels",
      "Walk"
    ],
    "theme": "everyday"
  },
  {
    "word": "SLIDE",
    "taboo": [
      "Playground",
      "Climb",
      "Park",
      "Down"
    ],
    "theme": "everyday"
  },
  {
    "word": "BASKETBALL",
    "taboo": [
      "Hoop",
      "Dribble",
      "Orange",
      "Bounce"
    ],
    "theme": "sports"
  },
  {
    "word": "SWIMMING",
    "taboo": [
      "Pool",
      "Water",
      "Splash",
      "Goggles"
    ],
    "theme": "sports"
  },
  {
    "word": "HIDE AND SEEK",
    "taboo": [
      "Count",
      "Find",
      "Tree",
      "Quiet"
    ],
    "theme": "sports"
  },
  {
    "word": "BOWLING",
    "taboo": [
      "Pins",
      "Ball",
      "Strike",
      "Alley"
    ],
    "theme": "sports"
  },
  {
    "word": "SKATEBOARD",
    "taboo": [
      "Wheels",
      "Ride",
      "Board",
      "Tricks"
    ],
    "theme": "sports"
  },
  {
    "word": "HOPSCOTCH",
    "taboo": [
      "Jump",
      "Chalk",
      "Squares",
      "Sidewalk"
    ],
    "theme": "sports"
  },
  {
    "word": "BASEBALL",
    "taboo": [
      "Bat",
      "Hit",
      "Home Run",
      "Glove"
    ],
    "theme": "sports"
  },
  {
    "word": "ICE SKATING",
    "taboo": [
      "Cold",
      "Rink",
      "Slip",
      "Blades"
    ],
    "theme": "sports"
  },
  {
    "word": "JUMP ROPE",
    "taboo": [
      "Skip",
      "String",
      "Hop",
      "Spin"
    ],
    "theme": "sports"
  },
  {
    "word": "VIDEO GAME",
    "taboo": [
      "Controller",
      "Screen",
      "Play",
      "Level"
    ],
    "theme": "sports"
  },
  {
    "word": "TAG",
    "taboo": [
      "Run",
      "It",
      "Chase",
      "Touch"
    ],
    "theme": "sports"
  },
  {
    "word": "GYMNASTICS",
    "taboo": [
      "Flip",
      "Cartwheel",
      "Mat",
      "Balance"
    ],
    "theme": "sports"
  },
  {
    "word": "TENNIS",
    "taboo": [
      "Racket",
      "Net",
      "Yellow",
      "Hit"
    ],
    "theme": "sports"
  },
  {
    "word": "SURFING",
    "taboo": [
      "Wave",
      "Ocean",
      "Board",
      "Stand"
    ],
    "theme": "sports"
  },
  {
    "word": "CHESS",
    "taboo": [
      "King",
      "Queen",
      "Board",
      "Black"
    ],
    "theme": "sports"
  },
  {
    "word": "SLEDDING",
    "taboo": [
      "Snow",
      "Hill",
      "Winter",
      "Slide"
    ],
    "theme": "sports"
  },
  {
    "word": "FOOTBALL",
    "taboo": [
      "Touchdown",
      "Helmet",
      "Throw",
      "Field"
    ],
    "theme": "sports"
  },
  {
    "word": "GOLF",
    "taboo": [
      "Club",
      "Hole",
      "Green",
      "Put"
    ],
    "theme": "sports"
  },
  {
    "word": "VOLLEYBALL",
    "taboo": [
      "Net",
      "Hit",
      "Beach",
      "Bump"
    ],
    "theme": "sports"
  },
  {
    "word": "HOCKEY",
    "taboo": [
      "Puck",
      "Stick",
      "Ice",
      "Goal"
    ],
    "theme": "sports"
  },
  {
    "word": "KARATE",
    "taboo": [
      "Belt",
      "Kick",
      "Chop",
      "Martial Arts"
    ],
    "theme": "sports"
  },
  {
    "word": "ROLLER SKATES",
    "taboo": [
      "Wheels",
      "Shoes",
      "Rink",
      "Roll"
    ],
    "theme": "sports"
  },
  {
    "word": "MINI GOLF",
    "taboo": [
      "Putter",
      "Windmill",
      "Hole",
      "Ball"
    ],
    "theme": "sports"
  },
  {
    "word": "TUG OF WAR",
    "taboo": [
      "Rope",
      "Pull",
      "Team",
      "Win"
    ],
    "theme": "sports"
  },
  {
    "word": "DODGEBALL",
    "taboo": [
      "Throw",
      "Hit",
      "Gym",
      "Duck"
    ],
    "theme": "sports"
  },
  {
    "word": "CHECKERS",
    "taboo": [
      "Red",
      "Black",
      "Board",
      "Jump"
    ],
    "theme": "sports"
  },
  {
    "word": "BINGO",
    "taboo": [
      "Numbers",
      "Card",
      "Free",
      "Win"
    ],
    "theme": "sports"
  },
  {
    "word": "PUZZLE",
    "taboo": [
      "Pieces",
      "Fit",
      "Picture",
      "Box"
    ],
    "theme": "sports"
  },
  {
    "word": "FRISBEE",
    "taboo": [
      "Throw",
      "Catch",
      "Plastic",
      "Disc"
    ],
    "theme": "sports"
  },
  {
    "word": "HULA HOOP",
    "taboo": [
      "Waist",
      "Spin",
      "Circle",
      "Plastic"
    ],
    "theme": "sports"
  },
  {
    "word": "THUNDERSTORM",
    "taboo": [
      "Lightning",
      "Rain",
      "Loud",
      "Clouds"
    ],
    "theme": "nature"
  },
  {
    "word": "OCEAN",
    "taboo": [
      "Water",
      "Waves",
      "Fish",
      "Salt"
    ],
    "theme": "nature"
  },
  {
    "word": "MOUNTAIN",
    "taboo": [
      "High",
      "Climb",
      "Peak",
      "Snow"
    ],
    "theme": "nature"
  },
  {
    "word": "WATERFALL",
    "taboo": [
      "Splash",
      "River",
      "Drop",
      "Rocks"
    ],
    "theme": "nature"
  },
  {
    "word": "SNOWFLAKE",
    "taboo": [
      "Winter",
      "White",
      "Cold",
      "Fall"
    ],
    "theme": "nature"
  },
  {
    "word": "TORNADO",
    "taboo": [
      "Spin",
      "Wind",
      "Storm",
      "Twister"
    ],
    "theme": "nature"
  },
  {
    "word": "BEACH",
    "taboo": [
      "Sand",
      "Ocean",
      "Sun",
      "Towel"
    ],
    "theme": "nature"
  },
  {
    "word": "SUNSET",
    "taboo": [
      "Sky",
      "Orange",
      "Night",
      "Sun"
    ],
    "theme": "nature"
  },
  {
    "word": "FLOWER",
    "taboo": [
      "Petals",
      "Garden",
      "Smell",
      "Bee"
    ],
    "theme": "nature"
  },
  {
    "word": "TREEHOUSE",
    "taboo": [
      "Climb",
      "Wood",
      "Backyard",
      "Branch"
    ],
    "theme": "nature"
  },
  {
    "word": "DESERT",
    "taboo": [
      "Sand",
      "Hot",
      "Dry",
      "Camel"
    ],
    "theme": "nature"
  },
  {
    "word": "CLOUD",
    "taboo": [
      "Sky",
      "White",
      "Fluffy",
      "Rain"
    ],
    "theme": "nature"
  },
  {
    "word": "STARFISH",
    "taboo": [
      "Ocean",
      "Five",
      "Sand",
      "Shape"
    ],
    "theme": "nature"
  },
  {
    "word": "CACTUS",
    "taboo": [
      "Prickly",
      "Desert",
      "Green",
      "Sharp"
    ],
    "theme": "nature"
  },
  {
    "word": "FOREST",
    "taboo": [
      "Trees",
      "Woods",
      "Animals",
      "Leaves"
    ],
    "theme": "nature"
  },
  {
    "word": "LIGHTNING",
    "taboo": [
      "Flash",
      "Storm",
      "Thunder",
      "Bolt"
    ],
    "theme": "nature"
  },
  {
    "word": "RIVER",
    "taboo": [
      "Water",
      "Flow",
      "Boat",
      "Stream"
    ],
    "theme": "nature"
  },
  {
    "word": "ISLAND",
    "taboo": [
      "Ocean",
      "Water",
      "Sand",
      "Palm"
    ],
    "theme": "nature"
  },
  {
    "word": "CAVE",
    "taboo": [
      "Dark",
      "Bat",
      "Rock",
      "Underground"
    ],
    "theme": "nature"
  },
  {
    "word": "ACORN",
    "taboo": [
      "Squirrel",
      "Oak",
      "Tree",
      "Nut"
    ],
    "theme": "nature"
  },
  {
    "word": "SUNSHINE",
    "taboo": [
      "Bright",
      "Yellow",
      "Warm",
      "Day"
    ],
    "theme": "nature"
  },
  {
    "word": "PINECONE",
    "taboo": [
      "Tree",
      "Seeds",
      "Forest",
      "Brown"
    ],
    "theme": "nature"
  },
  {
    "word": "MUD PUDDLE",
    "taboo": [
      "Dirt",
      "Rain",
      "Splash",
      "Boots"
    ],
    "theme": "nature"
  },
  {
    "word": "SEASHELL",
    "taboo": [
      "Beach",
      "Ocean",
      "Sand",
      "Snail"
    ],
    "theme": "nature"
  },
  {
    "word": "CAMPFIRE",
    "taboo": [
      "Wood",
      "Smoke",
      "Hot",
      "Roast"
    ],
    "theme": "nature"
  },
  {
    "word": "LEAF",
    "taboo": [
      "Tree",
      "Green",
      "Fall",
      "Branch"
    ],
    "theme": "nature"
  },
  {
    "word": "WIND",
    "taboo": [
      "Blow",
      "Air",
      "Breeze",
      "Kite"
    ],
    "theme": "nature"
  },
  {
    "word": "ICEBERG",
    "taboo": [
      "Cold",
      "Ocean",
      "Titanic",
      "Float"
    ],
    "theme": "nature"
  },
  {
    "word": "GARDEN",
    "taboo": [
      "Plants",
      "Dirt",
      "Grow",
      "Flowers"
    ],
    "theme": "nature"
  },
  {
    "word": "AURORA",
    "taboo": [
      "Lights",
      "Sky",
      "North",
      "Colors"
    ],
    "theme": "nature"
  },
  {
    "word": "FIREFIGHTER",
    "taboo": [
      "Hose",
      "Red",
      "Truck",
      "Save"
    ],
    "theme": "arts"
  },
  {
    "word": "DOCTOR",
    "taboo": [
      "Sick",
      "Hospital",
      "Medicine",
      "Checkup"
    ],
    "theme": "arts"
  },
  {
    "word": "TEACHER",
    "taboo": [
      "School",
      "Class",
      "Learn",
      "Desk"
    ],
    "theme": "arts"
  },
  {
    "word": "CHEF",
    "taboo": [
      "Cook",
      "Kitchen",
      "Food",
      "Hat"
    ],
    "theme": "arts"
  },
  {
    "word": "MAGICIAN",
    "taboo": [
      "Trick",
      "Hat",
      "Rabbit",
      "Wand"
    ],
    "theme": "arts"
  },
  {
    "word": "DRUMMER",
    "taboo": [
      "Beat",
      "Sticks",
      "Loud",
      "Band"
    ],
    "theme": "arts"
  },
  {
    "word": "PIANO",
    "taboo": [
      "Keys",
      "Black",
      "White",
      "Music"
    ],
    "theme": "arts"
  },
  {
    "word": "CRAYON",
    "taboo": [
      "Color",
      "Draw",
      "Wax",
      "Box"
    ],
    "theme": "arts"
  },
  {
    "word": "SCISSORS",
    "taboo": [
      "Cut",
      "Paper",
      "Sharp",
      "Craft"
    ],
    "theme": "arts"
  },
  {
    "word": "SCIENTIST",
    "taboo": [
      "Lab",
      "Experiment",
      "Coat",
      "Test"
    ],
    "theme": "arts"
  },
  {
    "word": "PAINTER",
    "taboo": [
      "Brush",
      "Canvas",
      "Art",
      "Color"
    ],
    "theme": "arts"
  },
  {
    "word": "VET",
    "taboo": [
      "Animal",
      "Doctor",
      "Pet",
      "Dog"
    ],
    "theme": "arts"
  },
  {
    "word": "POLICE OFFICER",
    "taboo": [
      "Badge",
      "Siren",
      "Car",
      "Law"
    ],
    "theme": "arts"
  },
  {
    "word": "DANCER",
    "taboo": [
      "Music",
      "Move",
      "Ballet",
      "Stage"
    ],
    "theme": "arts"
  },
  {
    "word": "FARMER",
    "taboo": [
      "Tractor",
      "Barn",
      "Cows",
      "Grow"
    ],
    "theme": "arts"
  },
  {
    "word": "SINGER",
    "taboo": [
      "Microphone",
      "Song",
      "Voice",
      "Music"
    ],
    "theme": "arts"
  },
  {
    "word": "BAKER",
    "taboo": [
      "Bread",
      "Cake",
      "Oven",
      "Flour"
    ],
    "theme": "arts"
  },
  {
    "word": "PILOT",
    "taboo": [
      "Airplane",
      "Fly",
      "Sky",
      "Cockpit"
    ],
    "theme": "arts"
  },
  {
    "word": "DENTIST",
    "taboo": [
      "Teeth",
      "Brush",
      "Cavity",
      "Smile"
    ],
    "theme": "arts"
  },
  {
    "word": "CLOWN",
    "taboo": [
      "Circus",
      "Funny",
      "Nose",
      "Wig"
    ],
    "theme": "arts"
  },
  {
    "word": "VIOLIN",
    "taboo": [
      "Strings",
      "Bow",
      "Music",
      "Chin"
    ],
    "theme": "arts"
  },
  {
    "word": "TRUMPET",
    "taboo": [
      "Brass",
      "Horn",
      "Blow",
      "Band"
    ],
    "theme": "arts"
  },
  {
    "word": "PHOTOGRAPHER",
    "taboo": [
      "Camera",
      "Picture",
      "Smile",
      "Lens"
    ],
    "theme": "arts"
  },
  {
    "word": "BUILDER",
    "taboo": [
      "Hammer",
      "House",
      "Wood",
      "Hard Hat"
    ],
    "theme": "arts"
  },
  {
    "word": "GLUE STICK",
    "taboo": [
      "Paper",
      "Sticky",
      "Craft",
      "Paste"
    ],
    "theme": "arts"
  },
  {
    "word": "ORIGAMI",
    "taboo": [
      "Paper",
      "Fold",
      "Crane",
      "Japan"
    ],
    "theme": "arts"
  },
  {
    "word": "PUPPET",
    "taboo": [
      "Hand",
      "Strings",
      "Show",
      "Sock"
    ],
    "theme": "arts"
  },
  {
    "word": "LIBRARIAN",
    "taboo": [
      "Books",
      "Quiet",
      "Read",
      "Shelf"
    ],
    "theme": "arts"
  },
  {
    "word": "LIFEGUARD",
    "taboo": [
      "Pool",
      "Beach",
      "Whistle",
      "Swim"
    ],
    "theme": "arts"
  },
  {
    "word": "CHALK",
    "taboo": [
      "Sidewalk",
      "Board",
      "Draw",
      "Dust"
    ],
    "theme": "arts"
  },
  {
    "word": "HALLOWEEN",
    "taboo": [
      "Candy",
      "Costume",
      "Pumpkin",
      "Spooky"
    ],
    "theme": "party"
  },
  {
    "word": "FIREWORKS",
    "taboo": [
      "Sky",
      "Boom",
      "Colors",
      "Night"
    ],
    "theme": "party"
  },
  {
    "word": "PRESENT",
    "taboo": [
      "Gift",
      "Wrap",
      "Bow",
      "Birthday"
    ],
    "theme": "party"
  },
  {
    "word": "PINATA",
    "taboo": [
      "Candy",
      "Hit",
      "Stick",
      "Blindfold"
    ],
    "theme": "party"
  },
  {
    "word": "PARTY HAT",
    "taboo": [
      "Cone",
      "Head",
      "Birthday",
      "Strap"
    ],
    "theme": "party"
  },
  {
    "word": "SANTA CLAUS",
    "taboo": [
      "Christmas",
      "Sleigh",
      "Beard",
      "Red"
    ],
    "theme": "party"
  },
  {
    "word": "PUMPKIN",
    "taboo": [
      "Orange",
      "Carve",
      "Halloween",
      "Pie"
    ],
    "theme": "party"
  },
  {
    "word": "CONFETTI",
    "taboo": [
      "Paper",
      "Throw",
      "Party",
      "Colors"
    ],
    "theme": "party"
  },
  {
    "word": "COSTUME",
    "taboo": [
      "Dress Up",
      "Mask",
      "Halloween",
      "Pretend"
    ],
    "theme": "party"
  },
  {
    "word": "CANDLE",
    "taboo": [
      "Blow",
      "Cake",
      "Flame",
      "Wish"
    ],
    "theme": "party"
  },
  {
    "word": "PARADE",
    "taboo": [
      "March",
      "Floats",
      "Street",
      "Band"
    ],
    "theme": "party"
  },
  {
    "word": "THANKSGIVING",
    "taboo": [
      "Turkey",
      "Eat",
      "Family",
      "Pie"
    ],
    "theme": "party"
  },
  {
    "word": "EASTER EGG",
    "taboo": [
      "Hunt",
      "Bunny",
      "Basket",
      "Hide"
    ],
    "theme": "party"
  },
  {
    "word": "SLEEP OVER",
    "taboo": [
      "Pajamas",
      "Friends",
      "Pillow",
      "Night"
    ],
    "theme": "party"
  },
  {
    "word": "MAGIC TRICK",
    "taboo": [
      "Card",
      "Disappear",
      "Show",
      "Surprise"
    ],
    "theme": "party"
  },
  {
    "word": "BOUNCE HOUSE",
    "taboo": [
      "Jump",
      "Air",
      "Party",
      "Inflatable"
    ],
    "theme": "party"
  },
  {
    "word": "VALENTINE",
    "taboo": [
      "Heart",
      "Love",
      "Card",
      "Pink"
    ],
    "theme": "party"
  },
  {
    "word": "SNOWGLOBE",
    "taboo": [
      "Shake",
      "Winter",
      "Glass",
      "White"
    ],
    "theme": "party"
  },
  {
    "word": "REINDEER",
    "taboo": [
      "Rudolph",
      "Sleigh",
      "Antlers",
      "Santa"
    ],
    "theme": "party"
  },
  {
    "word": "TRICK OR TREAT",
    "taboo": [
      "Candy",
      "Door",
      "Halloween",
      "Bag"
    ],
    "theme": "party"
  },
  {
    "word": "MUSICAL CHAIRS",
    "taboo": [
      "Sit",
      "Music",
      "Stop",
      "Game"
    ],
    "theme": "party"
  },
  {
    "word": "FACE PAINT",
    "taboo": [
      "Brush",
      "Tiger",
      "Cheek",
      "Color"
    ],
    "theme": "party"
  },
  {
    "word": "SPARKLER",
    "taboo": [
      "Fire",
      "Hold",
      "July",
      "Light"
    ],
    "theme": "party"
  },
  {
    "word": "GINGERBREAD",
    "taboo": [
      "House",
      "Cookie",
      "Candy",
      "Christmas"
    ],
    "theme": "party"
  },
  {
    "word": "STREAMER",
    "taboo": [
      "Paper",
      "Hang",
      "Decorate",
      "Ribbon"
    ],
    "theme": "party"
  },
  {
    "word": "INVITATION",
    "taboo": [
      "Card",
      "Come",
      "Party",
      "Date"
    ],
    "theme": "party"
  },
  {
    "word": "GOODY BAG",
    "taboo": [
      "Favor",
      "Toys",
      "Candy",
      "Take Home"
    ],
    "theme": "party"
  },
  {
    "word": "NEW YEAR",
    "taboo": [
      "Midnight",
      "Countdown",
      "Ball",
      "January"
    ],
    "theme": "party"
  },
  {
    "word": "CARNIVAL",
    "taboo": [
      "Rides",
      "Games",
      "Tickets",
      "Popcorn"
    ],
    "theme": "party"
  },
  {
    "word": "BIRTHDAY SONG",
    "taboo": [
      "Sing",
      "Happy",
      "Cake",
      "Wish"
    ],
    "theme": "party"
  },
  {
    "word": "TIGER",
    "taboo": [
      "Stripes",
      "Orange",
      "Roar",
      "Cat"
    ],
    "theme": "animals"
  },
  {
    "word": "BEAR",
    "taboo": [
      "Grizzly",
      "Honey",
      "Cave",
      "Fur"
    ],
    "theme": "animals"
  },
  {
    "word": "WOLF",
    "taboo": [
      "Howl",
      "Pack",
      "Moon",
      "Dog"
    ],
    "theme": "animals"
  },
  {
    "word": "FOX",
    "taboo": [
      "Red",
      "Clever",
      "Tail",
      "Sly"
    ],
    "theme": "animals"
  },
  {
    "word": "DEER",
    "taboo": [
      "Antlers",
      "Forest",
      "Bambi",
      "Jump"
    ],
    "theme": "animals"
  },
  {
    "word": "MOOSE",
    "taboo": [
      "Antlers",
      "Big",
      "Canada",
      "Forest"
    ],
    "theme": "animals"
  },
  {
    "word": "HIPPO",
    "taboo": [
      "Water",
      "Big",
      "Mouth",
      "Africa"
    ],
    "theme": "animals"
  },
  {
    "word": "RHINO",
    "taboo": [
      "Horn",
      "Gray",
      "Charge",
      "Heavy"
    ],
    "theme": "animals"
  },
  {
    "word": "CAMEL",
    "taboo": [
      "Hump",
      "Desert",
      "Sand",
      "Water"
    ],
    "theme": "animals"
  },
  {
    "word": "LLAMA",
    "taboo": [
      "Spit",
      "Wool",
      "Peru",
      "Neck"
    ],
    "theme": "animals"
  },
  {
    "word": "SLOTH",
    "taboo": [
      "Slow",
      "Hang",
      "Tree",
      "Sleep"
    ],
    "theme": "animals"
  },
  {
    "word": "OTTER",
    "taboo": [
      "River",
      "Swim",
      "Hold Hands",
      "Play"
    ],
    "theme": "animals"
  },
  {
    "word": "BEAVER",
    "taboo": [
      "Dam",
      "Teeth",
      "Wood",
      "Tail"
    ],
    "theme": "animals"
  },
  {
    "word": "RACCOON",
    "taboo": [
      "Mask",
      "Trash",
      "Night",
      "Bandit"
    ],
    "theme": "animals"
  },
  {
    "word": "SKUNK",
    "taboo": [
      "Smell",
      "Stink",
      "Black",
      "White"
    ],
    "theme": "animals"
  },
  {
    "word": "PORCUPINE",
    "taboo": [
      "Quills",
      "Sharp",
      "Poke",
      "Forest"
    ],
    "theme": "animals"
  },
  {
    "word": "BAT",
    "taboo": [
      "Cave",
      "Night",
      "Wings",
      "Vampire"
    ],
    "theme": "animals"
  },
  {
    "word": "EAGLE",
    "taboo": [
      "Bald",
      "Fly",
      "Bird",
      "America"
    ],
    "theme": "animals"
  },
  {
    "word": "HAWK",
    "taboo": [
      "Bird",
      "Fly",
      "Eyes",
      "Hunt"
    ],
    "theme": "animals"
  },
  {
    "word": "DUCK",
    "taboo": [
      "Quack",
      "Pond",
      "Water",
      "Feathers"
    ],
    "theme": "animals"
  },
  {
    "word": "GOOSE",
    "taboo": [
      "Honk",
      "Feathers",
      "Chase",
      "Pond"
    ],
    "theme": "animals"
  },
  {
    "word": "SWAN",
    "taboo": [
      "White",
      "Graceful",
      "Lake",
      "Neck"
    ],
    "theme": "animals"
  },
  {
    "word": "CHICKEN",
    "taboo": [
      "Egg",
      "Cluck",
      "Farm",
      "Feather"
    ],
    "theme": "animals"
  },
  {
    "word": "ROOSTER",
    "taboo": [
      "Morning",
      "Crow",
      "Farm",
      "Comb"
    ],
    "theme": "animals"
  },
  {
    "word": "COW",
    "taboo": [
      "Moo",
      "Milk",
      "Farm",
      "Spots"
    ],
    "theme": "animals"
  },
  {
    "word": "PIG",
    "taboo": [
      "Oink",
      "Mud",
      "Pink",
      "Bacon"
    ],
    "theme": "animals"
  },
  {
    "word": "SHEEP",
    "taboo": [
      "Wool",
      "Baa",
      "Fluffy",
      "Lamb"
    ],
    "theme": "animals"
  },
  {
    "word": "GOAT",
    "taboo": [
      "Horns",
      "Beard",
      "Mountain",
      "Cheese"
    ],
    "theme": "animals"
  },
  {
    "word": "HORSE",
    "taboo": [
      "Ride",
      "Saddle",
      "Gallop",
      "Neigh"
    ],
    "theme": "animals"
  },
  {
    "word": "DONKEY",
    "taboo": [
      "Ears",
      "Stubborn",
      "Gray",
      "Hee-Haw"
    ],
    "theme": "animals"
  },
  {
    "word": "MOUSE",
    "taboo": [
      "Cheese",
      "Small",
      "Squeak",
      "Trap"
    ],
    "theme": "animals"
  },
  {
    "word": "HAMSTER",
    "taboo": [
      "Wheel",
      "Cheeks",
      "Pet",
      "Cage"
    ],
    "theme": "animals"
  },
  {
    "word": "GUINEA PIG",
    "taboo": [
      "Pet",
      "Squeak",
      "Furry",
      "Cage"
    ],
    "theme": "animals"
  },
  {
    "word": "FERRET",
    "taboo": [
      "Long",
      "Pet",
      "Tube",
      "Tunnel"
    ],
    "theme": "animals"
  },
  {
    "word": "GOLDFISH",
    "taboo": [
      "Bowl",
      "Orange",
      "Pet",
      "Swim"
    ],
    "theme": "animals"
  },
  {
    "word": "SEAHORSE",
    "taboo": [
      "Ocean",
      "Tail",
      "Small",
      "Horse"
    ],
    "theme": "animals"
  },
  {
    "word": "JELLYFISH",
    "taboo": [
      "Sting",
      "Ocean",
      "Clear",
      "Tentacles"
    ],
    "theme": "animals"
  },
  {
    "word": "LOBSTER",
    "taboo": [
      "Red",
      "Claws",
      "Ocean",
      "Dinner"
    ],
    "theme": "animals"
  },
  {
    "word": "SHRIMP",
    "taboo": [
      "Small",
      "Pink",
      "Ocean",
      "Seafood"
    ],
    "theme": "animals"
  },
  {
    "word": "SEA TURTLE",
    "taboo": [
      "Shell",
      "Ocean",
      "Beach",
      "Eggs"
    ],
    "theme": "animals"
  },
  {
    "word": "SEAL",
    "taboo": [
      "Bark",
      "Clap",
      "Ocean",
      "Fish"
    ],
    "theme": "animals"
  },
  {
    "word": "WALRUS",
    "taboo": [
      "Tusks",
      "Whiskers",
      "Ice",
      "Fat"
    ],
    "theme": "animals"
  },
  {
    "word": "POLAR BEAR",
    "taboo": [
      "White",
      "Arctic",
      "Ice",
      "Cold"
    ],
    "theme": "animals"
  },
  {
    "word": "REINDEER CARIBOU",
    "taboo": [
      "Antlers",
      "Snow",
      "Herd",
      "North"
    ],
    "theme": "animals"
  },
  {
    "word": "PUFFIN",
    "taboo": [
      "Beak",
      "Bird",
      "Black",
      "White"
    ],
    "theme": "animals"
  },
  {
    "word": "PELICAN",
    "taboo": [
      "Beak",
      "Fish",
      "Scoop",
      "Bird"
    ],
    "theme": "animals"
  },
  {
    "word": "TOUCAN",
    "taboo": [
      "Beak",
      "Colorful",
      "Jungle",
      "Bird"
    ],
    "theme": "animals"
  },
  {
    "word": "HUMMINGBIRD",
    "taboo": [
      "Tiny",
      "Wings",
      "Fast",
      "Flower"
    ],
    "theme": "animals"
  },
  {
    "word": "WOODPECKER",
    "taboo": [
      "Tree",
      "Tap",
      "Beak",
      "Hole"
    ],
    "theme": "animals"
  },
  {
    "word": "PIGEON",
    "taboo": [
      "City",
      "Park",
      "Bird",
      "Gray"
    ],
    "theme": "animals"
  },
  {
    "word": "CROW",
    "taboo": [
      "Black",
      "Caw",
      "Bird",
      "Smart"
    ],
    "theme": "animals"
  },
  {
    "word": "SPARROW",
    "taboo": [
      "Small",
      "Brown",
      "Bird",
      "Chirp"
    ],
    "theme": "animals"
  },
  {
    "word": "OSTRICH",
    "taboo": [
      "Tall",
      "Run",
      "Egg",
      "Bird"
    ],
    "theme": "animals"
  },
  {
    "word": "EMU",
    "taboo": [
      "Bird",
      "Australia",
      "Tall",
      "Run"
    ],
    "theme": "animals"
  },
  {
    "word": "CHAMELEON",
    "taboo": [
      "Color",
      "Change",
      "Lizard",
      "Tongue"
    ],
    "theme": "animals"
  },
  {
    "word": "IGUANA",
    "taboo": [
      "Green",
      "Lizard",
      "Tail",
      "Pet"
    ],
    "theme": "animals"
  },
  {
    "word": "GECKO",
    "taboo": [
      "Lizard",
      "Wall",
      "Stick",
      "Tail"
    ],
    "theme": "animals"
  },
  {
    "word": "CROCODILE",
    "taboo": [
      "Teeth",
      "Swamp",
      "Green",
      "Snap"
    ],
    "theme": "animals"
  },
  {
    "word": "ALLIGATOR",
    "taboo": [
      "Swamp",
      "Florida",
      "Teeth",
      "Snap"
    ],
    "theme": "animals"
  },
  {
    "word": "SNAKE",
    "taboo": [
      "Slither",
      "Hiss",
      "Long",
      "No Legs"
    ],
    "theme": "animals"
  },
  {
    "word": "TOAD",
    "taboo": [
      "Warts",
      "Hop",
      "Brown",
      "Frog"
    ],
    "theme": "animals"
  },
  {
    "word": "SALAMANDER",
    "taboo": [
      "Amphibian",
      "Wet",
      "Tail",
      "Spots"
    ],
    "theme": "animals"
  },
  {
    "word": "GOLDENDOODLE",
    "taboo": [
      "Dog",
      "Curly",
      "Pet",
      "Fluffy"
    ],
    "theme": "animals"
  },
  {
    "word": "DALMATIAN",
    "taboo": [
      "Spots",
      "Firehouse",
      "Dog",
      "Black"
    ],
    "theme": "animals"
  },
  {
    "word": "CORGI",
    "taboo": [
      "Short",
      "Dog",
      "Ears",
      "Royal"
    ],
    "theme": "animals"
  },
  {
    "word": "POODLE",
    "taboo": [
      "Curly",
      "Dog",
      "Fluffy",
      "France"
    ],
    "theme": "animals"
  },
  {
    "word": "BULLDOG",
    "taboo": [
      "Wrinkles",
      "Dog",
      "Short",
      "Snort"
    ],
    "theme": "animals"
  },
  {
    "word": "CHEETAH CUB",
    "taboo": [
      "Baby",
      "Spots",
      "Fast",
      "Cat"
    ],
    "theme": "animals"
  },
  {
    "word": "LEOPARD",
    "taboo": [
      "Spots",
      "Tree",
      "Cat",
      "Africa"
    ],
    "theme": "animals"
  },
  {
    "word": "JAGUAR",
    "taboo": [
      "Jungle",
      "Spots",
      "Cat",
      "Fast"
    ],
    "theme": "animals"
  },
  {
    "word": "PANTHER",
    "taboo": [
      "Black",
      "Cat",
      "Jungle",
      "Stealth"
    ],
    "theme": "animals"
  },
  {
    "word": "HYENA",
    "taboo": [
      "Laugh",
      "Africa",
      "Pack",
      "Spots"
    ],
    "theme": "animals"
  },
  {
    "word": "MEERKAT",
    "taboo": [
      "Stand",
      "Desert",
      "Lookout",
      "Burrow"
    ],
    "theme": "animals"
  },
  {
    "word": "ARMADILLO",
    "taboo": [
      "Shell",
      "Roll",
      "Texas",
      "Armor"
    ],
    "theme": "animals"
  },
  {
    "word": "PLATYPUS",
    "taboo": [
      "Duck",
      "Bill",
      "Australia",
      "Egg"
    ],
    "theme": "animals"
  },
  {
    "word": "WOMBAT",
    "taboo": [
      "Australia",
      "Burrow",
      "Cube",
      "Marsupial"
    ],
    "theme": "animals"
  },
  {
    "word": "TASMANIAN DEVIL",
    "taboo": [
      "Spin",
      "Australia",
      "Loud",
      "Black"
    ],
    "theme": "animals"
  },
  {
    "word": "BABOON",
    "taboo": [
      "Monkey",
      "Red",
      "Africa",
      "Tail"
    ],
    "theme": "animals"
  },
  {
    "word": "GORILLA",
    "taboo": [
      "Ape",
      "Chest",
      "Strong",
      "Jungle"
    ],
    "theme": "animals"
  },
  {
    "word": "CHIMPANZEE",
    "taboo": [
      "Monkey",
      "Smart",
      "Banana",
      "Tree"
    ],
    "theme": "animals"
  },
  {
    "word": "ORANGUTAN",
    "taboo": [
      "Orange",
      "Ape",
      "Long Arms",
      "Tree"
    ],
    "theme": "animals"
  },
  {
    "word": "LEMUR",
    "taboo": [
      "Tail",
      "Stripes",
      "Madagascar",
      "Jump"
    ],
    "theme": "animals"
  },
  {
    "word": "SPIDER",
    "taboo": [
      "Eight",
      "Web",
      "Legs",
      "Creepy"
    ],
    "theme": "animals"
  },
  {
    "word": "ANT",
    "taboo": [
      "Picnic",
      "Tiny",
      "Hill",
      "Carry"
    ],
    "theme": "animals"
  },
  {
    "word": "GRASSHOPPER",
    "taboo": [
      "Green",
      "Jump",
      "Legs",
      "Bug"
    ],
    "theme": "animals"
  },
  {
    "word": "CRICKET",
    "taboo": [
      "Chirp",
      "Night",
      "Jump",
      "Bug"
    ],
    "theme": "animals"
  },
  {
    "word": "FIREFLY",
    "taboo": [
      "Glow",
      "Light",
      "Night",
      "Summer"
    ],
    "theme": "animals"
  },
  {
    "word": "DRAGONFLY",
    "taboo": [
      "Wings",
      "Pond",
      "Fly",
      "Bug"
    ],
    "theme": "animals"
  },
  {
    "word": "MOSQUITO",
    "taboo": [
      "Bite",
      "Itch",
      "Buzz",
      "Blood"
    ],
    "theme": "animals"
  },
  {
    "word": "SNAIL",
    "taboo": [
      "Shell",
      "Slow",
      "Slime",
      "Trail"
    ],
    "theme": "animals"
  },
  {
    "word": "WORM",
    "taboo": [
      "Dirt",
      "Rain",
      "Wiggle",
      "Fish"
    ],
    "theme": "animals"
  },
  {
    "word": "CATERPILLAR",
    "taboo": [
      "Butterfly",
      "Crawl",
      "Fuzzy",
      "Leaf"
    ],
    "theme": "animals"
  },
  {
    "word": "CRABBY LOBSTER",
    "taboo": [
      "Shell",
      "Pinch",
      "Sea",
      "Walk"
    ],
    "theme": "animals"
  },
  {
    "word": "MANATEE",
    "taboo": [
      "Sea Cow",
      "Florida",
      "Gentle",
      "Swim"
    ],
    "theme": "animals"
  },
  {
    "word": "NARWHAL",
    "taboo": [
      "Horn",
      "Unicorn",
      "Whale",
      "Arctic"
    ],
    "theme": "animals"
  },
  {
    "word": "CHEESE",
    "taboo": [
      "Yellow",
      "Mouse",
      "Milk",
      "Slice"
    ],
    "theme": "food"
  },
  {
    "word": "BREAD",
    "taboo": [
      "Toast",
      "Sandwich",
      "Slice",
      "Loaf"
    ],
    "theme": "food"
  },
  {
    "word": "SANDWICH",
    "taboo": [
      "Bread",
      "Lunch",
      "Meat",
      "Cheese"
    ],
    "theme": "food"
  },
  {
    "word": "HAMBURGER",
    "taboo": [
      "Beef",
      "Bun",
      "Grill",
      "Patty"
    ],
    "theme": "food"
  },
  {
    "word": "MILKSHAKE",
    "taboo": [
      "Ice Cream",
      "Straw",
      "Thick",
      "Chocolate"
    ],
    "theme": "food"
  },
  {
    "word": "BROWNIE",
    "taboo": [
      "Chocolate",
      "Square",
      "Bake",
      "Fudge"
    ],
    "theme": "food"
  },
  {
    "word": "CAKE",
    "taboo": [
      "Frosting",
      "Slice",
      "Bake",
      "Sweet"
    ],
    "theme": "food"
  },
  {
    "word": "PIE",
    "taboo": [
      "Crust",
      "Apple",
      "Pumpkin",
      "Slice"
    ],
    "theme": "food"
  },
  {
    "word": "PUDDING",
    "taboo": [
      "Spoon",
      "Chocolate",
      "Cup",
      "Soft"
    ],
    "theme": "food"
  },
  {
    "word": "JELLO",
    "taboo": [
      "Wiggle",
      "Gelatin",
      "Red",
      "Dessert"
    ],
    "theme": "food"
  },
  {
    "word": "POPSICLE",
    "taboo": [
      "Stick",
      "Frozen",
      "Summer",
      "Lick"
    ],
    "theme": "food"
  },
  {
    "word": "GUMMY BEAR",
    "taboo": [
      "Chewy",
      "Candy",
      "Sweet",
      "Colors"
    ],
    "theme": "food"
  },
  {
    "word": "LOLLIPOP",
    "taboo": [
      "Stick",
      "Suck",
      "Candy",
      "Sweet"
    ],
    "theme": "food"
  },
  {
    "word": "CHOCOLATE BAR",
    "taboo": [
      "Candy",
      "Melt",
      "Sweet",
      "Brown"
    ],
    "theme": "food"
  },
  {
    "word": "COTTON CANDY",
    "taboo": [
      "Pink",
      "Fluffy",
      "Carnival",
      "Sugar"
    ],
    "theme": "food"
  },
  {
    "word": "CARAMEL APPLE",
    "taboo": [
      "Stick",
      "Sticky",
      "Fall",
      "Sweet"
    ],
    "theme": "food"
  },
  {
    "word": "BAGEL",
    "taboo": [
      "Hole",
      "Cream Cheese",
      "Breakfast",
      "Round"
    ],
    "theme": "food"
  },
  {
    "word": "CEREAL",
    "taboo": [
      "Milk",
      "Bowl",
      "Spoon",
      "Breakfast"
    ],
    "theme": "food"
  },
  {
    "word": "OATMEAL",
    "taboo": [
      "Hot",
      "Bowl",
      "Breakfast",
      "Oats"
    ],
    "theme": "food"
  },
  {
    "word": "SCRAMBLED EGGS",
    "taboo": [
      "Yellow",
      "Pan",
      "Breakfast",
      "Chicken"
    ],
    "theme": "food"
  },
  {
    "word": "BACON",
    "taboo": [
      "Crispy",
      "Pig",
      "Breakfast",
      "Strips"
    ],
    "theme": "food"
  },
  {
    "word": "SAUSAGE",
    "taboo": [
      "Meat",
      "Breakfast",
      "Link",
      "Grill"
    ],
    "theme": "food"
  },
  {
    "word": "TOAST",
    "taboo": [
      "Bread",
      "Butter",
      "Toaster",
      "Jam"
    ],
    "theme": "food"
  },
  {
    "word": "JAM",
    "taboo": [
      "Jelly",
      "Fruit",
      "Toast",
      "Jar"
    ],
    "theme": "food"
  },
  {
    "word": "HONEY",
    "taboo": [
      "Bee",
      "Sweet",
      "Bear",
      "Sticky"
    ],
    "theme": "food"
  },
  {
    "word": "SYRUP",
    "taboo": [
      "Pancake",
      "Maple",
      "Sweet",
      "Pour"
    ],
    "theme": "food"
  },
  {
    "word": "YOGURT",
    "taboo": [
      "Spoon",
      "Cup",
      "Milk",
      "Fruit"
    ],
    "theme": "food"
  },
  {
    "word": "CHEESE STICK",
    "taboo": [
      "String",
      "Snack",
      "Lunch",
      "Peel"
    ],
    "theme": "food"
  },
  {
    "word": "CRACKERS",
    "taboo": [
      "Saltine",
      "Soup",
      "Crunchy",
      "Box"
    ],
    "theme": "food"
  },
  {
    "word": "POTATO CHIPS",
    "taboo": [
      "Crunchy",
      "Bag",
      "Salt",
      "Snack"
    ],
    "theme": "food"
  },
  {
    "word": "TORTILLA CHIPS",
    "taboo": [
      "Salsa",
      "Nachos",
      "Triangle",
      "Corn"
    ],
    "theme": "food"
  },
  {
    "word": "NACHOS",
    "taboo": [
      "Cheese",
      "Chips",
      "Jalapeno",
      "Salsa"
    ],
    "theme": "food"
  },
  {
    "word": "QUESADILLA",
    "taboo": [
      "Cheese",
      "Tortilla",
      "Fold",
      "Melt"
    ],
    "theme": "food"
  },
  {
    "word": "BURRITO",
    "taboo": [
      "Wrap",
      "Beans",
      "Rice",
      "Tortilla"
    ],
    "theme": "food"
  },
  {
    "word": "GUACAMOLE",
    "taboo": [
      "Avocado",
      "Green",
      "Dip",
      "Chips"
    ],
    "theme": "food"
  },
  {
    "word": "SALSA",
    "taboo": [
      "Tomato",
      "Spicy",
      "Chips",
      "Dip"
    ],
    "theme": "food"
  },
  {
    "word": "RICE",
    "taboo": [
      "White",
      "Bowl",
      "Grain",
      "Sushi"
    ],
    "theme": "food"
  },
  {
    "word": "SUSHI",
    "taboo": [
      "Fish",
      "Rice",
      "Roll",
      "Chopsticks"
    ],
    "theme": "food"
  },
  {
    "word": "NOODLES",
    "taboo": [
      "Soup",
      "Long",
      "Pasta",
      "Slurp"
    ],
    "theme": "food"
  },
  {
    "word": "CHICKEN SOUP",
    "taboo": [
      "Sick",
      "Bowl",
      "Hot",
      "Noodle"
    ],
    "theme": "food"
  },
  {
    "word": "TOMATO SOUP",
    "taboo": [
      "Grilled Cheese",
      "Red",
      "Bowl",
      "Hot"
    ],
    "theme": "food"
  },
  {
    "word": "GRILLED CHEESE",
    "taboo": [
      "Bread",
      "Melted",
      "Pan",
      "Sandwich"
    ],
    "theme": "food"
  },
  {
    "word": "HOT CHOCOLATE",
    "taboo": [
      "Winter",
      "Marshmallow",
      "Mug",
      "Warm"
    ],
    "theme": "food"
  },
  {
    "word": "APPLE JUICE",
    "taboo": [
      "Drink",
      "Box",
      "Sweet",
      "Fruit"
    ],
    "theme": "food"
  },
  {
    "word": "ORANGE JUICE",
    "taboo": [
      "Breakfast",
      "Drink",
      "Citrus",
      "Glass"
    ],
    "theme": "food"
  },
  {
    "word": "MILK",
    "taboo": [
      "Cow",
      "White",
      "Glass",
      "Cookies"
    ],
    "theme": "food"
  },
  {
    "word": "WATER",
    "taboo": [
      "Drink",
      "Clear",
      "Thirsty",
      "Bottle"
    ],
    "theme": "food"
  },
  {
    "word": "SODA",
    "taboo": [
      "Fizzy",
      "Can",
      "Pop",
      "Bubbles"
    ],
    "theme": "food"
  },
  {
    "word": "ROOT BEER",
    "taboo": [
      "Float",
      "Ice Cream",
      "Soda",
      "Mug"
    ],
    "theme": "food"
  },
  {
    "word": "CHERRY",
    "taboo": [
      "Red",
      "Pit",
      "Pie",
      "Stem"
    ],
    "theme": "food"
  },
  {
    "word": "BLUEBERRY",
    "taboo": [
      "Blue",
      "Small",
      "Muffin",
      "Pancake"
    ],
    "theme": "food"
  },
  {
    "word": "RASPBERRY",
    "taboo": [
      "Red",
      "Berry",
      "Tart",
      "Seed"
    ],
    "theme": "food"
  },
  {
    "word": "PEACH",
    "taboo": [
      "Fuzzy",
      "Pit",
      "Orange",
      "Fruit"
    ],
    "theme": "food"
  },
  {
    "word": "PEAR",
    "taboo": [
      "Green",
      "Fruit",
      "Tree",
      "Shape"
    ],
    "theme": "food"
  },
  {
    "word": "ORANGE",
    "taboo": [
      "Peel",
      "Citrus",
      "Juice",
      "Color"
    ],
    "theme": "food"
  },
  {
    "word": "LEMON",
    "taboo": [
      "Yellow",
      "Sour",
      "Citrus",
      "Juice"
    ],
    "theme": "food"
  },
  {
    "word": "LIME",
    "taboo": [
      "Green",
      "Sour",
      "Citrus",
      "Taco"
    ],
    "theme": "food"
  },
  {
    "word": "MANGO",
    "taboo": [
      "Tropical",
      "Orange",
      "Sweet",
      "Pit"
    ],
    "theme": "food"
  },
  {
    "word": "KIWI",
    "taboo": [
      "Fuzzy",
      "Green",
      "Seeds",
      "Fruit"
    ],
    "theme": "food"
  },
  {
    "word": "COCONUT",
    "taboo": [
      "Hard",
      "Milk",
      "Palm",
      "Tropical"
    ],
    "theme": "food"
  },
  {
    "word": "CARROT",
    "taboo": [
      "Orange",
      "Rabbit",
      "Crunch",
      "Vegetable"
    ],
    "theme": "food"
  },
  {
    "word": "BROCCOLI",
    "taboo": [
      "Green",
      "Tree",
      "Vegetable",
      "Healthy"
    ],
    "theme": "food"
  },
  {
    "word": "CORN",
    "taboo": [
      "Cob",
      "Yellow",
      "Butter",
      "Popcorn"
    ],
    "theme": "food"
  },
  {
    "word": "POTATO",
    "taboo": [
      "Mash",
      "Fries",
      "Bake",
      "Dirt"
    ],
    "theme": "food"
  },
  {
    "word": "TOMATO",
    "taboo": [
      "Red",
      "Ketchup",
      "Sauce",
      "Garden"
    ],
    "theme": "food"
  },
  {
    "word": "CUCUMBER",
    "taboo": [
      "Green",
      "Pickle",
      "Salad",
      "Slice"
    ],
    "theme": "food"
  },
  {
    "word": "PICKLE",
    "taboo": [
      "Green",
      "Sour",
      "Jar",
      "Burger"
    ],
    "theme": "food"
  },
  {
    "word": "LETTUCE",
    "taboo": [
      "Salad",
      "Green",
      "Leaf",
      "Burger"
    ],
    "theme": "food"
  },
  {
    "word": "SALAD",
    "taboo": [
      "Lettuce",
      "Bowl",
      "Dressing",
      "Healthy"
    ],
    "theme": "food"
  },
  {
    "word": "ONION",
    "taboo": [
      "Cry",
      "Layers",
      "Rings",
      "Chop"
    ],
    "theme": "food"
  },
  {
    "word": "GARLIC",
    "taboo": [
      "Vampire",
      "Smell",
      "Bread",
      "Clove"
    ],
    "theme": "food"
  },
  {
    "word": "PEAS",
    "taboo": [
      "Green",
      "Pod",
      "Small",
      "Roll"
    ],
    "theme": "food"
  },
  {
    "word": "GREEN BEANS",
    "taboo": [
      "Long",
      "Green",
      "Vegetable",
      "Snap"
    ],
    "theme": "food"
  },
  {
    "word": "MUSHROOM",
    "taboo": [
      "Pizza",
      "Fungus",
      "Cap",
      "Forest"
    ],
    "theme": "food"
  },
  {
    "word": "PUMPKIN PIE",
    "taboo": [
      "Thanksgiving",
      "Orange",
      "Whipped Cream",
      "Slice"
    ],
    "theme": "food"
  },
  {
    "word": "APPLE PIE",
    "taboo": [
      "Crust",
      "Cinnamon",
      "Bake",
      "Vanilla"
    ],
    "theme": "food"
  },
  {
    "word": "SCONES",
    "taboo": [
      "Tea",
      "Triangle",
      "Bake",
      "Jam"
    ],
    "theme": "food"
  },
  {
    "word": "CROISSANT",
    "taboo": [
      "French",
      "Flaky",
      "Crescent",
      "Butter"
    ],
    "theme": "food"
  },
  {
    "word": "PANINI",
    "taboo": [
      "Pressed",
      "Sandwich",
      "Hot",
      "Cheese"
    ],
    "theme": "food"
  },
  {
    "word": "MEATBALL",
    "taboo": [
      "Spaghetti",
      "Round",
      "Beef",
      "Sauce"
    ],
    "theme": "food"
  },
  {
    "word": "STEAK",
    "taboo": [
      "Beef",
      "Grill",
      "Knife",
      "Dinner"
    ],
    "theme": "food"
  },
  {
    "word": "ROAST CHICKEN",
    "taboo": [
      "Oven",
      "Dinner",
      "Drumstick",
      "Wing"
    ],
    "theme": "food"
  },
  {
    "word": "FISH STICKS",
    "taboo": [
      "Frozen",
      "Tartar",
      "Breaded",
      "Kids"
    ],
    "theme": "food"
  },
  {
    "word": "CORN DOG",
    "taboo": [
      "Stick",
      "Fair",
      "Mustard",
      "Hot Dog"
    ],
    "theme": "food"
  },
  {
    "word": "CHILI",
    "taboo": [
      "Beans",
      "Bowl",
      "Spicy",
      "Beef"
    ],
    "theme": "food"
  },
  {
    "word": "LASAGNA",
    "taboo": [
      "Layers",
      "Pasta",
      "Cheese",
      "Oven"
    ],
    "theme": "food"
  },
  {
    "word": "RAVIOLI",
    "taboo": [
      "Stuffed",
      "Pasta",
      "Square",
      "Sauce"
    ],
    "theme": "food"
  },
  {
    "word": "PRETZEL BITES",
    "taboo": [
      "Salt",
      "Cheese",
      "Mall",
      "Soft"
    ],
    "theme": "food"
  },
  {
    "word": "TRAIL MIX",
    "taboo": [
      "Nuts",
      "Raisins",
      "M&Ms",
      "Hike"
    ],
    "theme": "food"
  },
  {
    "word": "GRANOLA BAR",
    "taboo": [
      "Oats",
      "Snack",
      "Wrapper",
      "Honey"
    ],
    "theme": "food"
  },
  {
    "word": "FRUIT SNACKS",
    "taboo": [
      "Gummy",
      "Pouch",
      "Kids",
      "Sweet"
    ],
    "theme": "food"
  },
  {
    "word": "APPLESAUCE",
    "taboo": [
      "Cup",
      "Spoon",
      "Cinnamon",
      "Puree"
    ],
    "theme": "food"
  },
  {
    "word": "STRING CHEESE",
    "taboo": [
      "Peel",
      "White",
      "Snack",
      "Mozzarella"
    ],
    "theme": "food"
  },
  {
    "word": "ICE POP",
    "taboo": [
      "Tube",
      "Freezer",
      "Summer",
      "Plastic"
    ],
    "theme": "food"
  },
  {
    "word": "SUNDAE",
    "taboo": [
      "Ice Cream",
      "Cherry",
      "Fudge",
      "Bowl"
    ],
    "theme": "food"
  },
  {
    "word": "CAPE",
    "taboo": [
      "Superhero",
      "Back",
      "Fly",
      "Red"
    ],
    "theme": "adventure"
  },
  {
    "word": "WAND",
    "taboo": [
      "Magic",
      "Wizard",
      "Wave",
      "Fairy"
    ],
    "theme": "adventure"
  },
  {
    "word": "SPELL",
    "taboo": [
      "Magic",
      "Wizard",
      "Book",
      "Potion"
    ],
    "theme": "adventure"
  },
  {
    "word": "POTION",
    "taboo": [
      "Bottle",
      "Drink",
      "Magic",
      "Witch"
    ],
    "theme": "adventure"
  },
  {
    "word": "BROOMSTICK",
    "taboo": [
      "Witch",
      "Fly",
      "Halloween",
      "Sweep"
    ],
    "theme": "adventure"
  },
  {
    "word": "WITCH",
    "taboo": [
      "Hat",
      "Broom",
      "Green",
      "Spell"
    ],
    "theme": "adventure"
  },
  {
    "word": "VAMPIRE",
    "taboo": [
      "Fangs",
      "Blood",
      "Bat",
      "Dracula"
    ],
    "theme": "adventure"
  },
  {
    "word": "WEREWOLF",
    "taboo": [
      "Full Moon",
      "Howl",
      "Wolf",
      "Transform"
    ],
    "theme": "adventure"
  },
  {
    "word": "ZOMBIE",
    "taboo": [
      "Brains",
      "Walk",
      "Undead",
      "Scary"
    ],
    "theme": "adventure"
  },
  {
    "word": "MONSTER",
    "taboo": [
      "Scary",
      "Under Bed",
      "Roar",
      "Claws"
    ],
    "theme": "adventure"
  },
  {
    "word": "OGRE",
    "taboo": [
      "Shrek",
      "Green",
      "Swamp",
      "Big"
    ],
    "theme": "adventure"
  },
  {
    "word": "GIANT",
    "taboo": [
      "Tall",
      "Beanstalk",
      "Big",
      "Footsteps"
    ],
    "theme": "adventure"
  },
  {
    "word": "TROLL",
    "taboo": [
      "Bridge",
      "Hair",
      "Ugly",
      "Cave"
    ],
    "theme": "adventure"
  },
  {
    "word": "ELF",
    "taboo": [
      "Pointy Ears",
      "Santa",
      "Forest",
      "Small"
    ],
    "theme": "adventure"
  },
  {
    "word": "DWARF",
    "taboo": [
      "Seven",
      "Mine",
      "Beard",
      "Short"
    ],
    "theme": "adventure"
  },
  {
    "word": "KING",
    "taboo": [
      "Crown",
      "Castle",
      "Throne",
      "Royal"
    ],
    "theme": "adventure"
  },
  {
    "word": "QUEEN",
    "taboo": [
      "Crown",
      "Castle",
      "King",
      "Royal"
    ],
    "theme": "adventure"
  },
  {
    "word": "PRINCE",
    "taboo": [
      "Royal",
      "Castle",
      "Frog",
      "Horse"
    ],
    "theme": "adventure"
  },
  {
    "word": "PRINCESS",
    "taboo": [
      "Tiara",
      "Dress",
      "Castle",
      "Disney"
    ],
    "theme": "adventure"
  },
  {
    "word": "THRONE",
    "taboo": [
      "Chair",
      "King",
      "Castle",
      "Gold"
    ],
    "theme": "adventure"
  },
  {
    "word": "DUNGEON",
    "taboo": [
      "Castle",
      "Dark",
      "Prison",
      "Underground"
    ],
    "theme": "adventure"
  },
  {
    "word": "MOAT",
    "taboo": [
      "Water",
      "Castle",
      "Bridge",
      "Crocodile"
    ],
    "theme": "adventure"
  },
  {
    "word": "DRAWBRIDGE",
    "taboo": [
      "Castle",
      "Chain",
      "Moat",
      "Door"
    ],
    "theme": "adventure"
  },
  {
    "word": "SWORD",
    "taboo": [
      "Blade",
      "Knight",
      "Fight",
      "Sharp"
    ],
    "theme": "adventure"
  },
  {
    "word": "SHIELD",
    "taboo": [
      "Block",
      "Knight",
      "Metal",
      "Protect"
    ],
    "theme": "adventure"
  },
  {
    "word": "BOW AND ARROW",
    "taboo": [
      "Shoot",
      "Target",
      "Robin Hood",
      "Archery"
    ],
    "theme": "adventure"
  },
  {
    "word": "CATAPULT",
    "taboo": [
      "Throw",
      "Rock",
      "Castle",
      "Launch"
    ],
    "theme": "adventure"
  },
  {
    "word": "TREASURE MAP",
    "taboo": [
      "X Marks",
      "Pirate",
      "Gold",
      "Paper"
    ],
    "theme": "adventure"
  },
  {
    "word": "GOLD COIN",
    "taboo": [
      "Pirate",
      "Money",
      "Shiny",
      "Treasure"
    ],
    "theme": "adventure"
  },
  {
    "word": "PARROT MATEY",
    "taboo": [
      "Shoulder",
      "Pirate",
      "Bird",
      "Talk"
    ],
    "theme": "adventure"
  },
  {
    "word": "EYE PATCH",
    "taboo": [
      "Pirate",
      "Black",
      "Cover",
      "Face"
    ],
    "theme": "adventure"
  },
  {
    "word": "PIRATE SHIP",
    "taboo": [
      "Sail",
      "Ocean",
      "Flag",
      "Cannon"
    ],
    "theme": "adventure"
  },
  {
    "word": "ANCHOR",
    "taboo": [
      "Heavy",
      "Boat",
      "Drop",
      "Chain"
    ],
    "theme": "adventure"
  },
  {
    "word": "LIGHTHOUSE",
    "taboo": [
      "Beam",
      "Ocean",
      "Rocks",
      "Tower"
    ],
    "theme": "adventure"
  },
  {
    "word": "GALAXY",
    "taboo": [
      "Stars",
      "Milky Way",
      "Space",
      "Planets"
    ],
    "theme": "adventure"
  },
  {
    "word": "SOLAR SYSTEM",
    "taboo": [
      "Sun",
      "Planets",
      "Orbit",
      "Eight"
    ],
    "theme": "adventure"
  },
  {
    "word": "EARTH",
    "taboo": [
      "Planet",
      "Blue",
      "Home",
      "World"
    ],
    "theme": "adventure"
  },
  {
    "word": "MARS",
    "taboo": [
      "Red",
      "Planet",
      "Rover",
      "Space"
    ],
    "theme": "adventure"
  },
  {
    "word": "SATURN",
    "taboo": [
      "Rings",
      "Planet",
      "Space",
      "Gas"
    ],
    "theme": "adventure"
  },
  {
    "word": "JUPITER",
    "taboo": [
      "Biggest",
      "Planet",
      "Red Spot",
      "Space"
    ],
    "theme": "adventure"
  },
  {
    "word": "COMET",
    "taboo": [
      "Tail",
      "Ice",
      "Space",
      "Sky"
    ],
    "theme": "adventure"
  },
  {
    "word": "METEOR",
    "taboo": [
      "Shooting Star",
      "Space",
      "Rock",
      "Sky"
    ],
    "theme": "adventure"
  },
  {
    "word": "ASTEROID",
    "taboo": [
      "Rock",
      "Space",
      "Belt",
      "Crash"
    ],
    "theme": "adventure"
  },
  {
    "word": "BLACK HOLE",
    "taboo": [
      "Space",
      "Gravity",
      "Dark",
      "Suck"
    ],
    "theme": "adventure"
  },
  {
    "word": "UFO",
    "taboo": [
      "Alien",
      "Saucer",
      "Fly",
      "Space"
    ],
    "theme": "adventure"
  },
  {
    "word": "FLYING SAUCER",
    "taboo": [
      "Alien",
      "Round",
      "Space",
      "Lights"
    ],
    "theme": "adventure"
  },
  {
    "word": "LASER",
    "taboo": [
      "Beam",
      "Light",
      "Space",
      "Pew"
    ],
    "theme": "adventure"
  },
  {
    "word": "SPACE SUIT",
    "taboo": [
      "Astronaut",
      "White",
      "Helmet",
      "Oxygen"
    ],
    "theme": "adventure"
  },
  {
    "word": "MOONWALK",
    "taboo": [
      "Astronaut",
      "Dance",
      "Bounce",
      "Gravity"
    ],
    "theme": "adventure"
  },
  {
    "word": "LAUNCHPAD",
    "taboo": [
      "Rocket",
      "Countdown",
      "Fire",
      "Blast"
    ],
    "theme": "adventure"
  },
  {
    "word": "SATELLITE",
    "taboo": [
      "Orbit",
      "Space",
      "Dish",
      "Signal"
    ],
    "theme": "adventure"
  },
  {
    "word": "MARS ROVER",
    "taboo": [
      "Wheels",
      "Robot",
      "Red Planet",
      "NASA"
    ],
    "theme": "adventure"
  },
  {
    "word": "TREEHOUSE FORT",
    "taboo": [
      "Ladder",
      "Secret",
      "Wood",
      "Backyard"
    ],
    "theme": "adventure"
  },
  {
    "word": "SECRET DOOR",
    "taboo": [
      "Hidden",
      "Bookcase",
      "Open",
      "Passage"
    ],
    "theme": "adventure"
  },
  {
    "word": "MYSTERY",
    "taboo": [
      "Clue",
      "Detective",
      "Solve",
      "Secret"
    ],
    "theme": "adventure"
  },
  {
    "word": "DETECTIVE",
    "taboo": [
      "Magnifying Glass",
      "Clue",
      "Solve",
      "Hat"
    ],
    "theme": "adventure"
  },
  {
    "word": "MAGNIFYING GLASS",
    "taboo": [
      "Zoom",
      "Lens",
      "Clue",
      "Big"
    ],
    "theme": "adventure"
  },
  {
    "word": "BINOCULARS",
    "taboo": [
      "Look",
      "Far",
      "Eyes",
      "Bird"
    ],
    "theme": "adventure"
  },
  {
    "word": "FLASHLIGHT TAG",
    "taboo": [
      "Dark",
      "Night",
      "Light",
      "Hide"
    ],
    "theme": "adventure"
  },
  {
    "word": "SLEEPING BAG",
    "taboo": [
      "Camp",
      "Zipper",
      "Tent",
      "Warm"
    ],
    "theme": "adventure"
  },
  {
    "word": "LANTERN",
    "taboo": [
      "Light",
      "Camp",
      "Handle",
      "Glow"
    ],
    "theme": "adventure"
  },
  {
    "word": "BACKPACK HIKE",
    "taboo": [
      "Trail",
      "Walk",
      "Mountain",
      "Bag"
    ],
    "theme": "adventure"
  },
  {
    "word": "CANOE",
    "taboo": [
      "Paddle",
      "Lake",
      "Boat",
      "Wood"
    ],
    "theme": "adventure"
  },
  {
    "word": "KAYAK",
    "taboo": [
      "Paddle",
      "River",
      "Boat",
      "Sit"
    ],
    "theme": "adventure"
  },
  {
    "word": "RAFT",
    "taboo": [
      "River",
      "Float",
      "Inflatable",
      "Paddle"
    ],
    "theme": "adventure"
  },
  {
    "word": "HOT AIR BALLOON",
    "taboo": [
      "Basket",
      "Float",
      "Sky",
      "Fire"
    ],
    "theme": "adventure"
  },
  {
    "word": "PARACHUTE",
    "taboo": [
      "Jump",
      "Plane",
      "Float",
      "Open"
    ],
    "theme": "adventure"
  },
  {
    "word": "GLIDER",
    "taboo": [
      "Wings",
      "Fly",
      "No Engine",
      "Air"
    ],
    "theme": "adventure"
  },
  {
    "word": "HELICOPTER",
    "taboo": [
      "Blades",
      "Spin",
      "Fly",
      "Chopper"
    ],
    "theme": "adventure"
  },
  {
    "word": "AIRPLANE",
    "taboo": [
      "Wings",
      "Pilot",
      "Fly",
      "Airport"
    ],
    "theme": "adventure"
  },
  {
    "word": "TRAIN",
    "taboo": [
      "Tracks",
      "Choo Choo",
      "Engine",
      "Caboose"
    ],
    "theme": "adventure"
  },
  {
    "word": "STEAM ENGINE",
    "taboo": [
      "Smoke",
      "Train",
      "Coal",
      "Tracks"
    ],
    "theme": "adventure"
  },
  {
    "word": "SAILBOAT",
    "taboo": [
      "Wind",
      "Ocean",
      "Mast",
      "White"
    ],
    "theme": "adventure"
  },
  {
    "word": "SPEEDBOAT",
    "taboo": [
      "Fast",
      "Water",
      "Motor",
      "Wake"
    ],
    "theme": "adventure"
  },
  {
    "word": "MONSTER TRUCK",
    "taboo": [
      "Big Wheels",
      "Crush",
      "Loud",
      "Car"
    ],
    "theme": "adventure"
  },
  {
    "word": "RACE CAR",
    "taboo": [
      "Fast",
      "Track",
      "Checkered",
      "Helmet"
    ],
    "theme": "adventure"
  },
  {
    "word": "JUNGLE",
    "taboo": [
      "Vines",
      "Trees",
      "Monkey",
      "Tropical"
    ],
    "theme": "adventure"
  },
  {
    "word": "QUICKSAND",
    "taboo": [
      "Sink",
      "Trap",
      "Sand",
      "Pull"
    ],
    "theme": "adventure"
  },
  {
    "word": "WATERFALL CAVE",
    "taboo": [
      "Hidden",
      "Water",
      "Secret",
      "Rock"
    ],
    "theme": "adventure"
  },
  {
    "word": "ICE CASTLE",
    "taboo": [
      "Frozen",
      "Elsa",
      "Cold",
      "Snow"
    ],
    "theme": "adventure"
  },
  {
    "word": "CRYSTAL BALL",
    "taboo": [
      "Fortune",
      "Future",
      "Glass",
      "Round"
    ],
    "theme": "adventure"
  },
  {
    "word": "MAGIC CARPET",
    "taboo": [
      "Fly",
      "Aladdin",
      "Rug",
      "Wish"
    ],
    "theme": "adventure"
  },
  {
    "word": "BEANSTALK",
    "taboo": [
      "Jack",
      "Climb",
      "Giant",
      "Green"
    ],
    "theme": "adventure"
  },
  {
    "word": "GLASS SLIPPER",
    "taboo": [
      "Cinderella",
      "Shoe",
      "Midnight",
      "Foot"
    ],
    "theme": "adventure"
  },
  {
    "word": "RED RIDING HOOD",
    "taboo": [
      "Wolf",
      "Grandma",
      "Basket",
      "Forest"
    ],
    "theme": "adventure"
  },
  {
    "word": "GOLDILOCKS",
    "taboo": [
      "Three Bears",
      "Porridge",
      "Bed",
      "Blonde"
    ],
    "theme": "adventure"
  },
  {
    "word": "SNOW WHITE",
    "taboo": [
      "Apple",
      "Dwarfs",
      "Mirror",
      "Poison"
    ],
    "theme": "adventure"
  },
  {
    "word": "SLEEPING BEAUTY",
    "taboo": [
      "Spindle",
      "Nap",
      "Castle",
      "Kiss"
    ],
    "theme": "adventure"
  },
  {
    "word": "RAPUNZEL",
    "taboo": [
      "Long Hair",
      "Tower",
      "Climb",
      "Window"
    ],
    "theme": "adventure"
  },
  {
    "word": "PETER PAN",
    "taboo": [
      "Neverland",
      "Fly",
      "Shadow",
      "Wendy"
    ],
    "theme": "adventure"
  },
  {
    "word": "TINKERBELL",
    "taboo": [
      "Fairy",
      "Dust",
      "Peter Pan",
      "Wings"
    ],
    "theme": "adventure"
  },
  {
    "word": "CAPTAIN HOOK",
    "taboo": [
      "Pirate",
      "Crocodile",
      "Hand",
      "Tick"
    ],
    "theme": "adventure"
  },
  {
    "word": "NINJA",
    "taboo": [
      "Black",
      "Stealth",
      "Karate",
      "Sword"
    ],
    "theme": "adventure"
  },
  {
    "word": "SAMURAI",
    "taboo": [
      "Japan",
      "Armor",
      "Sword",
      "Warrior"
    ],
    "theme": "adventure"
  },
  {
    "word": "PHOENIX",
    "taboo": [
      "Fire",
      "Bird",
      "Ashes",
      "Rise"
    ],
    "theme": "adventure"
  },
  {
    "word": "BED",
    "taboo": [
      "Sleep",
      "Pillow",
      "Blanket",
      "Night"
    ],
    "theme": "everyday"
  },
  {
    "word": "CHAIR",
    "taboo": [
      "Sit",
      "Legs",
      "Table",
      "Seat"
    ],
    "theme": "everyday"
  },
  {
    "word": "TABLE",
    "taboo": [
      "Eat",
      "Chair",
      "Wood",
      "Dinner"
    ],
    "theme": "everyday"
  },
  {
    "word": "SOFA",
    "taboo": [
      "Couch",
      "Sit",
      "Living Room",
      "TV"
    ],
    "theme": "everyday"
  },
  {
    "word": "TELEVISION",
    "taboo": [
      "Watch",
      "Remote",
      "Screen",
      "Show"
    ],
    "theme": "everyday"
  },
  {
    "word": "REMOTE CONTROL",
    "taboo": [
      "TV",
      "Buttons",
      "Change",
      "Batteries"
    ],
    "theme": "everyday"
  },
  {
    "word": "REFRIGERATOR",
    "taboo": [
      "Cold",
      "Food",
      "Kitchen",
      "Door"
    ],
    "theme": "everyday"
  },
  {
    "word": "OVEN",
    "taboo": [
      "Bake",
      "Hot",
      "Kitchen",
      "Cookie"
    ],
    "theme": "everyday"
  },
  {
    "word": "MICROWAVE",
    "taboo": [
      "Heat",
      "Beep",
      "Popcorn",
      "Fast"
    ],
    "theme": "everyday"
  },
  {
    "word": "TOASTER",
    "taboo": [
      "Bread",
      "Pop",
      "Hot",
      "Breakfast"
    ],
    "theme": "everyday"
  },
  {
    "word": "BLENDER",
    "taboo": [
      "Smoothie",
      "Spin",
      "Loud",
      "Kitchen"
    ],
    "theme": "everyday"
  },
  {
    "word": "SINK",
    "taboo": [
      "Water",
      "Faucet",
      "Wash",
      "Hands"
    ],
    "theme": "everyday"
  },
  {
    "word": "BATHTUB",
    "taboo": [
      "Soap",
      "Water",
      "Bubble",
      "Clean"
    ],
    "theme": "everyday"
  },
  {
    "word": "SHOWER",
    "taboo": [
      "Water",
      "Wash",
      "Hair",
      "Curtain"
    ],
    "theme": "everyday"
  },
  {
    "word": "TOWEL",
    "taboo": [
      "Dry",
      "Wet",
      "Bath",
      "Beach"
    ],
    "theme": "everyday"
  },
  {
    "word": "SOAP",
    "taboo": [
      "Bubbles",
      "Wash",
      "Hands",
      "Clean"
    ],
    "theme": "everyday"
  },
  {
    "word": "SHAMPOO",
    "taboo": [
      "Hair",
      "Wash",
      "Bubbles",
      "Bottle"
    ],
    "theme": "everyday"
  },
  {
    "word": "HAIRBRUSH",
    "taboo": [
      "Comb",
      "Hair",
      "Tangles",
      "Head"
    ],
    "theme": "everyday"
  },
  {
    "word": "TOOTHPASTE",
    "taboo": [
      "Brush",
      "Mint",
      "Squeeze",
      "Teeth"
    ],
    "theme": "everyday"
  },
  {
    "word": "ALARM CLOCK",
    "taboo": [
      "Wake Up",
      "Morning",
      "Ring",
      "Time"
    ],
    "theme": "everyday"
  },
  {
    "word": "LAMP",
    "taboo": [
      "Light",
      "Shade",
      "Desk",
      "Switch"
    ],
    "theme": "everyday"
  },
  {
    "word": "LIGHT BULB",
    "taboo": [
      "Bright",
      "Idea",
      "Glass",
      "Screw"
    ],
    "theme": "everyday"
  },
  {
    "word": "WINDOW",
    "taboo": [
      "Glass",
      "Look",
      "Open",
      "Curtain"
    ],
    "theme": "everyday"
  },
  {
    "word": "DOOR",
    "taboo": [
      "Knob",
      "Open",
      "Knock",
      "Close"
    ],
    "theme": "everyday"
  },
  {
    "word": "STAIRS",
    "taboo": [
      "Climb",
      "Steps",
      "Up",
      "Down"
    ],
    "theme": "everyday"
  },
  {
    "word": "ELEVATOR",
    "taboo": [
      "Button",
      "Up",
      "Down",
      "Building"
    ],
    "theme": "everyday"
  },
  {
    "word": "ESCALATOR",
    "taboo": [
      "Moving",
      "Stairs",
      "Mall",
      "Step"
    ],
    "theme": "everyday"
  },
  {
    "word": "CAR",
    "taboo": [
      "Drive",
      "Wheels",
      "Seatbelt",
      "Road"
    ],
    "theme": "everyday"
  },
  {
    "word": "SCHOOL BUS",
    "taboo": [
      "Yellow",
      "Kids",
      "Stop",
      "Ride"
    ],
    "theme": "everyday"
  },
  {
    "word": "TRUCK",
    "taboo": [
      "Cargo",
      "Pickup",
      "Big",
      "Wheels"
    ],
    "theme": "everyday"
  },
  {
    "word": "MOTORCYCLE",
    "taboo": [
      "Two Wheels",
      "Helmet",
      "Loud",
      "Ride"
    ],
    "theme": "everyday"
  },
  {
    "word": "SKATE",
    "taboo": [
      "Ice",
      "Roller",
      "Wheels",
      "Feet"
    ],
    "theme": "everyday"
  },
  {
    "word": "HELMET",
    "taboo": [
      "Head",
      "Bike",
      "Safe",
      "Hard"
    ],
    "theme": "everyday"
  },
  {
    "word": "SEATBELT",
    "taboo": [
      "Car",
      "Click",
      "Safe",
      "Strap"
    ],
    "theme": "everyday"
  },
  {
    "word": "TRAFFIC LIGHT",
    "taboo": [
      "Red",
      "Green",
      "Yellow",
      "Stop"
    ],
    "theme": "everyday"
  },
  {
    "word": "STOP SIGN",
    "taboo": [
      "Red",
      "Octagon",
      "Car",
      "Halt"
    ],
    "theme": "everyday"
  },
  {
    "word": "CROSSWALK",
    "taboo": [
      "Stripes",
      "Street",
      "Walk",
      "Safe"
    ],
    "theme": "everyday"
  },
  {
    "word": "SIDEWALK",
    "taboo": [
      "Walk",
      "Concrete",
      "Chalk",
      "Street"
    ],
    "theme": "everyday"
  },
  {
    "word": "MAILBOX",
    "taboo": [
      "Letters",
      "Flag",
      "Post",
      "House"
    ],
    "theme": "everyday"
  },
  {
    "word": "ENVELOPE",
    "taboo": [
      "Letter",
      "Stamp",
      "Mail",
      "Paper"
    ],
    "theme": "everyday"
  },
  {
    "word": "STAMP",
    "taboo": [
      "Mail",
      "Corner",
      "Lick",
      "Letter"
    ],
    "theme": "everyday"
  },
  {
    "word": "PENCIL",
    "taboo": [
      "Write",
      "Eraser",
      "Wood",
      "Lead"
    ],
    "theme": "everyday"
  },
  {
    "word": "PEN",
    "taboo": [
      "Ink",
      "Write",
      "Click",
      "Blue"
    ],
    "theme": "everyday"
  },
  {
    "word": "MARKER",
    "taboo": [
      "Color",
      "Cap",
      "Draw",
      "Thick"
    ],
    "theme": "everyday"
  },
  {
    "word": "ERASER",
    "taboo": [
      "Pink",
      "Mistake",
      "Pencil",
      "Rub"
    ],
    "theme": "everyday"
  },
  {
    "word": "RULER",
    "taboo": [
      "Inches",
      "Measure",
      "Straight",
      "Line"
    ],
    "theme": "everyday"
  },
  {
    "word": "NOTEBOOK",
    "taboo": [
      "Paper",
      "Write",
      "Spiral",
      "School"
    ],
    "theme": "everyday"
  },
  {
    "word": "FOLDER",
    "taboo": [
      "Paper",
      "Pocket",
      "School",
      "Hold"
    ],
    "theme": "everyday"
  },
  {
    "word": "STAPLER",
    "taboo": [
      "Paper",
      "Metal",
      "Click",
      "Attach"
    ],
    "theme": "everyday"
  },
  {
    "word": "TAPE",
    "taboo": [
      "Sticky",
      "Roll",
      "Clear",
      "Wrap"
    ],
    "theme": "everyday"
  },
  {
    "word": "CALENDAR",
    "taboo": [
      "Days",
      "Month",
      "Year",
      "Date"
    ],
    "theme": "everyday"
  },
  {
    "word": "WATCH",
    "taboo": [
      "Wrist",
      "Time",
      "Clock",
      "Strap"
    ],
    "theme": "everyday"
  },
  {
    "word": "GLASSES",
    "taboo": [
      "Eyes",
      "See",
      "Read",
      "Frames"
    ],
    "theme": "everyday"
  },
  {
    "word": "HAT",
    "taboo": [
      "Head",
      "Cap",
      "Sun",
      "Wear"
    ],
    "theme": "everyday"
  },
  {
    "word": "COAT",
    "taboo": [
      "Warm",
      "Winter",
      "Zipper",
      "Wear"
    ],
    "theme": "everyday"
  },
  {
    "word": "MITTENS",
    "taboo": [
      "Hands",
      "Warm",
      "Snow",
      "Thumb"
    ],
    "theme": "everyday"
  },
  {
    "word": "SCARF",
    "taboo": [
      "Neck",
      "Warm",
      "Winter",
      "Wrap"
    ],
    "theme": "everyday"
  },
  {
    "word": "BOOTS",
    "taboo": [
      "Rain",
      "Snow",
      "Feet",
      "Shoes"
    ],
    "theme": "everyday"
  },
  {
    "word": "SOCKS",
    "taboo": [
      "Feet",
      "Shoes",
      "Pair",
      "Drawer"
    ],
    "theme": "everyday"
  },
  {
    "word": "SHIRT",
    "taboo": [
      "Sleeves",
      "Buttons",
      "Wear",
      "Top"
    ],
    "theme": "everyday"
  },
  {
    "word": "PANTS",
    "taboo": [
      "Jeans",
      "Legs",
      "Pockets",
      "Wear"
    ],
    "theme": "everyday"
  },
  {
    "word": "SHORTS",
    "taboo": [
      "Summer",
      "Legs",
      "Wear",
      "Short"
    ],
    "theme": "everyday"
  },
  {
    "word": "DRESS",
    "taboo": [
      "Skirt",
      "Wear",
      "Fancy",
      "Girl"
    ],
    "theme": "everyday"
  },
  {
    "word": "ZIPPER",
    "taboo": [
      "Coat",
      "Up",
      "Down",
      "Teeth"
    ],
    "theme": "everyday"
  },
  {
    "word": "BUTTON",
    "taboo": [
      "Shirt",
      "Push",
      "Hole",
      "Round"
    ],
    "theme": "everyday"
  },
  {
    "word": "POCKET",
    "taboo": [
      "Pants",
      "Coins",
      "Hands",
      "Hold"
    ],
    "theme": "everyday"
  },
  {
    "word": "WALLET",
    "taboo": [
      "Money",
      "Cards",
      "Pocket",
      "Leather"
    ],
    "theme": "everyday"
  },
  {
    "word": "PURSE",
    "taboo": [
      "Bag",
      "Strap",
      "Carry",
      "Wallet"
    ],
    "theme": "everyday"
  },
  {
    "word": "SUITCASE",
    "taboo": [
      "Travel",
      "Clothes",
      "Pack",
      "Wheels"
    ],
    "theme": "everyday"
  },
  {
    "word": "TICKET",
    "taboo": [
      "Movie",
      "Plane",
      "Pass",
      "Entry"
    ],
    "theme": "everyday"
  },
  {
    "word": "COINS",
    "taboo": [
      "Penny",
      "Quarter",
      "Money",
      "Metal"
    ],
    "theme": "everyday"
  },
  {
    "word": "PIGGY BANK",
    "taboo": [
      "Coins",
      "Save",
      "Pink",
      "Slot"
    ],
    "theme": "everyday"
  },
  {
    "word": "DOLLAR",
    "taboo": [
      "Money",
      "Green",
      "Bill",
      "One"
    ],
    "theme": "everyday"
  },
  {
    "word": "GROCERY CART",
    "taboo": [
      "Push",
      "Store",
      "Wheels",
      "Food"
    ],
    "theme": "everyday"
  },
  {
    "word": "RECEIPT",
    "taboo": [
      "Paper",
      "Store",
      "Total",
      "Buy"
    ],
    "theme": "everyday"
  },
  {
    "word": "TRASH CAN",
    "taboo": [
      "Garbage",
      "Bag",
      "Throw",
      "Lid"
    ],
    "theme": "everyday"
  },
  {
    "word": "BROOM",
    "taboo": [
      "Sweep",
      "Floor",
      "Dust",
      "Handle"
    ],
    "theme": "everyday"
  },
  {
    "word": "VACUUM",
    "taboo": [
      "Carpet",
      "Loud",
      "Clean",
      "Suck"
    ],
    "theme": "everyday"
  },
  {
    "word": "MOP",
    "taboo": [
      "Wet",
      "Floor",
      "Bucket",
      "Clean"
    ],
    "theme": "everyday"
  },
  {
    "word": "SPONGE",
    "taboo": [
      "Wash",
      "Dishes",
      "Yellow",
      "Wet"
    ],
    "theme": "everyday"
  },
  {
    "word": "DISHWASHER",
    "taboo": [
      "Plates",
      "Clean",
      "Kitchen",
      "Soap"
    ],
    "theme": "everyday"
  },
  {
    "word": "WASHING MACHINE",
    "taboo": [
      "Clothes",
      "Spin",
      "Clean",
      "Laundry"
    ],
    "theme": "everyday"
  },
  {
    "word": "LAUNDRY BASKET",
    "taboo": [
      "Clothes",
      "Dirty",
      "Carry",
      "Hamper"
    ],
    "theme": "everyday"
  },
  {
    "word": "HANGER",
    "taboo": [
      "Closet",
      "Shirt",
      "Hook",
      "Clothes"
    ],
    "theme": "everyday"
  },
  {
    "word": "CLOSET",
    "taboo": [
      "Clothes",
      "Door",
      "Hanger",
      "Shoes"
    ],
    "theme": "everyday"
  },
  {
    "word": "YARD",
    "taboo": [
      "Grass",
      "House",
      "Play",
      "Lawn"
    ],
    "theme": "everyday"
  },
  {
    "word": "LAWNMOWER",
    "taboo": [
      "Grass",
      "Cut",
      "Loud",
      "Push"
    ],
    "theme": "everyday"
  },
  {
    "word": "GARDEN HOSE",
    "taboo": [
      "Water",
      "Spray",
      "Green",
      "Grass"
    ],
    "theme": "everyday"
  },
  {
    "word": "SWING SET",
    "taboo": [
      "Backyard",
      "Slide",
      "Play",
      "Chain"
    ],
    "theme": "everyday"
  },
  {
    "word": "SANDBOX",
    "taboo": [
      "Shovel",
      "Bucket",
      "Play",
      "Castle"
    ],
    "theme": "everyday"
  },
  {
    "word": "KITE",
    "taboo": [
      "Fly",
      "Wind",
      "String",
      "Sky"
    ],
    "theme": "everyday"
  },
  {
    "word": "YO-YO",
    "taboo": [
      "String",
      "Up",
      "Down",
      "Trick"
    ],
    "theme": "everyday"
  },
  {
    "word": "BUBBLES",
    "taboo": [
      "Blow",
      "Wand",
      "Pop",
      "Float"
    ],
    "theme": "everyday"
  },
  {
    "word": "TEDDY BEAR",
    "taboo": [
      "Stuffed",
      "Soft",
      "Hug",
      "Bed"
    ],
    "theme": "everyday"
  },
  {
    "word": "BOARD GAME",
    "taboo": [
      "Dice",
      "Pieces",
      "Play",
      "Table"
    ],
    "theme": "everyday"
  },
  {
    "word": "SOCCER",
    "taboo": [
      "Goal",
      "Kick",
      "Field",
      "Ball"
    ],
    "theme": "sports"
  },
  {
    "word": "FOOTBALL HELMET",
    "taboo": [
      "Head",
      "Pads",
      "Tackle",
      "Face"
    ],
    "theme": "sports"
  },
  {
    "word": "HOME RUN",
    "taboo": [
      "Baseball",
      "Fence",
      "Bat",
      "Four"
    ],
    "theme": "sports"
  },
  {
    "word": "STRIKEOUT",
    "taboo": [
      "Three",
      "Baseball",
      "Pitcher",
      "Out"
    ],
    "theme": "sports"
  },
  {
    "word": "SLAM DUNK",
    "taboo": [
      "Basketball",
      "Hoop",
      "Jump",
      "Net"
    ],
    "theme": "sports"
  },
  {
    "word": "FREE THROW",
    "taboo": [
      "Basketball",
      "Line",
      "Foul",
      "Shoot"
    ],
    "theme": "sports"
  },
  {
    "word": "GOALIE",
    "taboo": [
      "Net",
      "Save",
      "Soccer",
      "Hockey"
    ],
    "theme": "sports"
  },
  {
    "word": "REFEREE",
    "taboo": [
      "Whistle",
      "Stripes",
      "Foul",
      "Call"
    ],
    "theme": "sports"
  },
  {
    "word": "WHISTLE",
    "taboo": [
      "Blow",
      "Coach",
      "Loud",
      "Ref"
    ],
    "theme": "sports"
  },
  {
    "word": "SCOREBOARD",
    "taboo": [
      "Points",
      "Numbers",
      "Game",
      "Clock"
    ],
    "theme": "sports"
  },
  {
    "word": "TROPHY",
    "taboo": [
      "Gold",
      "Win",
      "Cup",
      "First"
    ],
    "theme": "sports"
  },
  {
    "word": "MEDAL",
    "taboo": [
      "Gold",
      "Neck",
      "Olympics",
      "Win"
    ],
    "theme": "sports"
  },
  {
    "word": "OLYMPICS",
    "taboo": [
      "Rings",
      "Countries",
      "Medals",
      "Games"
    ],
    "theme": "sports"
  },
  {
    "word": "MARATHON",
    "taboo": [
      "Run",
      "Long",
      "Race",
      "Miles"
    ],
    "theme": "sports"
  },
  {
    "word": "SPRINT",
    "taboo": [
      "Fast",
      "Run",
      "Short",
      "Race"
    ],
    "theme": "sports"
  },
  {
    "word": "RELAY RACE",
    "taboo": [
      "Baton",
      "Pass",
      "Team",
      "Run"
    ],
    "theme": "sports"
  },
  {
    "word": "LONG JUMP",
    "taboo": [
      "Sand",
      "Pit",
      "Leap",
      "Track"
    ],
    "theme": "sports"
  },
  {
    "word": "HIGH JUMP",
    "taboo": [
      "Bar",
      "Over",
      "Mat",
      "Track"
    ],
    "theme": "sports"
  },
  {
    "word": "HURDLES",
    "taboo": [
      "Jump",
      "Track",
      "Over",
      "Run"
    ],
    "theme": "sports"
  },
  {
    "word": "SWIM MEET",
    "taboo": [
      "Pool",
      "Lanes",
      "Splash",
      "Race"
    ],
    "theme": "sports"
  },
  {
    "word": "DIVING BOARD",
    "taboo": [
      "Pool",
      "Bounce",
      "Jump",
      "Splash"
    ],
    "theme": "sports"
  },
  {
    "word": "WATER POLO",
    "taboo": [
      "Pool",
      "Ball",
      "Goal",
      "Swim"
    ],
    "theme": "sports"
  },
  {
    "word": "SNORKEL",
    "taboo": [
      "Mask",
      "Breathe",
      "Ocean",
      "Fish"
    ],
    "theme": "sports"
  },
  {
    "word": "SCUBA DIVING",
    "taboo": [
      "Tank",
      "Underwater",
      "Fish",
      "Air"
    ],
    "theme": "sports"
  },
  {
    "word": "BOOGIE BOARD",
    "taboo": [
      "Waves",
      "Beach",
      "Ocean",
      "Ride"
    ],
    "theme": "sports"
  },
  {
    "word": "PADDLEBOARD",
    "taboo": [
      "Stand",
      "Water",
      "Oar",
      "Balance"
    ],
    "theme": "sports"
  },
  {
    "word": "SNOWBOARDING",
    "taboo": [
      "Mountain",
      "Snow",
      "Winter",
      "Board"
    ],
    "theme": "sports"
  },
  {
    "word": "SKIING",
    "taboo": [
      "Snow",
      "Poles",
      "Slope",
      "Boots"
    ],
    "theme": "sports"
  },
  {
    "word": "SNOWSHOE",
    "taboo": [
      "Walk",
      "Deep",
      "Winter",
      "Feet"
    ],
    "theme": "sports"
  },
  {
    "word": "ICE FISHING",
    "taboo": [
      "Hole",
      "Cold",
      "Lake",
      "Rod"
    ],
    "theme": "sports"
  },
  {
    "word": "ROCK CLIMBING",
    "taboo": [
      "Harness",
      "Wall",
      "Rope",
      "Hold"
    ],
    "theme": "sports"
  },
  {
    "word": "ZIP LINE",
    "taboo": [
      "Fly",
      "Harness",
      "Tree",
      "Fast"
    ],
    "theme": "sports"
  },
  {
    "word": "TRAPEZE",
    "taboo": [
      "Circus",
      "Swing",
      "Catch",
      "High"
    ],
    "theme": "sports"
  },
  {
    "word": "BALANCE BEAM",
    "taboo": [
      "Gymnastics",
      "Narrow",
      "Walk",
      "Fall"
    ],
    "theme": "sports"
  },
  {
    "word": "TRAMPOLINE PARK",
    "taboo": [
      "Jump",
      "Foam Pit",
      "Bounce",
      "Socks"
    ],
    "theme": "sports"
  },
  {
    "word": "LASER TAG",
    "taboo": [
      "Vest",
      "Dark",
      "Shoot",
      "Maze"
    ],
    "theme": "sports"
  },
  {
    "word": "PAINTBALL",
    "taboo": [
      "Mask",
      "Splat",
      "Bunker",
      "Shoot"
    ],
    "theme": "sports"
  },
  {
    "word": "ARCHERY",
    "taboo": [
      "Bow",
      "Arrow",
      "Target",
      "Bullseye"
    ],
    "theme": "sports"
  },
  {
    "word": "BULLSEYE",
    "taboo": [
      "Center",
      "Target",
      "Dart",
      "Arrow"
    ],
    "theme": "sports"
  },
  {
    "word": "DARTS",
    "taboo": [
      "Board",
      "Throw",
      "Point",
      "Wall"
    ],
    "theme": "sports"
  },
  {
    "word": "POOL TABLE",
    "taboo": [
      "Cue",
      "Balls",
      "Pockets",
      "Eight"
    ],
    "theme": "sports"
  },
  {
    "word": "PING PONG",
    "taboo": [
      "Paddle",
      "Table",
      "Small Ball",
      "Net"
    ],
    "theme": "sports"
  },
  {
    "word": "FOOSBALL",
    "taboo": [
      "Spin",
      "Table",
      "Soccer",
      "Handles"
    ],
    "theme": "sports"
  },
  {
    "word": "AIR HOCKEY",
    "taboo": [
      "Puck",
      "Table",
      "Float",
      "Paddle"
    ],
    "theme": "sports"
  },
  {
    "word": "ARCADE",
    "taboo": [
      "Tokens",
      "Games",
      "Tickets",
      "Pac-Man"
    ],
    "theme": "sports"
  },
  {
    "word": "PINBALL",
    "taboo": [
      "Flippers",
      "Silver Ball",
      "Arcade",
      "Bumpers"
    ],
    "theme": "sports"
  },
  {
    "word": "CRANE GAME",
    "taboo": [
      "Claw",
      "Stuffed",
      "Arcade",
      "Grab"
    ],
    "theme": "sports"
  },
  {
    "word": "CARD GAME",
    "taboo": [
      "Deck",
      "Shuffle",
      "Deal",
      "Uno"
    ],
    "theme": "sports"
  },
  {
    "word": "UNO",
    "taboo": [
      "Cards",
      "Colors",
      "Draw Four",
      "Wild"
    ],
    "theme": "sports"
  },
  {
    "word": "GO FISH",
    "taboo": [
      "Cards",
      "Ask",
      "Pair",
      "Pond"
    ],
    "theme": "sports"
  },
  {
    "word": "OLD MAID",
    "taboo": [
      "Cards",
      "Match",
      "Pair",
      "Last"
    ],
    "theme": "sports"
  },
  {
    "word": "MONOPOLY",
    "taboo": [
      "Money",
      "Boardwalk",
      "Hotel",
      "Jail"
    ],
    "theme": "sports"
  },
  {
    "word": "CANDY LAND",
    "taboo": [
      "Colors",
      "Cards",
      "Sweet",
      "Board"
    ],
    "theme": "sports"
  },
  {
    "word": "CHUTES AND LADDERS",
    "taboo": [
      "Climb",
      "Slide",
      "Spinner",
      "Board"
    ],
    "theme": "sports"
  },
  {
    "word": "CONNECT FOUR",
    "taboo": [
      "Red",
      "Yellow",
      "Drop",
      "Row"
    ],
    "theme": "sports"
  },
  {
    "word": "JENGA",
    "taboo": [
      "Blocks",
      "Tower",
      "Pull",
      "Fall"
    ],
    "theme": "sports"
  },
  {
    "word": "TWISTER",
    "taboo": [
      "Mat",
      "Colors",
      "Spin",
      "Hand"
    ],
    "theme": "sports"
  },
  {
    "word": "CHARADES",
    "taboo": [
      "Act",
      "Silent",
      "Guess",
      "Movie"
    ],
    "theme": "sports"
  },
  {
    "word": "PICTIONARY",
    "taboo": [
      "Draw",
      "Guess",
      "Sketch",
      "Timer"
    ],
    "theme": "sports"
  },
  {
    "word": "SCRABBLE",
    "taboo": [
      "Letters",
      "Tiles",
      "Words",
      "Board"
    ],
    "theme": "sports"
  },
  {
    "word": "BATTLESHIP",
    "taboo": [
      "Grid",
      "Sink",
      "Hit",
      "Miss"
    ],
    "theme": "sports"
  },
  {
    "word": "TIC TAC TOE",
    "taboo": [
      "X",
      "O",
      "Grid",
      "Three"
    ],
    "theme": "sports"
  },
  {
    "word": "ROCK PAPER SCISSORS",
    "taboo": [
      "Hand",
      "Shoot",
      "Tie",
      "Beat"
    ],
    "theme": "sports"
  },
  {
    "word": "SIMON SAYS",
    "taboo": [
      "Listen",
      "Copy",
      "Out",
      "Command"
    ],
    "theme": "sports"
  },
  {
    "word": "RED LIGHT GREEN LIGHT",
    "taboo": [
      "Stop",
      "Run",
      "Freeze",
      "Move"
    ],
    "theme": "sports"
  },
  {
    "word": "FREEZE TAG",
    "taboo": [
      "Touch",
      "Statue",
      "Melt",
      "Run"
    ],
    "theme": "sports"
  },
  {
    "word": "DUCK DUCK GOOSE",
    "taboo": [
      "Circle",
      "Tap",
      "Head",
      "Chase"
    ],
    "theme": "sports"
  },
  {
    "word": "HOT POTATO",
    "taboo": [
      "Pass",
      "Music",
      "Fast",
      "Out"
    ],
    "theme": "sports"
  },
  {
    "word": "LIMBO",
    "taboo": [
      "Stick",
      "Low",
      "Under",
      "Bend"
    ],
    "theme": "sports"
  },
  {
    "word": "SACK RACE",
    "taboo": [
      "Jump",
      "Bag",
      "Finish",
      "Hop"
    ],
    "theme": "sports"
  },
  {
    "word": "THREE LEGGED RACE",
    "taboo": [
      "Tie",
      "Partner",
      "Run",
      "Leg"
    ],
    "theme": "sports"
  },
  {
    "word": "EGG ON A SPOON",
    "taboo": [
      "Balance",
      "Drop",
      "Walk",
      "Race"
    ],
    "theme": "sports"
  },
  {
    "word": "WATER BALLOON TOSS",
    "taboo": [
      "Catch",
      "Wet",
      "Pop",
      "Summer"
    ],
    "theme": "sports"
  },
  {
    "word": "KICKBALL",
    "taboo": [
      "Red Ball",
      "Bases",
      "Foot",
      "Playground"
    ],
    "theme": "sports"
  },
  {
    "word": "FOUR SQUARE",
    "taboo": [
      "Bounce",
      "Chalk",
      "Court",
      "King"
    ],
    "theme": "sports"
  },
  {
    "word": "TETHERBALL",
    "taboo": [
      "Pole",
      "Rope",
      "Hit",
      "Wrap"
    ],
    "theme": "sports"
  },
  {
    "word": "BADMINTON",
    "taboo": [
      "Racket",
      "Birdie",
      "Net",
      "Backyard"
    ],
    "theme": "sports"
  },
  {
    "word": "CROQUET",
    "taboo": [
      "Mallet",
      "Wicket",
      "Grass",
      "Ball"
    ],
    "theme": "sports"
  },
  {
    "word": "HORSESHOES",
    "taboo": [
      "Throw",
      "Stake",
      "Metal",
      "Ringer"
    ],
    "theme": "sports"
  },
  {
    "word": "CORNHOLE",
    "taboo": [
      "Beanbag",
      "Board",
      "Hole",
      "Toss"
    ],
    "theme": "sports"
  },
  {
    "word": "RING TOSS",
    "taboo": [
      "Bottle",
      "Throw",
      "Carnival",
      "Hoop"
    ],
    "theme": "sports"
  },
  {
    "word": "TABLE TENNIS",
    "taboo": [
      "Paddle",
      "Net",
      "Bounce",
      "Ping"
    ],
    "theme": "sports"
  },
  {
    "word": "CYCLING",
    "taboo": [
      "Bike",
      "Helmet",
      "Pedal",
      "Race"
    ],
    "theme": "sports"
  },
  {
    "word": "MOUNTAIN BIKE",
    "taboo": [
      "Trail",
      "Dirt",
      "Tires",
      "Hill"
    ],
    "theme": "sports"
  },
  {
    "word": "BMX",
    "taboo": [
      "Tricks",
      "Ramp",
      "Bike",
      "Dirt"
    ],
    "theme": "sports"
  },
  {
    "word": "SKATEPARK",
    "taboo": [
      "Ramp",
      "Bowl",
      "Tricks",
      "Wheels"
    ],
    "theme": "sports"
  },
  {
    "word": "KICKFLIP",
    "taboo": [
      "Skateboard",
      "Air",
      "Spin",
      "Feet"
    ],
    "theme": "sports"
  },
  {
    "word": "HANDSTAND",
    "taboo": [
      "Upside Down",
      "Arms",
      "Wall",
      "Balance"
    ],
    "theme": "sports"
  },
  {
    "word": "CARTWHEEL",
    "taboo": [
      "Sideways",
      "Hands",
      "Feet",
      "Spin"
    ],
    "theme": "sports"
  },
  {
    "word": "SOMERSAULT",
    "taboo": [
      "Roll",
      "Forward",
      "Head",
      "Mat"
    ],
    "theme": "sports"
  },
  {
    "word": "BACKFLIP",
    "taboo": [
      "Air",
      "Spin",
      "Gymnastics",
      "Jump"
    ],
    "theme": "sports"
  },
  {
    "word": "JUMPING JACKS",
    "taboo": [
      "Arms",
      "Legs",
      "Exercise",
      "Star"
    ],
    "theme": "sports"
  },
  {
    "word": "PUSH UP",
    "taboo": [
      "Arms",
      "Floor",
      "Strong",
      "Exercise"
    ],
    "theme": "sports"
  },
  {
    "word": "STRETCH",
    "taboo": [
      "Warm Up",
      "Toes",
      "Reach",
      "Muscles"
    ],
    "theme": "sports"
  },
  {
    "word": "TROPHY CASE",
    "taboo": [
      "Shelf",
      "Awards",
      "School",
      "Glass"
    ],
    "theme": "sports"
  },
  {
    "word": "SUN",
    "taboo": [
      "Hot",
      "Bright",
      "Sky",
      "Yellow"
    ],
    "theme": "nature"
  },
  {
    "word": "STARS",
    "taboo": [
      "Night",
      "Twinkle",
      "Sky",
      "Space"
    ],
    "theme": "nature"
  },
  {
    "word": "FULL MOON",
    "taboo": [
      "Round",
      "Night",
      "Wolf",
      "Bright"
    ],
    "theme": "nature"
  },
  {
    "word": "RAIN",
    "taboo": [
      "Wet",
      "Clouds",
      "Umbrella",
      "Drops"
    ],
    "theme": "nature"
  },
  {
    "word": "SNOW",
    "taboo": [
      "Cold",
      "White",
      "Winter",
      "Flakes"
    ],
    "theme": "nature"
  },
  {
    "word": "HAIL",
    "taboo": [
      "Ice",
      "Storm",
      "Balls",
      "Fall"
    ],
    "theme": "nature"
  },
  {
    "word": "FOG",
    "taboo": [
      "Mist",
      "Cloud",
      "Low",
      "See"
    ],
    "theme": "nature"
  },
  {
    "word": "BREEZE",
    "taboo": [
      "Wind",
      "Gentle",
      "Cool",
      "Leaves"
    ],
    "theme": "nature"
  },
  {
    "word": "HURRICANE",
    "taboo": [
      "Ocean",
      "Wind",
      "Storm",
      "Eye"
    ],
    "theme": "nature"
  },
  {
    "word": "BLIZZARD",
    "taboo": [
      "Snow",
      "Wind",
      "Cold",
      "Storm"
    ],
    "theme": "nature"
  },
  {
    "word": "DROUGHT",
    "taboo": [
      "Dry",
      "No Rain",
      "Desert",
      "Water"
    ],
    "theme": "nature"
  },
  {
    "word": "FLOOD",
    "taboo": [
      "Water",
      "Too Much",
      "Rain",
      "River"
    ],
    "theme": "nature"
  },
  {
    "word": "EARTHQUAKE",
    "taboo": [
      "Shake",
      "Ground",
      "Fault",
      "Rumble"
    ],
    "theme": "nature"
  },
  {
    "word": "TSUNAMI",
    "taboo": [
      "Giant Wave",
      "Ocean",
      "Earthquake",
      "Shore"
    ],
    "theme": "nature"
  },
  {
    "word": "GLACIER",
    "taboo": [
      "Ice",
      "Slow",
      "Mountain",
      "Cold"
    ],
    "theme": "nature"
  },
  {
    "word": "VOLCANO LAVA",
    "taboo": [
      "Magma",
      "Hot",
      "Orange",
      "Flow"
    ],
    "theme": "nature"
  },
  {
    "word": "GEYSER",
    "taboo": [
      "Hot Water",
      "Spray",
      "Yellowstone",
      "Ground"
    ],
    "theme": "nature"
  },
  {
    "word": "HOT SPRING",
    "taboo": [
      "Warm",
      "Water",
      "Steam",
      "Relax"
    ],
    "theme": "nature"
  },
  {
    "word": "CANYON",
    "taboo": [
      "Deep",
      "Grand",
      "Cliff",
      "River"
    ],
    "theme": "nature"
  },
  {
    "word": "CLIFF",
    "taboo": [
      "High",
      "Rock",
      "Edge",
      "Drop"
    ],
    "theme": "nature"
  },
  {
    "word": "VALLEY",
    "taboo": [
      "Between",
      "Mountains",
      "Low",
      "Green"
    ],
    "theme": "nature"
  },
  {
    "word": "MEADOW",
    "taboo": [
      "Grass",
      "Flowers",
      "Field",
      "Deer"
    ],
    "theme": "nature"
  },
  {
    "word": "PRAIRIE",
    "taboo": [
      "Flat",
      "Grass",
      "Bison",
      "Plains"
    ],
    "theme": "nature"
  },
  {
    "word": "SWAMP",
    "taboo": [
      "Mud",
      "Alligator",
      "Trees",
      "Wet"
    ],
    "theme": "nature"
  },
  {
    "word": "POND",
    "taboo": [
      "Frog",
      "Duck",
      "Small",
      "Water"
    ],
    "theme": "nature"
  },
  {
    "word": "LAKE",
    "taboo": [
      "Boat",
      "Swim",
      "Freshwater",
      "Fish"
    ],
    "theme": "nature"
  },
  {
    "word": "STREAM",
    "taboo": [
      "Small",
      "Water",
      "Rocks",
      "Forest"
    ],
    "theme": "nature"
  },
  {
    "word": "BROOK",
    "taboo": [
      "Babbling",
      "Water",
      "Small",
      "Creek"
    ],
    "theme": "nature"
  },
  {
    "word": "CORAL REEF",
    "taboo": [
      "Ocean",
      "Fish",
      "Colorful",
      "Clownfish"
    ],
    "theme": "nature"
  },
  {
    "word": "TIDE POOL",
    "taboo": [
      "Beach",
      "Starfish",
      "Crab",
      "Rocks"
    ],
    "theme": "nature"
  },
  {
    "word": "SAND DUNE",
    "taboo": [
      "Desert",
      "Beach",
      "Hill",
      "Wind"
    ],
    "theme": "nature"
  },
  {
    "word": "OASIS",
    "taboo": [
      "Desert",
      "Water",
      "Palm",
      "Camel"
    ],
    "theme": "nature"
  },
  {
    "word": "RAINFOREST",
    "taboo": [
      "Trees",
      "Wet",
      "Monkey",
      "Amazon"
    ],
    "theme": "nature"
  },
  {
    "word": "REDWOOD",
    "taboo": [
      "Giant",
      "Tree",
      "California",
      "Tall"
    ],
    "theme": "nature"
  },
  {
    "word": "OAK TREE",
    "taboo": [
      "Acorn",
      "Leaves",
      "Strong",
      "Bark"
    ],
    "theme": "nature"
  },
  {
    "word": "PINE TREE",
    "taboo": [
      "Needles",
      "Cone",
      "Christmas",
      "Green"
    ],
    "theme": "nature"
  },
  {
    "word": "PALM TREE",
    "taboo": [
      "Beach",
      "Coconut",
      "Tropical",
      "Leaves"
    ],
    "theme": "nature"
  },
  {
    "word": "WILLOW TREE",
    "taboo": [
      "Weeping",
      "Droop",
      "Leaves",
      "River"
    ],
    "theme": "nature"
  },
  {
    "word": "MAPLE LEAF",
    "taboo": [
      "Canada",
      "Syrup",
      "Red",
      "Fall"
    ],
    "theme": "nature"
  },
  {
    "word": "CLOVER",
    "taboo": [
      "Four Leaf",
      "Lucky",
      "Green",
      "Grass"
    ],
    "theme": "nature"
  },
  {
    "word": "DANDELION",
    "taboo": [
      "Yellow",
      "Wish",
      "Blow",
      "Weed"
    ],
    "theme": "nature"
  },
  {
    "word": "SUNFLOWER",
    "taboo": [
      "Tall",
      "Yellow",
      "Seeds",
      "Sun"
    ],
    "theme": "nature"
  },
  {
    "word": "ROSE",
    "taboo": [
      "Red",
      "Thorns",
      "Smell",
      "Valentine"
    ],
    "theme": "nature"
  },
  {
    "word": "TULIP",
    "taboo": [
      "Spring",
      "Bulb",
      "Cup",
      "Holland"
    ],
    "theme": "nature"
  },
  {
    "word": "DAISY",
    "taboo": [
      "White",
      "Petals",
      "Yellow",
      "Flower"
    ],
    "theme": "nature"
  },
  {
    "word": "LILY PAD",
    "taboo": [
      "Frog",
      "Pond",
      "Float",
      "Green"
    ],
    "theme": "nature"
  },
  {
    "word": "MOSS",
    "taboo": [
      "Green",
      "Fuzzy",
      "Rock",
      "Tree"
    ],
    "theme": "nature"
  },
  {
    "word": "FERN",
    "taboo": [
      "Leaves",
      "Forest",
      "Green",
      "Plant"
    ],
    "theme": "nature"
  },
  {
    "word": "IVY",
    "taboo": [
      "Vine",
      "Climb",
      "Wall",
      "Green"
    ],
    "theme": "nature"
  },
  {
    "word": "BAMBOO",
    "taboo": [
      "Panda",
      "Tall",
      "Hollow",
      "Green"
    ],
    "theme": "nature"
  },
  {
    "word": "BOULDER",
    "taboo": [
      "Big Rock",
      "Heavy",
      "Mountain",
      "Stone"
    ],
    "theme": "nature"
  },
  {
    "word": "PEBBLE",
    "taboo": [
      "Small",
      "Rock",
      "Smooth",
      "Skip"
    ],
    "theme": "nature"
  },
  {
    "word": "CRYSTAL",
    "taboo": [
      "Shiny",
      "Rock",
      "Clear",
      "Cave"
    ],
    "theme": "nature"
  },
  {
    "word": "FOSSIL",
    "taboo": [
      "Dinosaur",
      "Rock",
      "Old",
      "Bone"
    ],
    "theme": "nature"
  },
  {
    "word": "SHELL",
    "taboo": [
      "Beach",
      "Ocean",
      "Hard",
      "Find"
    ],
    "theme": "nature"
  },
  {
    "word": "DRIFTWOOD",
    "taboo": [
      "Beach",
      "Wood",
      "Ocean",
      "Float"
    ],
    "theme": "nature"
  },
  {
    "word": "SEAWEED",
    "taboo": [
      "Ocean",
      "Green",
      "Slimy",
      "Sushi"
    ],
    "theme": "nature"
  },
  {
    "word": "KELP",
    "taboo": [
      "Ocean",
      "Tall",
      "Forest",
      "Otter"
    ],
    "theme": "nature"
  },
  {
    "word": "ICE",
    "taboo": [
      "Cold",
      "Freeze",
      "Water",
      "Slippery"
    ],
    "theme": "nature"
  },
  {
    "word": "ICICLE",
    "taboo": [
      "Sharp",
      "Hang",
      "Roof",
      "Winter"
    ],
    "theme": "nature"
  },
  {
    "word": "FROST",
    "taboo": [
      "Cold",
      "Morning",
      "Window",
      "White"
    ],
    "theme": "nature"
  },
  {
    "word": "DEW",
    "taboo": [
      "Morning",
      "Grass",
      "Wet",
      "Drops"
    ],
    "theme": "nature"
  },
  {
    "word": "PUDDLE",
    "taboo": [
      "Rain",
      "Splash",
      "Boots",
      "Water"
    ],
    "theme": "nature"
  },
  {
    "word": "MUD",
    "taboo": [
      "Dirt",
      "Wet",
      "Pig",
      "Messy"
    ],
    "theme": "nature"
  },
  {
    "word": "SOIL",
    "taboo": [
      "Dirt",
      "Plant",
      "Grow",
      "Worms"
    ],
    "theme": "nature"
  },
  {
    "word": "SAND",
    "taboo": [
      "Beach",
      "Castle",
      "Desert",
      "Tiny"
    ],
    "theme": "nature"
  },
  {
    "word": "GRAVEL",
    "taboo": [
      "Rocks",
      "Driveway",
      "Small",
      "Crunch"
    ],
    "theme": "nature"
  },
  {
    "word": "ASH",
    "taboo": [
      "Fire",
      "Gray",
      "Volcano",
      "Powder"
    ],
    "theme": "nature"
  },
  {
    "word": "SMOKE",
    "taboo": [
      "Fire",
      "Gray",
      "Rise",
      "Campfire"
    ],
    "theme": "nature"
  },
  {
    "word": "STEAM",
    "taboo": [
      "Hot",
      "Water",
      "Kettle",
      "Cloud"
    ],
    "theme": "nature"
  },
  {
    "word": "HORIZON",
    "taboo": [
      "Sky",
      "Meet",
      "Far",
      "Sun"
    ],
    "theme": "nature"
  },
  {
    "word": "DAWN",
    "taboo": [
      "Sunrise",
      "Morning",
      "Early",
      "Light"
    ],
    "theme": "nature"
  },
  {
    "word": "DUSK",
    "taboo": [
      "Evening",
      "Dark",
      "Sunset",
      "Night"
    ],
    "theme": "nature"
  },
  {
    "word": "TWILIGHT",
    "taboo": [
      "Evening",
      "Purple",
      "Stars",
      "Between"
    ],
    "theme": "nature"
  },
  {
    "word": "ECLIPSE",
    "taboo": [
      "Sun",
      "Moon",
      "Dark",
      "Shadow"
    ],
    "theme": "nature"
  },
  {
    "word": "SHOOTING STAR",
    "taboo": [
      "Wish",
      "Night",
      "Streak",
      "Sky"
    ],
    "theme": "nature"
  },
  {
    "word": "CONSTELLATION",
    "taboo": [
      "Stars",
      "Dipper",
      "Connect",
      "Night"
    ],
    "theme": "nature"
  },
  {
    "word": "NORTH STAR",
    "taboo": [
      "Bright",
      "Guide",
      "Sky",
      "Compass"
    ],
    "theme": "nature"
  },
  {
    "word": "MILKY WAY",
    "taboo": [
      "Galaxy",
      "Stars",
      "Band",
      "Night"
    ],
    "theme": "nature"
  },
  {
    "word": "SPRING",
    "taboo": [
      "Flowers",
      "Rain",
      "Warm",
      "Season"
    ],
    "theme": "nature"
  },
  {
    "word": "SUMMER",
    "taboo": [
      "Hot",
      "Pool",
      "Vacation",
      "Season"
    ],
    "theme": "nature"
  },
  {
    "word": "AUTUMN",
    "taboo": [
      "Fall",
      "Leaves",
      "Orange",
      "Season"
    ],
    "theme": "nature"
  },
  {
    "word": "WINTER",
    "taboo": [
      "Cold",
      "Snow",
      "Coat",
      "Season"
    ],
    "theme": "nature"
  },
  {
    "word": "TIDE",
    "taboo": [
      "Ocean",
      "High",
      "Low",
      "Moon"
    ],
    "theme": "nature"
  },
  {
    "word": "WAVE",
    "taboo": [
      "Ocean",
      "Surf",
      "Crash",
      "Water"
    ],
    "theme": "nature"
  },
  {
    "word": "CURRENT",
    "taboo": [
      "River",
      "Flow",
      "Fast",
      "Ocean"
    ],
    "theme": "nature"
  },
  {
    "word": "WHIRLPOOL",
    "taboo": [
      "Spin",
      "Water",
      "Drain",
      "Circle"
    ],
    "theme": "nature"
  },
  {
    "word": "STALACTITE",
    "taboo": [
      "Cave",
      "Hang",
      "Ceiling",
      "Rock"
    ],
    "theme": "nature"
  },
  {
    "word": "GEODE",
    "taboo": [
      "Rock",
      "Crystal",
      "Crack",
      "Inside"
    ],
    "theme": "nature"
  },
  {
    "word": "AMBER",
    "taboo": [
      "Tree",
      "Sap",
      "Mosquito",
      "Orange"
    ],
    "theme": "nature"
  },
  {
    "word": "NECTAR",
    "taboo": [
      "Flower",
      "Bee",
      "Sweet",
      "Hummingbird"
    ],
    "theme": "nature"
  },
  {
    "word": "POLLEN",
    "taboo": [
      "Yellow",
      "Sneeze",
      "Bee",
      "Flower"
    ],
    "theme": "nature"
  },
  {
    "word": "ROOTS",
    "taboo": [
      "Tree",
      "Underground",
      "Water",
      "Grow"
    ],
    "theme": "nature"
  },
  {
    "word": "TRUNK",
    "taboo": [
      "Tree",
      "Bark",
      "Wood",
      "Thick"
    ],
    "theme": "nature"
  },
  {
    "word": "CANOPY",
    "taboo": [
      "Top",
      "Trees",
      "Jungle",
      "Shade"
    ],
    "theme": "nature"
  },
  {
    "word": "NURSE",
    "taboo": [
      "Hospital",
      "Doctor",
      "Shot",
      "Help"
    ],
    "theme": "arts"
  },
  {
    "word": "ASTRONOMER",
    "taboo": [
      "Stars",
      "Telescope",
      "Space",
      "Planets"
    ],
    "theme": "arts"
  },
  {
    "word": "ARCHITECT",
    "taboo": [
      "Design",
      "Building",
      "Blueprint",
      "House"
    ],
    "theme": "arts"
  },
  {
    "word": "CARPENTER",
    "taboo": [
      "Wood",
      "Hammer",
      "Saw",
      "Build"
    ],
    "theme": "arts"
  },
  {
    "word": "PLUMBER",
    "taboo": [
      "Pipes",
      "Sink",
      "Wrench",
      "Leak"
    ],
    "theme": "arts"
  },
  {
    "word": "ELECTRICIAN",
    "taboo": [
      "Wires",
      "Light",
      "Shock",
      "Power"
    ],
    "theme": "arts"
  },
  {
    "word": "MECHANIC",
    "taboo": [
      "Car",
      "Fix",
      "Engine",
      "Garage"
    ],
    "theme": "arts"
  },
  {
    "word": "BARBER",
    "taboo": [
      "Haircut",
      "Scissors",
      "Chair",
      "Shave"
    ],
    "theme": "arts"
  },
  {
    "word": "MAIL CARRIER",
    "taboo": [
      "Letters",
      "Truck",
      "Box",
      "Deliver"
    ],
    "theme": "arts"
  },
  {
    "word": "BUS DRIVER",
    "taboo": [
      "School",
      "Yellow",
      "Wheel",
      "Kids"
    ],
    "theme": "arts"
  },
  {
    "word": "TRAIN CONDUCTOR",
    "taboo": [
      "Tickets",
      "Hat",
      "All Aboard",
      "Tracks"
    ],
    "theme": "arts"
  },
  {
    "word": "CAPTAIN",
    "taboo": [
      "Ship",
      "Plane",
      "Boat",
      "Lead"
    ],
    "theme": "arts"
  },
  {
    "word": "SAILOR",
    "taboo": [
      "Ocean",
      "Navy",
      "Boat",
      "Rope"
    ],
    "theme": "arts"
  },
  {
    "word": "ASTRONAUT PILOT",
    "taboo": [
      "Shuttle",
      "Space",
      "Launch",
      "Suit"
    ],
    "theme": "arts"
  },
  {
    "word": "PARK RANGER",
    "taboo": [
      "Forest",
      "Hat",
      "Bear",
      "Trail"
    ],
    "theme": "arts"
  },
  {
    "word": "ZOOKEEPER",
    "taboo": [
      "Animals",
      "Feed",
      "Cage",
      "Zoo"
    ],
    "theme": "arts"
  },
  {
    "word": "AQUARIUM DIVER",
    "taboo": [
      "Fish",
      "Tank",
      "Clean",
      "Wet"
    ],
    "theme": "arts"
  },
  {
    "word": "COACH",
    "taboo": [
      "Team",
      "Whistle",
      "Practice",
      "Sports"
    ],
    "theme": "arts"
  },
  {
    "word": "ATHLETE",
    "taboo": [
      "Sports",
      "Run",
      "Olympics",
      "Train"
    ],
    "theme": "arts"
  },
  {
    "word": "AUTHOR",
    "taboo": [
      "Book",
      "Write",
      "Story",
      "Words"
    ],
    "theme": "arts"
  },
  {
    "word": "ILLUSTRATOR",
    "taboo": [
      "Draw",
      "Pictures",
      "Book",
      "Art"
    ],
    "theme": "arts"
  },
  {
    "word": "JOURNALIST",
    "taboo": [
      "News",
      "Report",
      "Write",
      "Newspaper"
    ],
    "theme": "arts"
  },
  {
    "word": "WEATHER FORECASTER",
    "taboo": [
      "TV",
      "Rain",
      "Sun",
      "Map"
    ],
    "theme": "arts"
  },
  {
    "word": "ACTOR",
    "taboo": [
      "Movie",
      "Stage",
      "Play",
      "Role"
    ],
    "theme": "arts"
  },
  {
    "word": "DIRECTOR",
    "taboo": [
      "Action",
      "Movie",
      "Camera",
      "Cut"
    ],
    "theme": "arts"
  },
  {
    "word": "COMEDIAN",
    "taboo": [
      "Jokes",
      "Laugh",
      "Funny",
      "Stage"
    ],
    "theme": "arts"
  },
  {
    "word": "ACROBAT",
    "taboo": [
      "Circus",
      "Flip",
      "High",
      "Balance"
    ],
    "theme": "arts"
  },
  {
    "word": "JUGGLER",
    "taboo": [
      "Balls",
      "Throw",
      "Catch",
      "Circus"
    ],
    "theme": "arts"
  },
  {
    "word": "BALLERINA",
    "taboo": [
      "Tutu",
      "Pointe",
      "Dance",
      "Stage"
    ],
    "theme": "arts"
  },
  {
    "word": "CONDUCTOR",
    "taboo": [
      "Orchestra",
      "Baton",
      "Music",
      "Wave"
    ],
    "theme": "arts"
  },
  {
    "word": "FLUTE",
    "taboo": [
      "Blow",
      "Silver",
      "Woodwind",
      "Music"
    ],
    "theme": "arts"
  },
  {
    "word": "CLARINET",
    "taboo": [
      "Reed",
      "Black",
      "Band",
      "Blow"
    ],
    "theme": "arts"
  },
  {
    "word": "SAXOPHONE",
    "taboo": [
      "Jazz",
      "Gold",
      "Blow",
      "Instrument"
    ],
    "theme": "arts"
  },
  {
    "word": "TROMBONE",
    "taboo": [
      "Slide",
      "Brass",
      "Loud",
      "Band"
    ],
    "theme": "arts"
  },
  {
    "word": "TUBA",
    "taboo": [
      "Biggest",
      "Brass",
      "Low",
      "Band"
    ],
    "theme": "arts"
  },
  {
    "word": "XYLOPHONE",
    "taboo": [
      "Bars",
      "Mallet",
      "Hit",
      "Rainbow"
    ],
    "theme": "arts"
  },
  {
    "word": "TAMBOURINE",
    "taboo": [
      "Shake",
      "Jingle",
      "Hand",
      "Music"
    ],
    "theme": "arts"
  },
  {
    "word": "MARACAS",
    "taboo": [
      "Shake",
      "Beans",
      "Pair",
      "Music"
    ],
    "theme": "arts"
  },
  {
    "word": "HARP",
    "taboo": [
      "Strings",
      "Angel",
      "Pluck",
      "Big"
    ],
    "theme": "arts"
  },
  {
    "word": "CELLO",
    "taboo": [
      "Big",
      "Bow",
      "Strings",
      "Sit"
    ],
    "theme": "arts"
  },
  {
    "word": "BANJO",
    "taboo": [
      "Country",
      "Strings",
      "Pick",
      "Round"
    ],
    "theme": "arts"
  },
  {
    "word": "UKULELE",
    "taboo": [
      "Hawaii",
      "Small",
      "Guitar",
      "Four"
    ],
    "theme": "arts"
  },
  {
    "word": "ACCORDION",
    "taboo": [
      "Squeeze",
      "Keys",
      "Polka",
      "Fold"
    ],
    "theme": "arts"
  },
  {
    "word": "HARMONICA",
    "taboo": [
      "Mouth",
      "Blow",
      "Small",
      "Blues"
    ],
    "theme": "arts"
  },
  {
    "word": "BAGPIPES",
    "taboo": [
      "Scotland",
      "Blow",
      "Kilt",
      "Loud"
    ],
    "theme": "arts"
  },
  {
    "word": "MICROPHONE",
    "taboo": [
      "Sing",
      "Speak",
      "Loud",
      "Stage"
    ],
    "theme": "arts"
  },
  {
    "word": "HEADPHONES",
    "taboo": [
      "Ears",
      "Listen",
      "Music",
      "Wire"
    ],
    "theme": "arts"
  },
  {
    "word": "SPEAKER",
    "taboo": [
      "Loud",
      "Music",
      "Sound",
      "Play"
    ],
    "theme": "arts"
  },
  {
    "word": "PAINTBRUSH",
    "taboo": [
      "Dip",
      "Canvas",
      "Color",
      "Hair"
    ],
    "theme": "arts"
  },
  {
    "word": "PALETTE",
    "taboo": [
      "Mix",
      "Paint",
      "Colors",
      "Thumb"
    ],
    "theme": "arts"
  },
  {
    "word": "EASEL",
    "taboo": [
      "Stand",
      "Canvas",
      "Paint",
      "Wood"
    ],
    "theme": "arts"
  },
  {
    "word": "CANVAS",
    "taboo": [
      "White",
      "Paint",
      "Frame",
      "Art"
    ],
    "theme": "arts"
  },
  {
    "word": "WATERCOLOR",
    "taboo": [
      "Brush",
      "Wet",
      "Paint",
      "Paper"
    ],
    "theme": "arts"
  },
  {
    "word": "FINGER PAINT",
    "taboo": [
      "Messy",
      "Hands",
      "Kids",
      "Paper"
    ],
    "theme": "arts"
  },
  {
    "word": "CLAY",
    "taboo": [
      "Mold",
      "Sculpt",
      "Soft",
      "Pottery"
    ],
    "theme": "arts"
  },
  {
    "word": "PLAY-DOH",
    "taboo": [
      "Squish",
      "Can",
      "Colors",
      "Mold"
    ],
    "theme": "arts"
  },
  {
    "word": "SCULPTURE",
    "taboo": [
      "Statue",
      "Clay",
      "Marble",
      "Art"
    ],
    "theme": "arts"
  },
  {
    "word": "STATUE",
    "taboo": [
      "Stone",
      "Bronze",
      "Park",
      "Still"
    ],
    "theme": "arts"
  },
  {
    "word": "MOSAIC",
    "taboo": [
      "Tiles",
      "Pieces",
      "Picture",
      "Glue"
    ],
    "theme": "arts"
  },
  {
    "word": "COLLAGE",
    "taboo": [
      "Cut",
      "Glue",
      "Magazines",
      "Paper"
    ],
    "theme": "arts"
  },
  {
    "word": "SKETCHBOOK",
    "taboo": [
      "Draw",
      "Pencil",
      "Pages",
      "Artist"
    ],
    "theme": "arts"
  },
  {
    "word": "COLORING BOOK",
    "taboo": [
      "Crayons",
      "Lines",
      "Pages",
      "Kids"
    ],
    "theme": "arts"
  },
  {
    "word": "COLORED PENCIL",
    "taboo": [
      "Sharpen",
      "Draw",
      "Box",
      "Wood"
    ],
    "theme": "arts"
  },
  {
    "word": "PASTELS",
    "taboo": [
      "Chalk",
      "Smudge",
      "Color",
      "Draw"
    ],
    "theme": "arts"
  },
  {
    "word": "GLITTER",
    "taboo": [
      "Sparkle",
      "Messy",
      "Glue",
      "Shine"
    ],
    "theme": "arts"
  },
  {
    "word": "STICKERS",
    "taboo": [
      "Peel",
      "Star",
      "Book",
      "Reward"
    ],
    "theme": "arts"
  },
  {
    "word": "STAMP PAD",
    "taboo": [
      "Ink",
      "Press",
      "Paper",
      "Rubber"
    ],
    "theme": "arts"
  },
  {
    "word": "PIPE CLEANER",
    "taboo": [
      "Fuzzy",
      "Bend",
      "Craft",
      "Wire"
    ],
    "theme": "arts"
  },
  {
    "word": "POM POM",
    "taboo": [
      "Fluffy",
      "Ball",
      "Craft",
      "Cheer"
    ],
    "theme": "arts"
  },
  {
    "word": "BEADS",
    "taboo": [
      "Bracelet",
      "String",
      "Necklace",
      "Small"
    ],
    "theme": "arts"
  },
  {
    "word": "YARN",
    "taboo": [
      "Knit",
      "Cat",
      "Wool",
      "String"
    ],
    "theme": "arts"
  },
  {
    "word": "SEWING MACHINE",
    "taboo": [
      "Thread",
      "Needle",
      "Cloth",
      "Stitch"
    ],
    "theme": "arts"
  },
  {
    "word": "QUILT",
    "taboo": [
      "Patches",
      "Blanket",
      "Sew",
      "Bed"
    ],
    "theme": "arts"
  },
  {
    "word": "KNITTING",
    "taboo": [
      "Needles",
      "Yarn",
      "Scarf",
      "Grandma"
    ],
    "theme": "arts"
  },
  {
    "word": "CROCHET",
    "taboo": [
      "Hook",
      "Yarn",
      "Blanket",
      "Loop"
    ],
    "theme": "arts"
  },
  {
    "word": "MUSEUM",
    "taboo": [
      "Art",
      "Dinosaurs",
      "Quiet",
      "Look"
    ],
    "theme": "arts"
  },
  {
    "word": "GALLERY",
    "taboo": [
      "Paintings",
      "Wall",
      "Art",
      "Show"
    ],
    "theme": "arts"
  },
  {
    "word": "THEATER",
    "taboo": [
      "Stage",
      "Curtain",
      "Play",
      "Seats"
    ],
    "theme": "arts"
  },
  {
    "word": "STAGE",
    "taboo": [
      "Act",
      "Perform",
      "Lights",
      "Curtain"
    ],
    "theme": "arts"
  },
  {
    "word": "SPOTLIGHT",
    "taboo": [
      "Bright",
      "Circle",
      "Stage",
      "Follow"
    ],
    "theme": "arts"
  },
  {
    "word": "APPLAUSE",
    "taboo": [
      "Clap",
      "Hands",
      "Audience",
      "End"
    ],
    "theme": "arts"
  },
  {
    "word": "ENCORE",
    "taboo": [
      "Again",
      "Clap",
      "Song",
      "Show"
    ],
    "theme": "arts"
  },
  {
    "word": "SCRIPT",
    "taboo": [
      "Lines",
      "Read",
      "Actor",
      "Movie"
    ],
    "theme": "arts"
  },
  {
    "word": "POEM",
    "taboo": [
      "Rhyme",
      "Lines",
      "Words",
      "Write"
    ],
    "theme": "arts"
  },
  {
    "word": "COMIC BOOK",
    "taboo": [
      "Superhero",
      "Panels",
      "Bubbles",
      "Read"
    ],
    "theme": "arts"
  },
  {
    "word": "CARTOON",
    "taboo": [
      "Draw",
      "Animate",
      "TV",
      "Funny"
    ],
    "theme": "arts"
  },
  {
    "word": "CHALKBOARD",
    "taboo": [
      "Green",
      "Teacher",
      "Write",
      "Eraser"
    ],
    "theme": "arts"
  },
  {
    "word": "WHITEBOARD",
    "taboo": [
      "Dry Erase",
      "Marker",
      "Class",
      "Wipe"
    ],
    "theme": "arts"
  },
  {
    "word": "PRINCIPAL",
    "taboo": [
      "School",
      "Office",
      "Boss",
      "Rules"
    ],
    "theme": "arts"
  },
  {
    "word": "CROSSING GUARD",
    "taboo": [
      "Vest",
      "Stop",
      "School",
      "Street"
    ],
    "theme": "arts"
  },
  {
    "word": "GROCER",
    "taboo": [
      "Store",
      "Food",
      "Sell",
      "Market"
    ],
    "theme": "arts"
  },
  {
    "word": "FLORIST",
    "taboo": [
      "Flowers",
      "Bouquet",
      "Shop",
      "Roses"
    ],
    "theme": "arts"
  },
  {
    "word": "CHEF HAT",
    "taboo": [
      "Tall",
      "White",
      "Cook",
      "Kitchen"
    ],
    "theme": "arts"
  },
  {
    "word": "APRON",
    "taboo": [
      "Kitchen",
      "Tie",
      "Mess",
      "Cook"
    ],
    "theme": "arts"
  },
  {
    "word": "POTTERY WHEEL",
    "taboo": [
      "Spin",
      "Clay",
      "Bowl",
      "Hands"
    ],
    "theme": "arts"
  },
  {
    "word": "BIRTHDAY",
    "taboo": [
      "Cake",
      "Candles",
      "Age",
      "Year"
    ],
    "theme": "party"
  },
  {
    "word": "SURPRISE PARTY",
    "taboo": [
      "Hide",
      "Jump",
      "Secret",
      "Yell"
    ],
    "theme": "party"
  },
  {
    "word": "CAKE POP",
    "taboo": [
      "Stick",
      "Round",
      "Frosting",
      "Sweet"
    ],
    "theme": "party"
  },
  {
    "word": "CUPCAKE TOWER",
    "taboo": [
      "Stand",
      "Frosting",
      "Party",
      "Mini"
    ],
    "theme": "party"
  },
  {
    "word": "BALLOON ARCH",
    "taboo": [
      "Door",
      "Helium",
      "Colors",
      "Party"
    ],
    "theme": "party"
  },
  {
    "word": "HELIUM",
    "taboo": [
      "Float",
      "Voice",
      "Balloon",
      "Gas"
    ],
    "theme": "party"
  },
  {
    "word": "DISCO BALL",
    "taboo": [
      "Spin",
      "Shiny",
      "Lights",
      "Dance"
    ],
    "theme": "party"
  },
  {
    "word": "DANCE FLOOR",
    "taboo": [
      "Music",
      "Move",
      "Party",
      "Shoes"
    ],
    "theme": "party"
  },
  {
    "word": "DJ",
    "taboo": [
      "Music",
      "Turntable",
      "Song",
      "Party"
    ],
    "theme": "party"
  },
  {
    "word": "KARAOKE",
    "taboo": [
      "Sing",
      "Screen",
      "Lyrics",
      "Microphone"
    ],
    "theme": "party"
  },
  {
    "word": "PHOTO BOOTH",
    "taboo": [
      "Props",
      "Picture",
      "Strip",
      "Smile"
    ],
    "theme": "party"
  },
  {
    "word": "GLOW STICK",
    "taboo": [
      "Snap",
      "Dark",
      "Neon",
      "Bracelet"
    ],
    "theme": "party"
  },
  {
    "word": "BUBBLE MACHINE",
    "taboo": [
      "Blow",
      "Float",
      "Party",
      "Soap"
    ],
    "theme": "party"
  },
  {
    "word": "NOISEMAKER",
    "taboo": [
      "Blow",
      "Loud",
      "New Year",
      "Party"
    ],
    "theme": "party"
  },
  {
    "word": "PARTY HORN",
    "taboo": [
      "Blow",
      "Unroll",
      "Toot",
      "Paper"
    ],
    "theme": "party"
  },
  {
    "word": "BANNER",
    "taboo": [
      "Happy",
      "Hang",
      "Wall",
      "Letters"
    ],
    "theme": "party"
  },
  {
    "word": "TABLECLOTH",
    "taboo": [
      "Cover",
      "Plastic",
      "Spill",
      "Table"
    ],
    "theme": "party"
  },
  {
    "word": "PAPER PLATE",
    "taboo": [
      "Cake",
      "Throw",
      "Eat",
      "Round"
    ],
    "theme": "party"
  },
  {
    "word": "NAPKIN",
    "taboo": [
      "Wipe",
      "Mouth",
      "Paper",
      "Fold"
    ],
    "theme": "party"
  },
  {
    "word": "SILLY STRING",
    "taboo": [
      "Spray",
      "Can",
      "Foam",
      "Party"
    ],
    "theme": "party"
  },
  {
    "word": "WATER SLIDE",
    "taboo": [
      "Wet",
      "Summer",
      "Backyard",
      "Slip"
    ],
    "theme": "party"
  },
  {
    "word": "SPRINKLER",
    "taboo": [
      "Grass",
      "Run",
      "Water",
      "Summer"
    ],
    "theme": "party"
  },
  {
    "word": "BBQ",
    "taboo": [
      "Grill",
      "Hot Dog",
      "Backyard",
      "Summer"
    ],
    "theme": "party"
  },
  {
    "word": "PICNIC",
    "taboo": [
      "Basket",
      "Blanket",
      "Park",
      "Ants"
    ],
    "theme": "party"
  },
  {
    "word": "BONFIRE",
    "taboo": [
      "Beach",
      "Big",
      "Wood",
      "Marshmallows"
    ],
    "theme": "party"
  },
  {
    "word": "S-MORES",
    "taboo": [
      "Graham",
      "Chocolate",
      "Marshmallow",
      "Fire"
    ],
    "theme": "party"
  },
  {
    "word": "HAYRIDE",
    "taboo": [
      "Tractor",
      "Fall",
      "Straw",
      "Sit"
    ],
    "theme": "party"
  },
  {
    "word": "CORN MAZE",
    "taboo": [
      "Lost",
      "Fall",
      "Tall",
      "Walk"
    ],
    "theme": "party"
  },
  {
    "word": "APPLE BOBBING",
    "taboo": [
      "Water",
      "Teeth",
      "Tub",
      "Fall"
    ],
    "theme": "party"
  },
  {
    "word": "HAUNTED HOUSE",
    "taboo": [
      "Scary",
      "Ghost",
      "Scream",
      "Halloween"
    ],
    "theme": "party"
  },
  {
    "word": "JACK O LANTERN",
    "taboo": [
      "Pumpkin",
      "Carve",
      "Candle",
      "Face"
    ],
    "theme": "party"
  },
  {
    "word": "CANDY CORN",
    "taboo": [
      "Orange",
      "Yellow",
      "White",
      "Triangle"
    ],
    "theme": "party"
  },
  {
    "word": "BLACK CAT",
    "taboo": [
      "Halloween",
      "Luck",
      "Meow",
      "Witch"
    ],
    "theme": "party"
  },
  {
    "word": "SPIDER WEB",
    "taboo": [
      "Halloween",
      "White",
      "Corner",
      "Fake"
    ],
    "theme": "party"
  },
  {
    "word": "SKELETON",
    "taboo": [
      "Bones",
      "Skull",
      "White",
      "Halloween"
    ],
    "theme": "party"
  },
  {
    "word": "TURKEY",
    "taboo": [
      "Thanksgiving",
      "Gobble",
      "Feathers",
      "Dinner"
    ],
    "theme": "party"
  },
  {
    "word": "CORNUCOPIA",
    "taboo": [
      "Horn",
      "Fruit",
      "Thanksgiving",
      "Table"
    ],
    "theme": "party"
  },
  {
    "word": "CRANBERRY SAUCE",
    "taboo": [
      "Red",
      "Can",
      "Thanksgiving",
      "Turkey"
    ],
    "theme": "party"
  },
  {
    "word": "CHRISTMAS TREE",
    "taboo": [
      "Ornaments",
      "Star",
      "Pine",
      "Lights"
    ],
    "theme": "party"
  },
  {
    "word": "ORNAMENT",
    "taboo": [
      "Hang",
      "Tree",
      "Round",
      "Shiny"
    ],
    "theme": "party"
  },
  {
    "word": "TINSEL",
    "taboo": [
      "Shiny",
      "Silver",
      "Tree",
      "Strips"
    ],
    "theme": "party"
  },
  {
    "word": "STOCKING",
    "taboo": [
      "Fireplace",
      "Hang",
      "Santa",
      "Stuff"
    ],
    "theme": "party"
  },
  {
    "word": "CHIMNEY",
    "taboo": [
      "Santa",
      "Roof",
      "Smoke",
      "Brick"
    ],
    "theme": "party"
  },
  {
    "word": "NORTH POLE",
    "taboo": [
      "Santa",
      "Cold",
      "Elves",
      "Snow"
    ],
    "theme": "party"
  },
  {
    "word": "ELF ON A SHELF",
    "taboo": [
      "Hide",
      "Move",
      "Christmas",
      "Watch"
    ],
    "theme": "party"
  },
  {
    "word": "CANDY CANE",
    "taboo": [
      "Red",
      "White",
      "Mint",
      "Hook"
    ],
    "theme": "party"
  },
  {
    "word": "SNOWMAN NOSE",
    "taboo": [
      "Carrot",
      "Orange",
      "Face",
      "Winter"
    ],
    "theme": "party"
  },
  {
    "word": "SLEIGH",
    "taboo": [
      "Santa",
      "Snow",
      "Reindeer",
      "Bells"
    ],
    "theme": "party"
  },
  {
    "word": "JINGLE BELLS",
    "taboo": [
      "Ring",
      "Song",
      "Sleigh",
      "Shake"
    ],
    "theme": "party"
  },
  {
    "word": "CAROLING",
    "taboo": [
      "Sing",
      "Door",
      "Christmas",
      "Neighbors"
    ],
    "theme": "party"
  },
  {
    "word": "NUTCRACKER",
    "taboo": [
      "Soldier",
      "Wood",
      "Ballet",
      "Mouth"
    ],
    "theme": "party"
  },
  {
    "word": "MENORAH",
    "taboo": [
      "Candles",
      "Hanukkah",
      "Eight",
      "Light"
    ],
    "theme": "party"
  },
  {
    "word": "DREIDEL",
    "taboo": [
      "Spin",
      "Top",
      "Hanukkah",
      "Gelt"
    ],
    "theme": "party"
  },
  {
    "word": "KWANZAA",
    "taboo": [
      "Candles",
      "Seven",
      "Holiday",
      "Kinara"
    ],
    "theme": "party"
  },
  {
    "word": "DIWALI",
    "taboo": [
      "Lights",
      "India",
      "Festival",
      "Lamps"
    ],
    "theme": "party"
  },
  {
    "word": "LUNAR NEW YEAR",
    "taboo": [
      "Dragon",
      "Red Envelope",
      "Zodiac",
      "Spring"
    ],
    "theme": "party"
  },
  {
    "word": "COUNTDOWN",
    "taboo": [
      "Ten",
      "Zero",
      "New Year",
      "Clock"
    ],
    "theme": "party"
  },
  {
    "word": "HEART",
    "taboo": [
      "Valentine",
      "Red",
      "Love",
      "Beat"
    ],
    "theme": "party"
  },
  {
    "word": "CUPID",
    "taboo": [
      "Arrow",
      "Bow",
      "Valentine",
      "Wings"
    ],
    "theme": "party"
  },
  {
    "word": "CHOCOLATE BOX",
    "taboo": [
      "Heart",
      "Valentine",
      "Candy",
      "Sweet"
    ],
    "theme": "party"
  },
  {
    "word": "ST PATRICKS DAY",
    "taboo": [
      "Green",
      "Leprechaun",
      "March",
      "Lucky"
    ],
    "theme": "party"
  },
  {
    "word": "LEPRECHAUN",
    "taboo": [
      "Gold",
      "Pot",
      "Green",
      "Rainbow"
    ],
    "theme": "party"
  },
  {
    "word": "POT OF GOLD",
    "taboo": [
      "Rainbow",
      "End",
      "Coins",
      "Leprechaun"
    ],
    "theme": "party"
  },
  {
    "word": "EASTER BUNNY",
    "taboo": [
      "Eggs",
      "Basket",
      "Hop",
      "Ears"
    ],
    "theme": "party"
  },
  {
    "word": "JELLY BEANS",
    "taboo": [
      "Candy",
      "Colors",
      "Easter",
      "Small"
    ],
    "theme": "party"
  },
  {
    "word": "CHOCOLATE BUNNY",
    "taboo": [
      "Hollow",
      "Ears",
      "Easter",
      "Sweet"
    ],
    "theme": "party"
  },
  {
    "word": "FOURTH OF JULY",
    "taboo": [
      "Fireworks",
      "Red White Blue",
      "Summer",
      "Flag"
    ],
    "theme": "party"
  },
  {
    "word": "PARADE FLOAT",
    "taboo": [
      "Decorate",
      "Truck",
      "Wave",
      "Street"
    ],
    "theme": "party"
  },
  {
    "word": "MARCHING BAND",
    "taboo": [
      "Drums",
      "Horns",
      "Walk",
      "Uniform"
    ],
    "theme": "party"
  },
  {
    "word": "BALLOON ANIMAL",
    "taboo": [
      "Twist",
      "Dog",
      "Clown",
      "Pop"
    ],
    "theme": "party"
  },
  {
    "word": "MAGICIAN HAT",
    "taboo": [
      "Rabbit",
      "Black",
      "Pull",
      "Trick"
    ],
    "theme": "party"
  },
  {
    "word": "CARD TRICK",
    "taboo": [
      "Pick",
      "Ace",
      "Shuffle",
      "Magician"
    ],
    "theme": "party"
  },
  {
    "word": "DISAPPEARING ACT",
    "taboo": [
      "Vanish",
      "Magic",
      "Gone",
      "Poof"
    ],
    "theme": "party"
  },
  {
    "word": "SCAVENGER HUNT",
    "taboo": [
      "List",
      "Find",
      "Clues",
      "Prize"
    ],
    "theme": "party"
  },
  {
    "word": "TREASURE HUNT",
    "taboo": [
      "Clues",
      "Map",
      "Find",
      "Gold"
    ],
    "theme": "party"
  },
  {
    "word": "PILLOW FIGHT",
    "taboo": [
      "Feathers",
      "Bed",
      "Soft",
      "Hit"
    ],
    "theme": "party"
  },
  {
    "word": "MOVIE NIGHT",
    "taboo": [
      "Popcorn",
      "Blanket",
      "Couch",
      "Screen"
    ],
    "theme": "party"
  },
  {
    "word": "GAME NIGHT",
    "taboo": [
      "Board",
      "Family",
      "Pizza",
      "Fun"
    ],
    "theme": "party"
  },
  {
    "word": "TALENT SHOW",
    "taboo": [
      "Sing",
      "Dance",
      "Stage",
      "School"
    ],
    "theme": "party"
  },
  {
    "word": "COSTUME CONTEST",
    "taboo": [
      "Best",
      "Prize",
      "Dress Up",
      "Judge"
    ],
    "theme": "party"
  },
  {
    "word": "FACE STICKERS",
    "taboo": [
      "Gems",
      "Cheek",
      "Sparkle",
      "Party"
    ],
    "theme": "party"
  },
  {
    "word": "TEMPORARY TATTOO",
    "taboo": [
      "Wet",
      "Arm",
      "Wash",
      "Sticker"
    ],
    "theme": "party"
  },
  {
    "word": "FRIENDSHIP BRACELET",
    "taboo": [
      "Beads",
      "Thread",
      "Wrist",
      "Best"
    ],
    "theme": "party"
  },
  {
    "word": "GIFT WRAP",
    "taboo": [
      "Paper",
      "Scissors",
      "Tape",
      "Present"
    ],
    "theme": "party"
  },
  {
    "word": "RIBBON BOW",
    "taboo": [
      "Curl",
      "Top",
      "Present",
      "Tie"
    ],
    "theme": "party"
  },
  {
    "word": "BIRTHDAY CARD",
    "taboo": [
      "Sign",
      "Envelope",
      "Money",
      "Read"
    ],
    "theme": "party"
  },
  {
    "word": "WISH",
    "taboo": [
      "Blow",
      "Candles",
      "Star",
      "Hope"
    ],
    "theme": "party"
  },
  {
    "word": "TRICK CANDLE",
    "taboo": [
      "Relight",
      "Blow",
      "Cake",
      "Joke"
    ],
    "theme": "party"
  },
  {
    "word": "ICE CREAM CAKE",
    "taboo": [
      "Cold",
      "Carvel",
      "Birthday",
      "Slice"
    ],
    "theme": "party"
  },
  {
    "word": "FROSTING",
    "taboo": [
      "Sweet",
      "Spread",
      "Cake",
      "Sugar"
    ],
    "theme": "party"
  },
  {
    "word": "SPRINKLES",
    "taboo": [
      "Rainbow",
      "Top",
      "Ice Cream",
      "Tiny"
    ],
    "theme": "party"
  },
  {
    "word": "BALL PIT",
    "taboo": [
      "Plastic",
      "Jump",
      "Colors",
      "Play"
    ],
    "theme": "party"
  },
  {
    "word": "WATER GUN",
    "taboo": [
      "Squirt",
      "Summer",
      "Soak",
      "Pool"
    ],
    "theme": "party"
  },
  {
    "word": "SPONGE TOSS",
    "taboo": [
      "Wet",
      "Bucket",
      "Throw",
      "Game"
    ],
    "theme": "party"
  },
  {
    "word": "CHEERS",
    "taboo": [
      "Clink",
      "Toast",
      "Cup",
      "Celebrate"
    ],
    "theme": "party"
  }
];
