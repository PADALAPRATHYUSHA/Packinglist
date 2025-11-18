

// Random item suggestion
const suggestions = [
    "Don’t forget your charger!",
    "Pack enough water!",
    "Take a light jacket!",
    "Keep your ID and documents safe!",
    "Carry a small first aid kit!"
];

// Every 10 seconds show suggestion in console
setInterval(() => {
    console.log("Travel Tip: " + suggestions[Math.floor(Math.random() * suggestions.length)]);
}, 10000);
