/* =====================================================
   Pet Simulator - Your Unit 9 Project
   =====================================================

   Your mission: Build a virtual pet app using classes!

   The default scaffold is a Pet Simulator with 3+ pets,
   each having stats (happiness, hunger, energy) and
   actions (feed, play, sleep). The buttons update the
   pet's state, and the page updates to show the change.

   You can also build YOUR OWN class-based app. Some ideas:
   - Habit Tracker (Habit class with toggle/reset methods)
   - Flashcard App (Card class with flip method)
   - Shopping Cart (Product class + addToCart)
   - Battle Game (Player + Enemy classes that fight)
   - Quiz App (Question class with checkAnswer)
   - Card Deck (Card class, shuffle, draw)

   Requirements:
   - Define at least 1 custom class with class keyword
   - Constructor with 3+ properties
   - 2+ custom methods
   - Create 3+ instances
   - Loop to display all instances
   - 1+ user interaction that affects the objects
   - Visible DOM output based on state changes
   ===================================================== */


// =====================================================
// STEP 1: Define the Pet class
// =====================================================
// Hint: Use the class keyword. The constructor should take:
// - name (string, like "Buddy")
// - emoji (string, like "\ud83d\udc36")
// - type (string, like "Dog")
//
// Set these starting stats inside the constructor:
// - happiness = 70
// - hunger = 30
// - energy = 80
//
// Example structure:
// class Pet {
//   constructor(name, emoji, type) {
//     this.name = name;
//     this.emoji = emoji;
//     // ... etc
//     this.happiness = 70;
//     // ... etc
//   }
// }
//
// Write your code here:
class Pet {
   constructor(name, emoji, type, happiness, hunger, energy) {
      this.name = name;
      this.emoji = emoji;
      this.type= type;
      this.happiness = happiness;
      this.hunger = hunger;
      this.energy = energy;
   }

   feed() {
      this.hunger = Math.max(0, this.hunger - 20);
      this.happiness = Math.min(100, this.happiness + 5);
}

   play() {
      this.happiness = Math.min(100, this.happiness + 15);
      this.energy = Math.max(0, this.energy - 20);
      this.hunger = Math.min(100, this.hunger + 10);
   }

   sleep () {
      this.energy = 100;
      this.hunger = Math.min(100, this.hunger + 15);
      this.happiness = Math.max(0, this.happiness - 5);
   }
   
   getMood () {
      if (this.happiness >= 70) {
         return "happy";
      } else if (this.happiness >= 40) {
         return "okay";
      } else {
         return "sad";
      }
   }
}




// =====================================================
// STEP 2: Add methods to the Pet class
// =====================================================
// Add these methods INSIDE the class (after constructor):
//
// feed() {
//   - Decrease hunger by 20 (don't go below 0)
//   - Increase happiness by 5 (don't go above 100)
// }
//
// play() {
//   - Increase happiness by 15 (don't go above 100)
//   - Decrease energy by 20 (don't go below 0)
//   - Increase hunger by 10 (don't go above 100)
// }
//
// sleep() {
//   - Restore energy to 100
//   - Increase hunger by 15 (don't go above 100)
// }
//
// getMood() {
//   - If happiness >= 70, return "happy"
//   - Else if happiness >= 40, return "okay"
//   - Else, return "sad"
// }
//
// Hint for clamping values: Math.max(0, value) keeps it at 0+
// Math.min(100, value) keeps it at 100 or below.
//
// Example: this.hunger = Math.max(0, this.hunger - 20);
//
// Write your methods here (still inside the class!):

//Methods for the Pet class
//    feed() {
//       this.hunger = Math.max(0, this.hunger - 20);
//       this.happiness = Math.min(100, this.happiness + 5);
// }

//    play() {
//       this.happiness = Math.min(100, this.happiness + 15);
//       this.energy = Math.max(0, this.energy - 20);
//       this.hunger = Math.min(100, this.hunger + 10);
//    }

//    sleep () {
//       this.energy = 100;
//       this.hunger = Math.min(100, this.hunger + 15);
//    }
   
//    getMood () {
//       if (this.happiness >= 70) {
//          return "happy";
//       } else if (this.happiness >= 40) {
//          return "okay";
//       } else {
//          return "sad";
//       }

//    }


// =====================================================
// STEP 3: Create at least 3 pet instances
// =====================================================
// Hint: Use 'new Pet(...)' with different names, emojis, types.
// Store them in an array called 'pets'.
//
// Some emoji options: \ud83d\udc36 \ud83d\udc31 \ud83d\udc30 \ud83d\udc39 \ud83d\udc3c \ud83e\udd8a \ud83d\udc18 \ud83d\udc09 \ud83d\udc7e
//
// Example:
// let pets = [
//   new Pet("Buddy", "\ud83d\udc36", "Dog"),
//   new Pet("Whiskers", "\ud83d\udc31", "Cat"),
//   new Pet("Sparky", "\ud83d\udc09", "Dragon")
// ];
//
// Write your code here:

let pets = [
  new Pet("Rex", "\ud83d\udc36", "Dog", 70, 30, 80),
  new Pet("Smokey", "\ud83d\udc31", "Cat", 70, 30, 80),
  new Pet("Phoenix", "\ud83d\udc09", "Dragon", 70, 30, 80)
];


