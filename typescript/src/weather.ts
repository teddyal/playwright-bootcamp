// Assignment: Extended Weather Check
// Create the following variables:

// Name of the city.
// Current temperature.
// Is it raining or not.
// Current wind speed in km/h.
// Is the sky clear and sunny?

// Additionally, we'll:
// Print the report
// Include dynamic weather advice based on the temperature and weather conditions.

let cityName: String = "Toronto";
let temparature: number = 10;
let windSpeed: number = 25.5;
let isRaining: boolean = false;
let isSunny: boolean = true;

let adviceMessage: String;

if(isRaining){
    adviceMessage = "Please don`t forget your umbrella!";
}
else if(isSunny && temparature > 15){
    adviceMessage = "The weather is great, go for a walk!";
}
else if (temparature < 0){
    adviceMessage = "It's freezing outside! Dress warmly!"
}
else {
    adviceMessage = "The weather is nice";
}

// console.log("The report is for " + cityName + "......");

console.log(`
    Weather report for ${cityName}
    - Temperature: ${temparature} degrees celcius
    - Wind speed: ${windSpeed} km/h
    - Advice: ${adviceMessage}
    `);
