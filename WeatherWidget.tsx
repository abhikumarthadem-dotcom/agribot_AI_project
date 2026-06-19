import { useWeather, getWeatherDescription, getWeatherEmoji } from "@/hooks/useWeather";
import { Thermometer, Droplets, Wind, MapPin, RefreshCw, LocateFixed } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function WeatherWidget() {
  const { state, retry } = useWeather();

  if (state.status === "idle" || state.status === "loading") {
    return (
      <div className="mx-3 mb-3 rounded-xl border border-border/50 bg-muted/30 p-3">
        <div className="flex items-center gap-2 text-xs text-muted-foreground animate-pulse">
          <LocateFixed className="w-3 h-3" />
          <span>Getting your weather…</span>
        </div>
      </div>
    );
  }

  if (state.status === "denied") {
    return (
      <div className="mx-3 mb-3 rounded-xl border border-border/50 bg-muted/30 p-3">
        <p className="text-xs text-muted-foreground mb-2">
          Allow location access to see local weather & farming tips.
        </p>
        <Button variant="outline" size="sm" className="h-6 text-xs w-full" onClick={retry}>
          <LocateFixed className="w-3 h-3 mr-1" /> Enable Location
        </Button>
      </div>
    );
  }

  if (state.status === "error") {
    return (
      <div className="mx-3 mb-3 rounded-xl border border-border/50 bg-muted/30 p-3">
        <p className="text-xs text-muted-foreground mb-2">{state.message}</p>
        <Button variant="outline" size="sm" className="h-6 text-xs w-full" onClick={retry}>
          <RefreshCw className="w-3 h-3 mr-1" /> Retry
        </Button>
      </div>
    );
  }

  const { data } = state;
  const emoji = getWeatherEmoji(data.weatherCode);
  const description = getWeatherDescription(data.weatherCode);

  return (
    <div className="mx-3 mb-3 rounded-xl border border-primary/20 bg-primary/5 p-3 space-y-2">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          <MapPin className="w-3 h-3 shrink-0" />
          <span className="truncate max-w-[120px]">{data.city}</span>
        </div>
        <button onClick={retry} className="text-muted-foreground hover:text-primary transition-colors">
          <RefreshCw className="w-3 h-3" />
        </button>
      </div>

      <div className="flex items-center gap-2">
        <span className="text-2xl">{emoji}</span>
        <div>
          <div className="text-xl font-bold text-foreground leading-none">{data.temperature}°C</div>
          <div className="text-xs text-muted-foreground">{description}</div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-1">
        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          <Droplets className="w-3 h-3 text-blue-400" />
          <span>{data.humidity}% humidity</span>
        </div>
        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          <Wind className="w-3 h-3 text-slate-400" />
          <span>{data.windSpeed} km/h</span>
        </div>
      </div>

      <div className="pt-1 border-t border-border/30">
        <p className="text-xs text-muted-foreground leading-relaxed">
          {getFarmingTip(data.weatherCode, data.temperature, data.humidity)}
        </p>
      </div>
    </div>
  );
}

function getFarmingTip(code: number, temp: number, humidity: number): string {
  if (code >= 61 && code <= 69) return "🌧️ Good day to stay off wet soil — avoid tilling or compacting waterlogged ground.";
  if (code >= 71 && code <= 79) return "❄️ Protect tender seedlings from frost damage today.";
  if (code >= 80 && code <= 99) return "⛈️ Avoid open field work during storms. Check for crop damage after.";
  if (temp > 35) return "🌡️ Very hot! Water crops early morning or evening to reduce evaporation.";
  if (temp > 28) return "☀️ Warm day — great for harvesting. Keep plants well-watered.";
  if (temp < 5) return "🥶 Near-freezing! Cover sensitive crops and avoid planting outdoors.";
  if (humidity > 80) return "💧 High humidity — watch for fungal diseases on leaves today.";
  if (humidity < 30) return "🏜️ Dry air — increase irrigation frequency to prevent wilting.";
  if (code === 0 || code <= 2) return "🌱 Great conditions for planting, spraying, or field work today!";
  return "🌿 Decent farming conditions today. Check soil moisture before watering.";
}
