import * as SunCalc from 'suncalc';

export interface DayNightData {
  dayState: string;
  sunrise: string;
  sunset: string;
  twilight: string;
}

class DayNightServiceClass {
  
  public getDayNightData(latitude: number, longitude: number, date: Date = new Date()): DayNightData {
    const times = SunCalc.getTimes(date, latitude, longitude);
    
    // Determine current day state based on the current time vs sun times
    let dayState = 'Night';
    const now = date.getTime();
    
    if (now > times.sunrise.getTime() && now < times.sunset.getTime()) {
      dayState = 'Day';
    } else if (now > times.dawn.getTime() && now < times.sunrise.getTime()) {
      dayState = 'Dawn';
    } else if (now > times.sunset.getTime() && now < times.dusk.getTime()) {
      dayState = 'Dusk';
    }

    if (now > times.goldenHour.getTime() && now < times.sunset.getTime()) {
      dayState = 'Golden Hour';
    } else if (now > times.sunrise.getTime() && now < times.goldenHourEnd.getTime()) {
      dayState = 'Golden Hour';
    }

    // Format times
    const formatTime = (d: Date) => {
      if (isNaN(d.getTime())) return 'N/A';
      return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });
    };

    return {
      dayState,
      sunrise: formatTime(times.sunrise),
      sunset: formatTime(times.sunset),
      twilight: formatTime(times.dusk)
    };
  }
}

export const DayNightService = new DayNightServiceClass();
