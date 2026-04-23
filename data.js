var jackets = [
  { name: "Jacket 1", image: "Jacket 5.png",  warmth: 5, style: "casual", color: "light",  vibe: "normal"     },
  { name: "Jacket 2", image: "Jacket 01.png", warmth: 4, style: "cozy",   color: "drak",   vibe: "cozy"       },
  { name: "Jacket 3", image: "Jacket 3.png",  warmth: 3, style: "casual", color: "dark",   vibe: "happy"      },
  { name: "Jacket 4", image: "Jacket 4.png",  warmth: 1, style: "sporty", color: "bright", vibe: "cool"       },
  { name: "Jacket 5", image: "Jacket 2.png",  warmth: 1, style: "formal", color: "dark",   vibe: "confident"  }
];

var questions = [
  { id: "temperature", text: "What is the temperature outside?", type: "slider", min: -20, max: 20, unit: "C", defaultVal: 0 },
  
  { id: "wind", text: "How windy is it?", type: "pills",
    options: [ { label: "Very windy", value: "high" }, 
               { label: "A little", value: "medium" }, 
               { label: "Calm", value: "none" } ] },
  
  { id: "precipitation", text: "Is it raining or snowing?", type: "pills",
    options: [ { label: "Rain", value: "rain" }, 
               { label: "Snow", value: "snow" }, 
               { label: "Clear", value: "none" } ] },
  
  { id: "activity", text: "What are you doing today?", type: "pills",
    options: [ { label: "Work / School", value: "formal" }, 
               { label: "Errands", value: "casual" }, 
               { label: "Exercise", value: "sporty" }, 
               { label: "Staying in", value: "cozy" } ] },
  
  { id: "feeling", text: "How are you feeling today?", type: "pills",
    options: [ { label: "Confident", value: "confident" }, 
               { label: "Sad", value: "sad" }, 
               { label: "Excited", value: "excited" }, 
               { label: "Down", value: "down" }, 
               { label: "Normal", value: "normal" } ] },
  
  { id: "wantToFeel", text: "How do you want to feel?", type: "pills",
    options: [ { label: "Powerful", value: "confident" }, 
               { label: "Cozy", value: "cozy" }, 
               { label: "Cool", value: "cool" }, 
               { label: "Happy", value: "happy" }, 
               { label: "Invisible", value: "normal" } ] },

  { id: "howLong", text: "How long will you be outside?", type: "pills",
    options: [ { label: "A few minutes", value: "short" }, 
               { label: "An hour or two", value: "medium" }, 
               { label: "Most of the day", value: "long" } ] },

  { id: "priority", text: "What matters more right now?", type: "pills",
    options: [ { label: "Staying warm", value: "warmth" }, 
               { label: "Looking good", value: "style" }, 
               { label: "Both equally", value: "both" } ] }
];
