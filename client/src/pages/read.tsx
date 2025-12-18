import Layout from "@/components/Layout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BookOpen, ArrowRight, CheckCircle, Clock } from "lucide-react";
import { Link } from "wouter";
import { useState } from "react";

export default function Read() {
  const [selectedCourse, setSelectedCourse] = useState<string | null>(null);

  const courses = [
    {
      id: "rotation",
      title: "Crop Rotation 101",
      description: "फसल चक्र कैसे करें / Learn best rotation practices",
      duration: "15 min",
      modules: [
        "Why Crop Rotation Matters",
        "पारंपरिक भारतीय तरीके / Traditional Methods",
        "Modern Rotation Patterns",
        "Best Crops for Odisha",
      ],
      color: "bg-green-100 text-green-700",
    },
    {
      id: "soil",
      title: "Soil Management",
      description: "मिट्टी की देखभाल / Care for your soil",
      duration: "20 min",
      modules: [
        "Soil Types & Testing",
        "पीएच स्तर को समझना / Understanding pH",
        "Organic Matter & Compost",
        "Fertilizer Types",
      ],
      color: "bg-amber-100 text-amber-700",
    },
    {
      id: "water",
      title: "Water Management",
      description: "पानी की बचत / Irrigation best practices",
      duration: "18 min",
      modules: [
        "Drip Irrigation Systems",
        "जल संरक्षण / Water Conservation",
        "Rainfall Harvesting",
        "Seasonal Watering Tips",
      ],
      color: "bg-blue-100 text-blue-700",
    },
    {
      id: "pest",
      title: "Organic Pest Control",
      description: "कीटनाशक के बिना / Natural methods",
      duration: "22 min",
      modules: [
        "Common Pests in Odisha",
        "जैविक नियंत्रण / Biological Control",
        "Neem & Natural Sprays",
        "Companion Planting",
      ],
      color: "bg-purple-100 text-purple-700",
    },
    {
      id: "market",
      title: "Market & Prices",
      description: "अपने फसल को बेचें / Selling strategies",
      duration: "16 min",
      modules: [
        "Market Rates & Timing",
        "सही कीमत कैसे पाएं / Getting Fair Prices",
        "Storage & Transportation",
        "Government Schemes",
      ],
      color: "bg-red-100 text-red-700",
    },
    {
      id: "tech",
      title: "Tech for Farmers",
      description: "आधुनिक तकनीकें / Modern farming tech",
      duration: "19 min",
      modules: [
        "Weather Apps & Tools",
        "बाजार की जानकारी / Market Info Apps",
        "Using GPS for Farming",
        "Mobile Banking",
      ],
      color: "bg-indigo-100 text-indigo-700",
    },
  ];

  return (
    <Layout>
      <h2 className="mb-6 font-heading text-2xl lg:text-3xl font-bold text-secondary">Learn & Read</h2>

      {selectedCourse ? (
        <div className="max-w-2xl">
          <Button 
            variant="outline" 
            className="mb-6"
            onClick={() => setSelectedCourse(null)}
          >
            ← Back
          </Button>

          {(() => {
            const course = courses.find(c => c.id === selectedCourse);
            return course ? (
              <>
                <Card className={`mb-6 border-none shadow-lg ${course.color}`}>
                  <CardContent className="p-6 lg:p-8">
                    <h2 className="font-heading text-3xl lg:text-4xl font-bold mb-2">{course.title}</h2>
                    <div className="flex items-center gap-4 mt-4 text-sm font-medium opacity-80">
                      <Clock className="h-4 w-4" />
                      <span>{course.duration} read time</span>
                    </div>
                  </CardContent>
                </Card>

                <div className="space-y-4">
                  {course.modules.map((module, i) => (
                    <Card key={i} className="hover:shadow-md transition-shadow">
                      <CardContent className="p-4 lg:p-6 flex items-center gap-4">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary font-bold text-sm">
                          {i + 1}
                        </div>
                        <div className="flex-1">
                          <p className="font-medium text-secondary">{module}</p>
                          <p className="text-xs text-muted-foreground mt-1">5-10 min read</p>
                        </div>
                        <ArrowRight className="h-5 w-5 text-muted-foreground" />
                      </CardContent>
                    </Card>
                  ))}
                </div>

                <div className="mt-8 p-6 lg:p-8 bg-primary/5 rounded-xl border-2 border-primary/20">
                  <h3 className="font-heading font-bold text-secondary mb-3">Key Takeaways for {course.title}:</h3>
                  <ul className="space-y-2 text-sm text-muted-foreground list-disc list-inside">
                    <li>This course covers all essential practices for Odisha farming</li>
                    <li>Mix of traditional and modern methods for maximum yield</li>
                    <li>Available in Hindi and English</li>
                    <li>Practical tips you can apply immediately</li>
                  </ul>
                </div>
              </>
            ) : null;
          })()}
        </div>
      ) : (
        <div>
          <div className="mb-8 p-6 lg:p-8 bg-accent/10 rounded-xl border-2 border-accent/20">
            <h3 className="font-heading font-bold text-secondary mb-2">📚 Featured Courses</h3>
            <p className="text-sm text-muted-foreground">
              Learn from experienced farmers. All content available in Hindi & English.
            </p>
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            {courses.map((course) => (
              <Card key={course.id} className="group overflow-hidden border-none shadow-sm hover:shadow-md transition-all cursor-pointer">
                <CardContent 
                  className="p-4 lg:p-6"
                  onClick={() => setSelectedCourse(course.id)}
                >
                  <div className={`flex h-12 w-12 items-center justify-center rounded-lg ${course.color} mb-3 group-hover:scale-110 transition-transform`}>
                    <BookOpen className="h-6 w-6" />
                  </div>
                  <h3 className="font-heading font-bold text-secondary mb-2">{course.title}</h3>
                  <p className="text-sm text-muted-foreground mb-4">{course.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-primary">{course.duration}</span>
                    <ArrowRight className="h-4 w-4 text-muted-foreground/50 group-hover:translate-x-1 transition-transform" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}
    </Layout>
  );
}
