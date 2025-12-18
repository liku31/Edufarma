import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Camera, Upload, CheckCircle, AlertOctagon, ScanLine, Download, Volume2, Loader2 } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import jsPDF from "jspdf";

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
    const pdf = new jsPDF();
    const pageHeight = pdf.internal.pageSize.getHeight();
    let yPosition = 10;

    pdf.setFontSize(18);
    pdf.text("EduFarma AI - Crop Diagnosis Report", 10, yPosition);
    yPosition += 15;

    pdf.setFontSize(12);
    pdf.setTextColor(100);

    const content = [
      `Disease: ${diagnosis.disease}`,
      `Severity: ${diagnosis.severity}`,
      ``,
      `Description:`,
      diagnosis.description,
      ``,
      `Cause:`,
      diagnosis.cause,
      ``,
      `Treatment:`,
      ...diagnosis.treatment,
      ``,
      `Date: ${new Date().toLocaleDateString()}`,
    ];

    content.forEach((line) => {
      if (yPosition > pageHeight - 10) {
        pdf.addPage();
        yPosition = 10;
      }
      pdf.text(line, 10, yPosition);
      yPosition += 6;
    });

    pdf.save("diagnosis-report.pdf");
  };

  const speakDiagnosis = () => {
    setIsSpeaking(true);
    const text = language === "hi" 
      ? `बीमारी: ${diagnosis.disease}. कारण: ${diagnosis.cause}. उपचार: ${diagnosis.treatment.join(". ")}`
      : `Disease: ${diagnosis.disease}. Cause: ${diagnosis.cause}. Treatment: ${diagnosis.treatment.join(". ")}`;

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = language === "hi" ? "hi-IN" : "en-US";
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
            className="max-w-2xl"
          >
            <Tabs defaultValue="camera" className="w-full">
              <TabsList className="grid w-full grid-cols-2 mb-6">
                <TabsTrigger value="camera">Camera / Photo</TabsTrigger>
                <TabsTrigger value="text">Describe Issue</TabsTrigger>
              </TabsList>

              <TabsContent value="camera" className="mt-0">
                <Card className="border-dashed border-2 border-primary/20 bg-primary/5">
                  <CardContent className="flex flex-col items-center justify-center p-8 text-center h-64 lg:h-80">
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
                        <div className="flex gap-2 flex-wrap justify-center">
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
                  <CardContent className="p-4 lg:p-6">
                    <label className="block text-sm font-medium mb-2 text-secondary">
                      Describe the symptoms (Hindi or English)
                    </label>
                    <Textarea 
                      placeholder="e.g. Yellow spots on leaves, white powder, curling edges... / पत्तियों पर पीले धब्बे, सफेद पाउडर..." 
                      className="min-h-[150px] resize-none text-base"
                      value={textInput}
                      onChange={(e) => setTextInput(e.target.value)}
                    />
                  </CardContent>
                </Card>
              </TabsContent>

              <Button 
                size="lg" 
                className="w-full mt-6 font-bold shadow-lg shadow-primary/20 lg:w-auto"
                onClick={handleDiagnose}
                disabled={!image && !textInput}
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
            className="max-w-2xl"
          >
            <div className="mb-4 flex items-center gap-2">
              <select 
                value={language} 
                onChange={(e) => setLanguage(e.target.value as "en" | "hi")}
                className="px-3 py-2 rounded-md border border-border bg-white text-sm font-medium"
              >
                <option value="en">English</option>
                <option value="hi">हिंदी</option>
              </select>
              <Button 
                variant="outline" 
                size="sm"
                onClick={speakDiagnosis}
                disabled={isSpeaking}
              >
                <Volume2 className="mr-2 h-4 w-4" />
                {isSpeaking ? "Speaking..." : "Speak"}
              </Button>
            </div>

            <div className="mb-6 flex items-start gap-4 rounded-xl bg-red-50 p-4 lg:p-6 border border-red-100">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-red-100 text-red-600">
                <AlertOctagon className="h-6 w-6" />
              </div>
              <div className="text-left">
                <h3 className="text-lg font-bold text-red-900">{diagnosis.disease}</h3>
                <p className="text-sm text-red-700">Severity: {diagnosis.severity}</p>
              </div>
            </div>

            <div className="space-y-4">
              <Card>
                <CardContent className="p-4 lg:p-6">
                  <h4 className="mb-3 font-heading font-semibold text-secondary">
                    {language === "hi" ? "विवरण" : "Description"}
                  </h4>
                  <p className="text-sm text-muted-foreground">{diagnosis.description}</p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4 lg:p-6">
                  <h4 className="mb-3 flex items-center gap-2 font-heading font-semibold text-secondary">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    {language === "hi" ? "अनुशंसित उपचार" : "Recommended Treatment"}
                  </h4>
                  <ul className="ml-2 list-disc space-y-2 pl-4 text-sm text-muted-foreground">
                    {diagnosis.treatment.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4 lg:p-6">
                  <h4 className="mb-2 font-heading font-semibold text-secondary">
                    {language === "hi" ? "क्यों हुआ?" : "Why did this happen?"}
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    {diagnosis.cause}
                  </p>
                </CardContent>
              </Card>

              <div className="flex gap-3 flex-wrap">
                <Button className="flex-1 lg:flex-none" variant="outline" onClick={() => {
                  setStep("input");
                  setImage(null);
                  setTextInput("");
                }}>
                  New Diagnosis
                </Button>
                <Button className="flex-1 lg:flex-none" onClick={downloadPDF}>
                  <Download className="mr-2 h-4 w-4" />
                  Download PDF
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </Layout>
  );
}
