import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Camera, Upload, Send, Loader2, CheckCircle, AlertOctagon, ScanLine } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Diagnosis() {
  const [step, setStep] = useState<"input" | "analyzing" | "result">("input");
  const [image, setImage] = useState<string | null>(null);

  const handleDiagnose = () => {
    setStep("analyzing");
    // Simulate AI processing
    setTimeout(() => {
      setStep("result");
    }, 2500);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <Layout>
      <h2 className="mb-6 font-heading text-2xl font-bold text-secondary">Diagnose Crop</h2>

      <AnimatePresence mode="wait">
        {step === "input" && (
          <motion.div
            key="input"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            <Tabs defaultValue="camera" className="w-full">
              <TabsList className="grid w-full grid-cols-2 mb-6">
                <TabsTrigger value="camera">Camera / Photo</TabsTrigger>
                <TabsTrigger value="text">Describe Issue</TabsTrigger>
              </TabsList>

              <TabsContent value="camera" className="mt-0">
                <Card className="border-dashed border-2 border-primary/20 bg-primary/5">
                  <CardContent className="flex flex-col items-center justify-center p-8 text-center h-64">
                    {image ? (
                      <div className="relative h-full w-full">
                        <img src={image} alt="Preview" className="h-full w-full object-contain rounded-md" />
                        <Button 
                          variant="secondary" 
                          size="sm" 
                          className="absolute bottom-2 right-2"
                          onClick={() => setImage(null)}
                        >
                          Retake
                        </Button>
                      </div>
                    ) : (
                      <>
                        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-sm text-primary">
                          <Camera className="h-8 w-8" />
                        </div>
                        <p className="mb-4 text-sm font-medium text-muted-foreground">
                          Take a photo of the affected leaf or upload from gallery
                        </p>
                        <div className="flex gap-2">
                          <Button variant="outline" className="relative overflow-hidden">
                            <input 
                              type="file" 
                              accept="image/*" 
                              className="absolute inset-0 opacity-0 cursor-pointer" 
                              onChange={handleImageUpload}
                            />
                            <Upload className="mr-2 h-4 w-4" />
                            Upload
                          </Button>
                          <Button onClick={() => setImage("https://placehold.co/600x400/png?text=Crop+Leaf+Sample")}>
                            Mock Camera
                          </Button>
                        </div>
                      </>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="text" className="mt-0">
                <Card>
                  <CardContent className="p-4">
                    <label className="block text-sm font-medium mb-2 text-secondary">
                      Describe the symptoms
                    </label>
                    <Textarea 
                      placeholder="e.g. Yellow spots on leaves, white powder, curling edges..." 
                      className="min-h-[150px] resize-none text-base"
                    />
                  </CardContent>
                </Card>
              </TabsContent>

              <Button 
                size="lg" 
                className="w-full mt-6 font-bold shadow-lg shadow-primary/20"
                onClick={handleDiagnose}
                disabled={!image && step === "input"} // Simplified logic for mockup
              >
                Start Diagnosis
              </Button>
            </Tabs>
          </motion.div>
        )}

        {step === "analyzing" && (
          <motion.div
            key="analyzing"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="flex flex-col items-center justify-center py-12 text-center"
          >
            <div className="relative mb-6">
              <div className="h-24 w-24 rounded-full border-4 border-primary/20 border-t-primary animate-spin" />
              <div className="absolute inset-0 flex items-center justify-center">
                <ScanLine className="h-8 w-8 text-primary animate-pulse" />
              </div>
            </div>
            <h3 className="text-xl font-bold text-secondary mb-2">Analyzing Crop Health...</h3>
            <p className="text-muted-foreground">Identifying potential diseases and pests</p>
          </motion.div>
        )}

        {step === "result" && (
          <motion.div
            key="result"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="mb-6 flex items-start gap-4 rounded-xl bg-red-50 p-4 border border-red-100">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-red-100 text-red-600">
                <AlertOctagon className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-red-900">Wheat Yellow Rust</h3>
                <p className="text-sm text-red-700">High severity detected. Immediate action recommended.</p>
              </div>
            </div>

            <div className="space-y-4">
              <Card>
                <CardContent className="p-4">
                  <h4 className="mb-3 flex items-center gap-2 font-heading font-semibold text-secondary">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    Recommended Treatment
                  </h4>
                  <ul className="ml-2 list-disc space-y-2 pl-4 text-sm text-muted-foreground">
                    <li>Spray <strong>Propiconazole (Tilt)</strong> 25 EC @ 1ml/liter of water.</li>
                    <li>Repeat after 15 days if symptoms persist.</li>
                    <li>Avoid excess nitrogen fertilizer.</li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4">
                  <h4 className="mb-2 font-heading font-semibold text-secondary">Why did this happen?</h4>
                  <p className="text-sm text-muted-foreground">
                    Caused by the fungus <em>Puccinia striiformis</em>. Favored by cool temperatures (10-15°C) and high humidity.
                  </p>
                </CardContent>
              </Card>

              <div className="flex gap-3">
                <Button className="flex-1" variant="outline" onClick={() => setStep("input")}>
                  New Diagnosis
                </Button>
                <Button className="flex-1">
                  Save Report
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </Layout>
  );
}
