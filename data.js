// Näidisandmed. Kuupäevad arvutab app.js tänasest päevast.
// days: [min °C, max °C, ilmatüüp, sademed mm], esimene rida on täna.
// Ilmatüübid: clear, cloudy, rain, snow

const CITIES = [
  {
    name: "Narva", wind: 5, humidity: 88,
    days: [
      [-9, -4, "snow", 3.2], [-12, -6, "cloudy", 0], [-15, -8, "clear", 0],
      [-11, -5, "cloudy", 0.1], [-6, -1, "snow", 4.5], [-3, 1, "snow", 2.1], [-1, 2, "rain", 3.8],
    ],
  },
  {
    name: "Jõhvi", wind: 4, humidity: 85,
    days: [
      [-10, -5, "cloudy", 0.2], [-13, -7, "clear", 0], [-16, -9, "clear", 0],
      [-12, -6, "snow", 1.4], [-7, -2, "snow", 5.0], [-4, 0, "cloudy", 0.3], [-2, 1, "rain", 2.9],
    ],
  },
  {
    name: "Tallinn", wind: 8, humidity: 82,
    days: [
      [-4, 0, "cloudy", 0.1], [-6, -2, "snow", 2.4], [-8, -3, "clear", 0],
      [-5, -1, "cloudy", 0], [-2, 2, "rain", 4.1], [0, 3, "rain", 6.3], [0, 4, "cloudy", 0.4],
    ],
  },
  {
    name: "Tartu", wind: 3, humidity: 79,
    days: [
      [-11, -5, "clear", 0], [-14, -7, "clear", 0], [-13, -6, "cloudy", 0],
      [-9, -4, "snow", 3.6], [-5, -1, "snow", 2.8], [-3, 1, "cloudy", 0.2], [-1, 2, "rain", 3.3],
    ],
  },
  {
    name: "Pärnu", wind: 7, humidity: 91,
    days: [
      [-1, 3, "rain", 5.2], [-3, 1, "cloudy", 0.3], [-6, -1, "clear", 0],
      [-4, 0, "snow", 1.9], [-1, 2, "rain", 3.0], [1, 4, "rain", 4.7], [1, 5, "cloudy", 0.1],
    ],
  },
  {
    name: "Haapsalu", wind: 9, humidity: 86,
    days: [
      [-2, 2, "cloudy", 0], [-4, 0, "snow", 1.2], [-6, -2, "clear", 0],
      [-3, 1, "cloudy", 0.2], [0, 3, "rain", 4.4], [1, 4, "rain", 5.8], [1, 4, "clear", 0],
    ],
  },
];
