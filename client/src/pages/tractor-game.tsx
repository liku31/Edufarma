import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { Link } from "wouter";
import { RotateCcw, Trophy } from "lucide-react";

export default function TractorGame() {
  const [gameState, setGameState] = useState<"menu" | "playing" | "gameOver">("menu");
  const [tractorPos, setTractorPos] = useState(45);
  const [crops, setCrops] = useState<Array<{id: number, x: number, collected: boolean}>>([]);
  const [score, setScore] = useState(0);
  const [nextId, setNextId] = useState(0);
  const [gameTime, setGameTime] = useState(30);

  const startGame = () => {
    setScore(0);
    setTractorPos(45);
    setCrops([]);
    setGameTime(30);
    setNextId(0);
    setGameState("playing");
  };

  useEffect(() => {
    if (gameState !== "playing") return;

    const gameInterval = setInterval(() => {
      setCrops(prev => [...prev, {
        id: nextId + prev.length,
        x: Math.random() * 90,
        collected: false
      }]);
    }, 1200);

    return () => clearInterval(gameInterval);
  }, [gameState, nextId]);

  useEffect(() => {
    if (gameState !== "playing") return;

    if (gameTime <= 0) {
      setGameState("gameOver");
      if (score > 40) {
        confetti({ particleCount: 150, spread: 100 });
      }
      return;
    }

    const timer = setInterval(() => {
      setGameTime(prev => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [gameTime, gameState, score]);

  const handleKeyPress = (e: KeyboardEvent) => {
    if (gameState !== "playing") return;
    if (e.key === "ArrowLeft") setTractorPos(p => Math.max(0, p - 5));
    if (e.key === "ArrowRight") setTractorPos(p => Math.min(90, p + 5));
  };

  useEffect(() => {
    window.addEventListener("keydown", handleKeyPress);
    return () => window.removeEventListener("keydown", handleKeyPress);
  }, [gameState]);

  const collectCrop = (cropId: number) => {
    setCrops(prev => prev.map(c => c.id === cropId ? {...c, collected: true} : c));
    setScore(score + 5);
    confetti({ particleCount: 20, spread: 30 });
  };

  useEffect(() => {
    if (gameState !== "playing") return;
    
    crops.forEach(crop => {
      if (!crop.collected && Math.abs(crop.x - tractorPos) < 10) {
        collectCrop(crop.id);
      }
    });
  }, [tractorPos, crops, gameState]);

  return (
    <Layout>
      <div className="max-w-2xl mx-auto">
        <h2 className="mb-6 font-heading text-2xl lg:text-3xl font-bold text-secondary flex items-center gap-2">
          🚜 Tractor Harvest Game
        </h2>

        <AnimatePresence mode="wait">
          {gameState === "menu" && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="text-center space-y-6"
            >
              <Card className="bg-green-50 border-2 border-green-200">
                <CardContent className="p-8 text-center">
                  <div className="text-5xl mb-4">🚜</div>
                  <h3 className="font-heading text-2xl font-bold text-secondary mb-3">Drive & Harvest!</h3>
                  <p className="text-muted-foreground mb-6">
                    अपने ट्रैक्टर को चलाओ! / Drive your tractor!<br/>
                    Use arrow keys (left/right) to move and collect crops. 30 seconds to get as many as you can!
                  </p>
                  <div className="text-left bg-white p-4 rounded-lg space-y-2 text-sm mb-6">
                    <p><strong>⭐ Get 40 points or more to win!</strong></p>
                    <p>⬅️ ➡️ Use arrow keys to move tractor</p>
                    <p>🌾 Auto-collect when you touch crops</p>
                    <p>⏱️ 30 seconds to harvest</p>
                  </div>
                </CardContent>
              </Card>
              
              <Button size="lg" onClick={startGame} className="w-full">
                Start Game
              </Button>
            </motion.div>
          )}

          {gameState === "playing" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-4"
            >
              <div className="flex justify-between items-center">
                <div className="text-2xl font-bold text-secondary">Score: {score}</div>
                <div className={`text-lg font-bold ${gameTime > 10 ? "text-green-600" : gameTime > 5 ? "text-orange-600" : "text-red-600"}`}>
                  ⏱️ {gameTime}s
                </div>
              </div>

              <Card className="h-80 relative overflow-hidden bg-gradient-to-b from-green-100 to-yellow-50 border-2 border-green-300">
                <CardContent className="absolute inset-0 p-4 flex flex-col">
                  {/* Crops falling */}
                  <div className="relative flex-1">
                    {crops.filter(c => !c.collected).map((crop) => (
                      <motion.div
                        key={crop.id}
                        initial={{ y: -30, opacity: 1 }}
                        animate={{ y: 250 }}
                        transition={{ duration: 5 }}
                        className="absolute text-3xl"
                        style={{ left: `${crop.x}%` }}
                      >
                        🌾
                      </motion.div>
                    ))}
                  </div>

                  {/* Road */}
                  <div className="h-20 bg-gradient-to-r from-gray-300 to-gray-400 border-t-4 border-yellow-400 rounded-lg relative flex items-end justify-center pb-2">
                    <motion.div
                      animate={{ left: `${tractorPos}%` }}
                      transition={{ type: "spring", damping: 5 }}
                      className="text-5xl"
                      style={{ position: "absolute" }}
                    >
                      🚜
                    </motion.div>
                  </div>
                </CardContent>
              </Card>

              <div className="text-center text-sm text-muted-foreground">
                Move with arrow keys ⬅️ ➡️
              </div>
            </motion.div>
          )}

          {gameState === "gameOver" && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center space-y-6"
            >
              <div className="flex justify-center">
                {score >= 40 ? (
                  <Trophy className="h-24 w-24 text-yellow-500 animate-bounce" />
                ) : (
                  <div className="text-5xl">🚜</div>
                )}
              </div>

              <div>
                <h3 className="font-heading text-3xl font-bold text-secondary mb-2">
                  {score >= 40 ? "🎉 Excellent!" : "Good Effort!"}
                </h3>
                <p className="text-5xl font-bold text-primary">{score}</p>
                <p className="text-muted-foreground">Crops Harvested</p>
              </div>

              <Card className="bg-green-50 border-2 border-green-200">
                <CardContent className="p-6 text-left space-y-2">
                  <p className="font-bold text-secondary">💡 Farmer's Tip:</p>
                  <p className="text-sm text-muted-foreground">
                    सही समय पर कटाई महत्वपूर्ण है! / Timely harvesting is crucial! This game teaches you the importance of quick, efficient harvesting to minimize crop loss.
                  </p>
                </CardContent>
              </Card>

              <div className="flex gap-3 flex-col lg:flex-row">
                <Button onClick={startGame} className="flex-1">
                  <RotateCcw className="mr-2 h-4 w-4" />
                  Play Again
                </Button>
                <Link href="/learn">
                  <Button variant="outline" className="flex-1">
                    Back to Games
                  </Button>
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Layout>
  );
}
