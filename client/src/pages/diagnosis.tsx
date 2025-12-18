import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Camera, Upload, CheckCircle, AlertOctagon, ScanLine, Volume2, Loader2 } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Diagnosis() {
  const [step, setStep] = useState<"input" | "analyzing" | "result">("input");
  const [image, setImage] = useState<string | null>(null);
  const [textInput, setTextInput] = useState("");
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [language, setLanguage] = useState<"en" | "hi">("en");

  const diagnosis = {
    disease: "Wheat Yellow Rust",
    severity: "High",
    description: "गेहूं की पत्तियों पर पीले रंग का संक्रमण / Yellow powder-like substance on wheat leaves",
    cause: "Caused by the fungus Puccinia striiformis. Favored by cool temperatures (10-15°C) and high humidity.",
    treatment: [
      "Spray Propiconazole (Tilt) 25 EC @ 1ml/liter of water.",
      "Repeat after 15 days if symptoms persist.",
      "Avoid excess nitrogen fertilizer.",
      "नीम का तेल स्प्रे करें / Use neem oil spray.",
    ]
  };

  const handleDiagnose = () => {
    if (!image && !textInput) return;
    setStep("analyzing");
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

  const downloadPDF = () => {
    const content = `EduFarma AI - Crop Diagnosis Report
=====================================

Disease: ${diagnosis.disease}
Severity: ${diagnosis.severity}

Description:
${diagnosis.description}

Cause:
${diagnosis.cause}

Treatment:
${diagnosis.treatment.join('\n')}

Date: ${new Date().toLocaleDateString()}

---
Download PDF via text format. Use a PDF converter app to save this as PDF.`;

    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "diagnosis-report.txt";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const speakDiagnosis = () => {
    setIsSpeaking(true);
    const text = language === "hi" 
      ? `बीमारी: ${diagnosis.disease}। कारण: ${diagnosis.cause}। उपचार: ${diagnosis.treatment.join("। ")}`
      : `Disease: ${diagnosis.disease}. Cause: ${diagnosis.cause}. Treatment: ${diagnosis.treatment.join(". ")}`;

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = language === "hi" ? "hi-IN" : "en-US";
    utterance.rate = 0.9;
    utterance.onend = () => setIsSpeaking(false);
    window.speechSynthesis.speak(utterance);
  };

  return (
    <Layout>
      <h2 className="mb-6 font-heading text-2xl lg:text-3xl font-bold text-secondary">Diagnose Crop</h2>

      <AnimatePresence mode="wait">
        {step === "input" && (
          <motion.div
            key="input"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="max-w-4xl"
          >
            <Tabs defaultValue="camera" className="w-full">
              <TabsList className="grid w-full grid-cols-2 mb-6">
                <TabsTrigger value="camera">Camera / Photo</TabsTrigger>
                <TabsTrigger value="text">Describe Issue</TabsTrigger>
              </TabsList>

              <TabsContent value="camera" className="mt-0">
                <Card className="border-dashed border-2 border-primary/20 bg-primary/5">
                  <CardContent className="flex flex-col items-center justify-center p-8 text-center h-80 lg:h-96">
                    {image ? (
                      <div className="relative h-full w-full flex items-center justify-center">
                        <img src={image} alt="Preview" className="max-h-full max-w-full object-contain rounded-md" />
                        <Button 
                          variant="secondary" 
                          size="sm" 
                          className="absolute bottom-4 right-4"
                          onClick={() => setImage(null)}
                        >
                          Retake
                        </Button>
                      </div>
                    ) : (
                      <>
                        <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-white shadow-sm text-primary">
                          <Camera className="h-10 w-10" />
                        </div>
                        <p className="mb-6 text-base font-medium text-muted-foreground max-w-xs">
                          Take a photo of the affected leaf or upload from gallery
                        </p>
                        <div className="flex gap-3 flex-wrap justify-center">
                          <Button variant="outline" className="relative overflow-hidden">
                            <input 
                              type="file" 
                              accept="image/*" 
                              className="absolute inset-0 opacity-0 cursor-pointer" 
                              onChange={handleImageUpload}
                            />
                            <Upload className="mr-2 h-4 w-4" />
                            Upload Photo
                          </Button>
                          <Button onClick={() => setImage("https://placehold.co/400x300/png?text=Crop+Disease+Sample")}>
                            📸 Try Sample
                          </Button>
                        </div>
                      </>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="text" className="mt-0">
                <Card>
                  <CardContent className="p-6 lg:p-8">
                    <label className="block text-sm font-medium mb-3 text-secondary">
                      Describe the symptoms (Hindi or English)
                    </label>
                    <Textarea 
                      placeholder="e.g. Yellow spots on leaves, white powder, curling edges... / पत्तियों पर पीले धब्बे, सफेद पाउडर..." 
                      className="min-h-[200px] resize-none text-base"
                      value={textInput}
                      onChange={(e) => setTextInput(e.target.value)}
                    />
                  </CardContent>
                </Card>
              </TabsContent>

              <Button 
                size="lg" 
                className="w-full mt-8 font-bold shadow-lg shadow-primary/20"
                onClick={handleDiagnose}
                disabled={!image && !textInput}
              >
                🔍 Start Diagnosis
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
            className="flex flex-col items-center justify-center py-16 text-center"
          >
            <div className="relative mb-8">
              <div className="h-28 w-28 rounded-full border-4 border-primary/20 border-t-primary animate-spin" />
              <div className="absolute inset-0 flex items-center justify-center">
                <ScanLine className="h-10 w-10 text-primary animate-pulse" />
              </div>
            </div>
            <h3 className="text-2xl font-bold text-secondary mb-3">Analyzing Crop Health...</h3>
            <p className="text-muted-foreground">Using AI to identify diseases and pests</p>
          </motion.div>
        )}

        {step === "result" && (
          <motion.div
            key="result"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl"
          >
            <div className="mb-6 flex items-center gap-3 flex-wrap">
              <select 
                value={language} 
                onChange={(e) => setLanguage(e.target.value as "en" | "hi")}
                className="px-4 py-2 rounded-lg border border-primary/30 bg-white text-sm font-medium text-secondary hover:border-primary transition-colors"
              >
                <option value="en">🇬🇧 English</option>
                <option value="hi">🇮🇳 हिंदी</option>
              </select>
              <Button 
                variant="outline" 
                size="sm"
                onClick={speakDiagnosis}
                disabled={isSpeaking}
                className="gap-2"
              >
                <Volume2 className="h-4 w-4" />
                {isSpeaking ? "Speaking..." : "🔊 Speak"}
              </Button>
            </div>

            <div className="mb-6 flex items-start gap-4 rounded-xl bg-red-50 p-4 lg:p-6 border-2 border-red-200">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-red-100 text-red-600 text-xl">
                ⚠️
              </div>
              <div>
                <h3 className="text-lg font-bold text-red-900">{diagnosis.disease}</h3>
                <p className="text-sm text-red-700 mt-1">Severity: {diagnosis.severity}</p>
              </div>
            </div>

            <div className="space-y-4 lg:grid lg:grid-cols-2 lg:gap-4">
              <Card className="lg:col-span-2">
                <CardContent className="p-4 lg:p-6">
                  <h4 className="mb-3 font-heading font-semibold text-secondary">
                    {language === "hi" ? "📝 विवरण" : "📝 Description"}
                  </h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">{diagnosis.description}</p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4 lg:p-6">
                  <h4 className="mb-3 flex items-center gap-2 font-heading font-semibold text-secondary">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    {language === "hi" ? "उपचार" : "Treatment"}
                  </h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    {diagnosis.treatment.map((item, i) => (
                      <li key={i} className="flex gap-2">
                        <span className="text-primary font-bold">✓</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4 lg:p-6">
                  <h4 className="mb-3 font-heading font-semibold text-secondary">
                    {language === "hi" ? "❓ कारण" : "❓ Why?"}
                  </h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {diagnosis.cause}
                  </p>
                </CardContent>
              </Card>
            </div>

            <div className="flex gap-3 flex-col lg:flex-row mt-8">
              <Button className="flex-1 lg:flex-none" variant="outline" onClick={() => {
                setStep("input");
                setImage(null);
                setTextInput("");
              }}>
                🔄 New Diagnosis
              </Button>
              <Button className="flex-1 lg:flex-none" onClick={downloadPDF}>
                ⬇️ Download Report
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </Layout>
  );
}
