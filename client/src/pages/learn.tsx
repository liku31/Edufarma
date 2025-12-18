import Layout from "@/components/Layout";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Trophy, Star, BookOpen, ChevronRight, Sprout, CloudRain } from "lucide-react";
import { Link } from "wouter";

export default function Learn() {
  const games = [
    {
      id: "disease",
      title: "Crop Doctor",
      desc: "Identify diseases correctly",
      icon: Sprout,
      color: "text-green-600",
      bg: "bg-green-100",
      progress: 60,
    },
    {
      id: "soil",
      title: "Soil Master",
      desc: "Fertilizer & soil knowledge",
      icon: Trophy,
      color: "text-amber-600",
      bg: "bg-amber-100",
      progress: 30,
    },
    {
      id: "weather",
      title: "Weather Wise",
      desc: "Predict & prepare",
      icon: CloudRain,
      color: "text-blue-600",
      bg: "bg-blue-100",
      progress: 0,
    },
  ];

  return (
    <Layout>
      <div className="mb-6 flex items-center justify-between">
        <h2 className="font-heading text-2xl font-bold text-secondary">Learn & Play</h2>
        <div className="flex items-center gap-1 rounded-full bg-accent px-3 py-1 text-sm font-bold text-accent-foreground shadow-sm">
          <Star className="h-4 w-4 fill-current" />
          <span>250 Pts</span>
        </div>
      </div>

      {/* Daily Challenge */}
      <Card className="mb-8 overflow-hidden border-none bg-secondary text-white shadow-md">
        <CardContent className="p-6 relative overflow-hidden">
          <div className="relative z-10">
            <h3 className="text-lg font-bold mb-1">Daily Challenge</h3>
            <p className="text-white/80 text-sm mb-4">Quiz: Best time to water wheat?</p>
            <Link href="/game/daily">
              <Button size="sm" variant="secondary" className="bg-white text-secondary hover:bg-white/90">
                Play Now
              </Button>
            </Link>
          </div>
          <Trophy className="absolute -bottom-4 -right-4 h-32 w-32 text-white/10 rotate-12" />
        </CardContent>
      </Card>

      {/* Game Modules */}
      <h3 className="mb-4 font-heading text-lg font-bold text-secondary">Training Modules</h3>
      <div className="grid gap-4">
        {games.map((game) => (
          <Link key={game.id} href={`/game/${game.id}`}>
            <Card className="group cursor-pointer transition-all hover:shadow-md">
              <CardContent className="flex items-center p-4">
                <div className={`flex h-14 w-14 items-center justify-center rounded-2xl ${game.bg} ${game.color} mr-4 transition-transform group-hover:scale-105`}>
                  <game.icon className="h-7 w-7" />
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-center mb-1">
                    <h4 className="font-bold text-secondary">{game.title}</h4>
                    {game.progress > 0 && (
                      <span className="text-xs font-medium text-muted-foreground">{game.progress}%</span>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground mb-2">{game.desc}</p>
                  <Progress value={game.progress} className="h-1.5" />
                </div>
                <ChevronRight className="ml-4 h-5 w-5 text-muted-foreground/30" />
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </Layout>
  );
}
