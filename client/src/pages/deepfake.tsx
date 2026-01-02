import { useState, useCallback } from "react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { 
  Upload, 
  ImageIcon, 
  Loader2, 
  CheckCircle, 
  XCircle,
  AlertCircle,
  Sparkles,
  Eye,
  Lightbulb,
  Layers
} from "lucide-react";
import type { DeepfakeAnalysis } from "@shared/schema";

export default function DeepfakeDetector() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string>("");
  const [isDragging, setIsDragging] = useState(false);
  const { toast } = useToast();

  const analysisMutation = useMutation({
    mutationFn: async (imageData: string) => {
      const response = await apiRequest("POST", "/api/analyze-deepfake", { imageData });
      return (await response.json()) as DeepfakeAnalysis;
    },
  });

  const compressImage = (base64Str: string): Promise<string> => {
    return new Promise((resolve) => {
      const img = new Image();
      img.src = base64Str;
      img.onload = () => {
        const canvas = document.createElement("canvas");
        const MAX_WIDTH = 1200;
        const MAX_HEIGHT = 1200;
        let width = img.width;
        let height = img.height;

        if (width > height) {
          if (width > MAX_WIDTH) {
            height *= MAX_WIDTH / width;
            width = MAX_WIDTH;
          }
        } else {
          if (height > MAX_HEIGHT) {
            width *= MAX_HEIGHT / height;
            height = MAX_HEIGHT;
          }
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        ctx?.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL("image/jpeg", 0.8));
      };
    });
  };

  const handleFileSelect = useCallback(async (file: File) => {
    if (!file.type.startsWith("image/")) {
      toast({
        title: "Invalid file type",
        description: "Please upload an image file.",
        variant: "destructive",
      });
      return;
    }

    // 10MB limit
    if (file.size > 10 * 1024 * 1024) {
      toast({
        title: "File too large",
        description: "Please upload an image smaller than 10MB.",
        variant: "destructive",
      });
      return;
    }

    setFileName(file.name);
    const reader = new FileReader();
    reader.onload = async (e) => {
      const result = e.target?.result as string;
      const compressed = await compressImage(result);
      setSelectedImage(compressed);
      analysisMutation.reset();
    };
    reader.readAsDataURL(file);
  }, [analysisMutation, toast]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFileSelect(file);
  }, [handleFileSelect]);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback(() => {
    setIsDragging(false);
  }, []);

  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFileSelect(file);
  }, [handleFileSelect]);

  const handleAnalyze = () => {
    if (selectedImage) {
      analysisMutation.mutate(selectedImage);
    }
  };

  const clearImage = () => {
    setSelectedImage(null);
    setFileName("");
    analysisMutation.reset();
  };

  const result = analysisMutation.data;

  const getVerdictConfig = (verdict: string) => {
    switch (verdict) {
      case "real":
        return {
          icon: CheckCircle,
          label: "Likely Real",
          color: "text-green-600 dark:text-green-400",
          bg: "bg-green-100 dark:bg-green-900/30",
          badge: "default" as const,
        };
      case "ai_generated":
        return {
          icon: XCircle,
          label: "AI Generated",
          color: "text-red-600 dark:text-red-400",
          bg: "bg-red-100 dark:bg-red-900/30",
          badge: "destructive" as const,
        };
      default:
        return {
          icon: AlertCircle,
          label: "Uncertain",
          color: "text-amber-600 dark:text-amber-400",
          bg: "bg-amber-100 dark:bg-amber-900/30",
          badge: "secondary" as const,
        };
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold mb-2" data-testid="text-page-title">Deepfake Detector</h1>
        <p className="text-muted-foreground">
          Upload an image to analyze whether it's real or AI-generated using advanced detection technology.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Upload Section */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ImageIcon className="h-5 w-5" />
              Image Upload
            </CardTitle>
          </CardHeader>
          <CardContent>
            {!selectedImage ? (
              <label
                htmlFor="image-upload"
                className={`flex flex-col items-center justify-center min-h-[300px] border-2 border-dashed rounded-lg cursor-pointer transition-colors ${
                  isDragging
                    ? "border-primary bg-primary/5"
                    : "border-muted-foreground/25 hover:border-primary/50"
                }`}
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                data-testid="dropzone-image-upload"
              >
                <Upload className="h-12 w-12 text-muted-foreground mb-4" />
                <p className="text-lg font-medium mb-1">Drop your image here</p>
                <p className="text-sm text-muted-foreground mb-4">or click to browse</p>
                <p className="text-xs text-muted-foreground">Supports JPG, PNG, WebP</p>
                <input
                  id="image-upload"
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleInputChange}
                  data-testid="input-image-file"
                />
              </label>
            ) : (
              <div className="space-y-4">
                <div className="relative aspect-video bg-muted rounded-lg overflow-hidden">
                  <img
                    src={selectedImage}
                    alt="Selected for analysis"
                    className="w-full h-full object-contain"
                    data-testid="img-selected-image"
                  />
                </div>
                <div className="flex items-center justify-between gap-4">
                  <p className="text-sm text-muted-foreground truncate flex-1" data-testid="text-filename">
                    {fileName}
                  </p>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={clearImage}
                      data-testid="button-clear-image"
                    >
                      Clear
                    </Button>
                    <Button
                      size="sm"
                      onClick={handleAnalyze}
                      disabled={analysisMutation.isPending}
                      data-testid="button-analyze"
                    >
                      {analysisMutation.isPending ? (
                        <>
                          <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                          Analyzing...
                        </>
                      ) : (
                        <>
                          <Sparkles className="h-4 w-4 mr-2" />
                          Analyze
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Results Section */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Eye className="h-5 w-5" />
              Analysis Results
            </CardTitle>
          </CardHeader>
          <CardContent>
            {analysisMutation.isPending ? (
              <div className="flex flex-col items-center justify-center min-h-[300px]">
                <Loader2 className="h-12 w-12 animate-spin text-primary mb-4" />
                <p className="text-lg font-medium">Analyzing Image...</p>
                <p className="text-sm text-muted-foreground">This may take a few seconds</p>
              </div>
            ) : result ? (
              <div className="space-y-6">
                {/* Verdict */}
                {(() => {
                  const config = getVerdictConfig(result.verdict);
                  const Icon = config.icon;
                  return (
                    <div className={`p-4 rounded-lg ${config.bg}`}>
                      <div className="flex items-center gap-3 mb-2">
                        <Icon className={`h-8 w-8 ${config.color}`} />
                        <div>
                          <p className="text-sm text-muted-foreground">Verdict</p>
                          <p className={`text-xl font-semibold ${config.color}`} data-testid="text-verdict">
                            {config.label}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })()}

                {/* Confidence Score */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">Confidence Score</span>
                    <span className="text-lg font-mono font-semibold" data-testid="text-confidence">
                      {result.confidenceScore}%
                    </span>
                  </div>
                  <Progress value={result.confidenceScore} className="h-3" />
                </div>

                <Separator />

                {/* Analysis Details */}
                <Accordion type="single" collapsible defaultValue="details">
                  <AccordionItem value="details">
                    <AccordionTrigger>
                      <span className="flex items-center gap-2">
                        <Layers className="h-4 w-4" />
                        Detailed Analysis
                      </span>
                    </AccordionTrigger>
                    <AccordionContent>
                      <div className="space-y-4 pt-2">
                        <div>
                          <p className="text-sm font-medium mb-1 flex items-center gap-2">
                            <Lightbulb className="h-4 w-4" />
                            Lighting Analysis
                          </p>
                          <p className="text-sm text-muted-foreground" data-testid="text-lighting">
                            {result.analysisDetails.lightingAnalysis}
                          </p>
                        </div>
                        <div>
                          <p className="text-sm font-medium mb-1">Texture Analysis</p>
                          <p className="text-sm text-muted-foreground" data-testid="text-texture">
                            {result.analysisDetails.textureAnalysis}
                          </p>
                        </div>
                        {result.analysisDetails.facialFeatures && (
                          <div>
                            <p className="text-sm font-medium mb-1">Facial Features</p>
                            <p className="text-sm text-muted-foreground" data-testid="text-facial">
                              {result.analysisDetails.facialFeatures}
                            </p>
                          </div>
                        )}
                        <div>
                          <p className="text-sm font-medium mb-1">Consistency Score</p>
                          <div className="flex items-center gap-2">
                            <Progress value={result.analysisDetails.consistencyScore} className="h-2 flex-1" />
                            <span className="text-sm font-mono" data-testid="text-consistency">
                              {result.analysisDetails.consistencyScore}%
                            </span>
                          </div>
                        </div>
                        {result.analysisDetails.artifactsDetected.length > 0 && (
                          <div>
                            <p className="text-sm font-medium mb-2">Detected Artifacts</p>
                            <div className="flex flex-wrap gap-2">
                              {result.analysisDetails.artifactsDetected.map((artifact, i) => (
                                <Badge key={i} variant="secondary" className="text-xs" data-testid={`badge-artifact-${i}`}>
                                  {artifact}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </div>
            ) : analysisMutation.isError ? (
              <div className="flex flex-col items-center justify-center min-h-[300px] text-center">
                <XCircle className="h-12 w-12 text-destructive mb-4" />
                <p className="text-lg font-medium">Analysis Failed</p>
                <p className="text-sm text-muted-foreground mb-4">
                  There was an error analyzing the image. Please try again.
                </p>
                <Button variant="outline" onClick={() => analysisMutation.reset()}>
                  Try Again
                </Button>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center min-h-[300px] text-center">
                <ImageIcon className="h-12 w-12 text-muted-foreground/50 mb-4" />
                <p className="text-lg font-medium text-muted-foreground">No Image Selected</p>
                <p className="text-sm text-muted-foreground">
                  Upload an image to see the analysis results
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
