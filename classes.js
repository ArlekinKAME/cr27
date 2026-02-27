class Clock {
  static hourFromSeconds(seconds) {
    return Math.floor(seconds / 3600);
  }
  static minutesFromSeconds(seconds) {
    return Math.floor((seconds % 3600) / 60);
  }
}

console.log(Clock.minutesFromSeconds(120)); 
console.log(Clock.hourFromSeconds(3600));  