import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  History as HistoryIcon, 
  ImageIcon, 
  UserSearch,
  CheckCircle,
  XCircle,
  AlertCircle,
  Calendar
} from "lucide-react";
import type { DeepfakeAnalysis, ProfileAnalysis } from "@shared/schema";

interface HistoryData {
  deepfakeAnalyses: DeepfakeAnalysis[];
  profileAnalyses: ProfileAnalysis[];
}

export default function History() {
  const { data, isLoading } = useQuery<HistoryData>({
    queryKey: ["/api/history"],
  });

  const getDeepfakeVerdictBadge = (verdict: string) => {
    switch (verdict) {
      case "real":
        return (
          <Badge variant="secondary" className="bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400">
            <CheckCircle className="h-3 w-3 mr-1" />
            Real
          </Badge>
        );
      case "ai_generated":
        return (
          <Badge variant="destructive">
            <XCircle className="h-3 w-3 mr-1" />
            AI Generated
          </Badge>
        );
      default:
        return (
          <Badge variant="secondary">
            <AlertCircle className="h-3 w-3 mr-1" />
            Uncertain
          </Badge>
        );
    }
  };

  const getProfileVerdictBadge = (verdict: string) => {
    switch (verdict) {
      case "likely_real":
        return (
          <Badge variant="secondary" className="bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400">
            <CheckCircle className="h-3 w-3 mr-1" />
            Likely Real
          </Badge>
        );
      case "likely_fake":
        return (
          <Badge variant="destructive">
            <XCircle className="h-3 w-3 mr-1" />
            Likely Fake
          </Badge>
        );
      default:
        return (
          <Badge variant="secondary" className="bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400">
            <AlertCircle className="h-3 w-3 mr-1" />
            Suspicious
          </Badge>
        );
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold mb-2" data-testid="text-page-title">Analysis History</h1>
        <p className="text-muted-foreground">
          View your previous deepfake and profile analysis results.
        </p>
      </div>

      <Tabs defaultValue="deepfake">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="deepfake" className="gap-2">
            <ImageIcon className="h-4 w-4" />
            Deepfake Analyses
          </TabsTrigger>
          <TabsTrigger value="profile" className="gap-2">
            <UserSearch className="h-4 w-4" />
            Profile Analyses
          </TabsTrigger>
        </TabsList>

        <TabsContent value="deepfake" className="mt-6">
          {isLoading ? (
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <Card key={i}>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-4">
                      <Skeleton className="h-16 w-16 rounded-lg" />
                      <div className="flex-1 space-y-2">
                        <Skeleton className="h-4 w-32" />
                        <Skeleton className="h-3 w-48" />
                      </div>
                      <Skeleton className="h-6 w-20" />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : data?.deepfakeAnalyses && data.deepfakeAnalyses.length > 0 ? (
            <div className="space-y-4">
              {data.deepfakeAnalyses.map((analysis) => (
                <Card key={analysis.id} className="overflow-hidden">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-4">
                      {analysis.imageData && (
                        <div className="h-16 w-16 rounded-lg overflow-hidden bg-muted shrink-0">
                          <img
                            src={analysis.imageData}
                            alt="Analyzed image"
                            className="h-full w-full object-cover"
                          />
                        </div>
                      )}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          {getDeepfakeVerdictBadge(analysis.verdict)}
                          <span className="text-sm font-mono text-muted-foreground">
                            {analysis.confidenceScore}% confidence
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Calendar className="h-3 w-3" />
                          {formatDate(analysis.timestamp)}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-12">
                <ImageIcon className="h-12 w-12 text-muted-foreground/50 mb-4" />
                <p className="text-lg font-medium text-muted-foreground">No Deepfake Analyses Yet</p>
                <p className="text-sm text-muted-foreground">
                  Analyze an image to see it appear here
                </p>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="profile" className="mt-6">
          {isLoading ? (
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <Card key={i}>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-4">
                      <Skeleton className="h-12 w-12 rounded-full" />
                      <div className="flex-1 space-y-2">
                        <Skeleton className="h-4 w-32" />
                        <Skeleton className="h-3 w-48" />
                      </div>
                      <Skeleton className="h-6 w-20" />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : data?.profileAnalyses && data.profileAnalyses.length > 0 ? (
            <div className="space-y-4">
              {data.profileAnalyses.map((analysis) => (
                <Card key={analysis.id}>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-4">
                      <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                        <UserSearch className="h-6 w-6 text-primary" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1 flex-wrap">
                          <span className="font-medium">@{analysis.input.username}</span>
                          <Badge variant="outline" size="sm">
                            {analysis.input.platform}
                          </Badge>
                          {getProfileVerdictBadge(analysis.verdict)}
                        </div>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span className="font-mono">Risk: {analysis.overallRiskScore}%</span>
                          <span className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            {formatDate(analysis.timestamp)}
                          </span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-12">
                <UserSearch className="h-12 w-12 text-muted-foreground/50 mb-4" />
                <p className="text-lg font-medium text-muted-foreground">No Profile Analyses Yet</p>
                <p className="text-sm text-muted-foreground">
                  Analyze a profile to see it appear here
                </p>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
