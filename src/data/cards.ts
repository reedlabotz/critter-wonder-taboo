import type { Card, ThemeInfo, ThemeId } from "../types";

export const APP_VERSION = "v10";

export const TEAM_PRESETS: ReadonlyArray<{ name: string; emoji: string }> = [
  { name: "Team Tigers", emoji: "🐯" },
  { name: "Team Penguins", emoji: "🐧" },
  { name: "Team Lions", emoji: "🦁" },
  { name: "Team Pandas", emoji: "🐼" },
  { name: "Team Foxes", emoji: "🦊" },
  { name: "Team Frogs", emoji: "🐸" }
];

export const THEMES: Record<ThemeId, ThemeInfo> = {
  all: { id: "all", label: "All Decks (240 Cards)", emoji: "🎲" },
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
  }
];