// =====================================================
// STEP 4: Write a function that displays one pet
// =====================================================
// This is the heavy-lifting function. It takes a pet object
// and creates a card with the pet's stats and buttons.
//
// Hint: Use createElement and innerHTML for the inside.
//
// function renderPet(pet) {
//   let card = document.createElement("div");
//   card.className = "pet-card";
//   card.innerHTML = `
//     <span class="pet-emoji">${pet.emoji}</span>
//     <h2 class="pet-name">${pet.name}</h2>
//     <p class="pet-type">${pet.type}</p>
//
//     <div class="stat-row">
//       <span class="stat-label">\ud83d\ude0a Happy</span>
//       <div class="stat-bar"><div class="stat-fill happiness" style="width: ${pet.happiness}%"></div></div>
//       <span class="stat-value">${pet.happiness}</span>
//     </div>
//
//     <!-- Repeat for hunger and energy -->
//
//     <div class="mood ${pet.getMood()}">Feeling ${pet.getMood()}!</div>
//
//     <div class="button-row">
//       <button class="action-btn feed-btn">Feed</button>
//       <button class="action-btn play-btn">Play</button>
//       <button class="action-btn sleep-btn">Sleep</button>
//     </div>
//   `;
//
//   // Add event listeners to the buttons
//   card.querySelector(".feed-btn").addEventListener("click", () => {
//     pet.feed();
//     refreshAllPets();   // re-render to show updated stats
//   });
//   // ... same for play-btn and sleep-btn
//
//   return card;
// }
//
// Write your renderPet function here:

function renderPet(pet) {
  let card = document.createElement("div");
  card.className = "pet-card";
  card.innerHTML = `
    <span class="pet-emoji">${pet.emoji}</span>
    <h2 class="pet-name">${pet.name}</h2>
    <p class="pet-type">${pet.type}</p>

    <div class="stat-row">
      <span class="stat-label">\ud83d\ude0a Happy</span>
      <div class="stat-bar"><div class="stat-fill happiness" style="width: ${pet.happiness}%"></div></div>
      <span class="stat-value">${pet.happiness}</span>
    </div>

    <!-- Repeat for hunger and energy -->

   <div class="stat-row">
      <span class="stat-label">\uD83C\uDF54 Hunger</span>
      <div class="stat-bar"><div class="stat-fill hunger" style="width: ${pet.hunger}%"></div></div>
      <span class="stat-value">${pet.hunger}</span>
    </div>

   <div class="stat-row">
      <span class="stat-label">\uD83D\uDD0B Energy</span>
      <div class="stat-bar"><div class="stat-fill energy" style="width: ${pet.energy}%"></div></div>
      <span class="stat-value">${pet.energy}</span>
    </div>

<div class="mood ${pet.getMood()}">Feeling ${pet.getMood()}!</div>

    <div class="button-row">
      <button class="action-btn feed-btn">Feed</button>
      <button class="action-btn play-btn">Play</button>
      <button class="action-btn sleep-btn">Sleep</button>
    </div>
  `;

  // Add event listeners to the buttons
card.querySelector(".feed-btn").addEventListener("click", () => {
    pet.feed();
    refreshAllPets();   
  });

card.querySelector(".play-btn").addEventListener("click", () => {
    pet.play();
    refreshAllPets();   
  });

card.querySelector(".sleep-btn").addEventListener("click", () => {
    pet.sleep();
    refreshAllPets();   
  });

  return card;
}


// =====================================================
// STEP 5: Write a function that refreshes all pets
// =====================================================
// Hint:
// function refreshAllPets() {
//   let container = document.getElementById("petContainer");
//   container.innerHTML = "";  // clear old display
//   pets.forEach(pet => {
//     container.appendChild(renderPet(pet));
//   });
// }
//
// Then call refreshAllPets() at the bottom of your script
// to show the pets when the page first loads.
//
// Write your code here:

function refreshAllPets() {
  let container = document.getElementById("petContainer");
  container.innerHTML = "";  // clear old display
  pets.forEach(pet => {
    container.appendChild(renderPet(pet));
  });
}

refreshAllPets()
// =====================================================
// BONUS CHALLENGES (Pick at least 1!)
// =====================================================
//
// BONUS 1: Add new pets via a form
// Add an HTML form with name + emoji inputs. On submit, create
// a new Pet, push it to the array, refresh display.
//
//
// BONUS 2: Time decay
// Use setInterval to slowly drain stats every 5 seconds.
// (happiness goes down, hunger goes up, energy goes down)
// Refresh the display each tick.

setInterval(() => {
  pets.forEach((pet) => {
    pet.happiness = Math.max(0, pet.happiness - 3);
    pet.hunger = Math.min(100, pet.hunger + 7);
    pet.energy = Math.max(0, pet.energy - 4);

    // Extra penalty when very hungry
    if (pet.hunger >= 80) {
      pet.happiness = Math.max(0, pet.happiness - 2);
    }
  });

  refreshAllPets();
}, 5000);

// BONUS 3: Second class
// Make a Food class with name, fillAmount, happinessBoost.
// Then update feed() to take a food argument.
//
//
// BONUS 4: Save with localStorage
// Save the pets array to localStorage so it persists when
// the page reloads. (Note: you'll need to convert pet
// objects to and from JSON since classes don't serialize
// directly.)



// =====================================================
// DONE! Save and open index.html.
// Test:
// - All 3 pets show up with their starting stats
// - Click Feed - hunger goes down, happiness goes up a bit
// - Click Play - happiness goes up, energy goes down
// - Click Sleep - energy maxes out
// - Stats stay between 0 and 100
// - Mood label changes color based on happiness
//
// You just built a real OOP app! \ud83c\udfc6
// =====================================================
