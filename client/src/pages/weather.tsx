import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CloudRain, Sun, Wind, Droplets, ThermometerSun, Calendar, AlertTriangle, MapPin } from "lucide-react";

export default function Weather() {
  const forecast = [
    { day: "Today", icon: Sun, temp: "28°C", status: "Sunny", humidity: "45%" },
    { day: "Tomorrow", icon: Sun, temp: "30°C", status: "Hot", humidity: "40%" },
    { day: "Wed", icon: CloudRain, temp: "24°C", status: "Rain", humidity: "80%" },
    { day: "Thu", icon: CloudRain, temp: "23°C", status: "Rain", humidity: "85%" },
    { day: "Fri", icon: Sun, temp: "27°C", status: "Sunny", humidity: "50%" },
  ];

  const alerts = [
    { type: "Heat", desc: "High temperatures (35°C+). Irrigate in evening.", color: "bg-red-50" },
    { type: "Wind", desc: "Strong winds (25+ km/h). Don't spray pesticides.", color: "bg-orange-50" },
    { type: "Rain", desc: "Heavy rainfall expected. Ensure drainage.", color: "bg-blue-50" },
  ];

  return (
    <Layout>
      <h2 className="mb-6 font-heading text-2xl lg:text-3xl font-bold text-secondary">Weather & Alerts</h2>

      {/* Current Weather */}
      <Card className="mb-6 bg-gradient-to-br from-blue-500 to-blue-600 text-white border-none shadow-lg">
        <CardContent className="p-6 lg:p-8 relative overflow-hidden">
          <div className="flex justify-between items-start mb-4 lg:mb-8">
            <div>
              <h3 className="text-3xl lg:text-4xl font-bold mb-1">28°C</h3>
              <div className="flex items-center gap-1 text-white/90">
                <MapPin className="h-4 w-4" />
                <p className="font-medium text-sm lg:text-base">Odisha, India</p>
              </div>
            </div>
            <Sun className="h-16 w-16 lg:h-20 lg:w-20 text-yellow-300 animate-pulse" />
          </div>
          
          <div className="grid grid-cols-3 gap-4 text-center">
            <div className="bg-white/10 rounded-lg p-2 lg:p-3 backdrop-blur-sm">
              <Wind className="h-5 w-5 mx-auto mb-1 opacity-80" />
              <p className="text-xs opacity-80">Wind</p>
              <p className="font-bold text-sm">18 km/h</p>
            </div>
            <div className="bg-white/10 rounded-lg p-2 lg:p-3 backdrop-blur-sm">
              <Droplets className="h-5 w-5 mx-auto mb-1 opacity-80" />
              <p className="text-xs opacity-80">Humidity</p>
              <p className="font-bold text-sm">65%</p>
            </div>
            <div className="bg-white/10 rounded-lg p-2 lg:p-3 backdrop-blur-sm">
              <ThermometerSun className="h-5 w-5 mx-auto mb-1 opacity-80" />
              <p className="text-xs opacity-80">UV Index</p>
              <p className="font-bold text-sm">High</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Odisha Specific Alerts */}
      <div className="mb-6">
        <h3 className="mb-3 font-heading text-lg lg:text-xl font-bold text-secondary">Regional Alerts - Odisha</h3>
        <div className="space-y-3 grid lg:grid-cols-2 gap-4">
          {alerts.map((alert, i) => (
            <Card key={i} className={`border-l-4 border-l-orange-500 ${alert.color}`}>
              <CardContent className="p-4">
                <h4 className="font-bold text-secondary flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4" />
                  {alert.type}
                </h4>
                <p className="text-sm text-muted-foreground mt-1">{alert.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Forecast */}
      <div>
        <h3 className="mb-3 font-heading text-lg lg:text-xl font-bold text-secondary">5-Day Forecast</h3>
        <div className="space-y-3 lg:grid lg:grid-cols-2 gap-4">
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
              <div className="text-right">
                <span className="font-heading font-semibold text-secondary block">{day.temp}</span>
                <span className="text-xs text-muted-foreground">{day.humidity}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}
