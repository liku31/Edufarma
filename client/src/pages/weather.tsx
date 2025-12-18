import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CloudRain, Sun, Wind, Droplets, ThermometerSun, Calendar } from "lucide-react";

export default function Weather() {
  const forecast = [
    { day: "Today", icon: Sun, temp: "28°C", status: "Sunny" },
    { day: "Tomorrow", icon: Sun, temp: "30°C", status: "Hot" },
    { day: "Wed", icon: CloudRain, temp: "24°C", status: "Rain" },
    { day: "Thu", icon: CloudRain, temp: "23°C", status: "Rain" },
    { day: "Fri", icon: Sun, temp: "27°C", status: "Sunny" },
  ];

  return (
    <Layout>
      <h2 className="mb-6 font-heading text-2xl font-bold text-secondary">Weather & Alerts</h2>

      {/* Current Weather */}
      <Card className="mb-6 bg-gradient-to-br from-blue-500 to-blue-600 text-white border-none shadow-lg">
        <CardContent className="p-6">
          <div className="flex justify-between items-start mb-8">
            <div>
              <h3 className="text-3xl font-bold mb-1">28°C</h3>
              <p className="opacity-90 font-medium">Ludhiana, Punjab</p>
            </div>
            <Sun className="h-12 w-12 text-yellow-300 animate-pulse" />
          </div>
          
          <div className="grid grid-cols-3 gap-4 text-center">
            <div className="bg-white/10 rounded-lg p-2 backdrop-blur-sm">
              <Wind className="h-5 w-5 mx-auto mb-1 opacity-80" />
              <p className="text-xs opacity-80">Wind</p>
              <p className="font-bold text-sm">12 km/h</p>
            </div>
            <div className="bg-white/10 rounded-lg p-2 backdrop-blur-sm">
              <Droplets className="h-5 w-5 mx-auto mb-1 opacity-80" />
              <p className="text-xs opacity-80">Humidity</p>
              <p className="font-bold text-sm">65%</p>
            </div>
            <div className="bg-white/10 rounded-lg p-2 backdrop-blur-sm">
              <ThermometerSun className="h-5 w-5 mx-auto mb-1 opacity-80" />
              <p className="text-xs opacity-80">UV Index</p>
              <p className="font-bold text-sm">High</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Alerts */}
      <div className="mb-6">
        <h3 className="mb-3 font-heading text-lg font-bold text-secondary">Farming Alerts</h3>
        <Card className="border-l-4 border-l-destructive bg-red-50/50">
          <CardContent className="p-4">
            <h4 className="font-bold text-red-900 flex items-center gap-2">
              <ThermometerSun className="h-4 w-4" />
              Heat Wave Warning
            </h4>
            <p className="text-sm text-red-800 mt-1">
              Temperatures expected to rise above 35°C. Irrigate crops in the evening to maintain soil moisture.
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Forecast */}
      <div>
        <h3 className="mb-3 font-heading text-lg font-bold text-secondary">5-Day Forecast</h3>
        <div className="space-y-3">
          {forecast.map((day, i) => (
            <div key={i} className="flex items-center justify-between rounded-xl bg-white p-4 shadow-sm border border-border/50">
              <div className="flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted text-secondary">
                  <day.icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-bold text-secondary">{day.day}</p>
                  <p className="text-xs text-muted-foreground">{day.status}</p>
                </div>
              </div>
              <span className="font-heading font-semibold text-secondary">{day.temp}</span>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}
