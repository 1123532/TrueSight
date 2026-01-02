import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { apiRequest } from "@/lib/queryClient";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { 
  UserSearch, 
  Loader2, 
  CheckCircle, 
  XCircle,
  AlertTriangle,
  Users,
  MessageSquare,
  Calendar,
  BarChart3,
  AtSign,
  TrendingUp,
  AlertCircle,
  ShieldCheck,
  ShieldAlert,
  ShieldQuestion
} from "lucide-react";
import { SiInstagram, SiFacebook, SiX } from "react-icons/si";
import type { ProfileAnalysis, Platform } from "@shared/schema";

const formSchema = z.object({
  platform: z.enum(["instagram", "facebook", "twitter"]),
  username: z.string().min(1, "Username is required"),
  followerCount: z.coerce.number().min(0, "Must be a positive number"),
  followingCount: z.coerce.number().min(0, "Must be a positive number"),
  postCount: z.coerce.number().min(0, "Must be a positive number"),
  accountCreationDate: z.string().optional(),
  averageLikesPerPost: z.coerce.number().min(0).optional(),
  averageCommentsPerPost: z.coerce.number().min(0).optional(),
  bio: z.string().optional(),
  hasProfilePicture: z.boolean(),
  isVerified: z.boolean(),
  postFrequency: z.string().optional(),
  samplePostDates: z.string().optional(),
  sampleComments: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

const platforms = [
  { id: "instagram" as Platform, label: "Instagram", icon: SiInstagram },
  { id: "facebook" as Platform, label: "Facebook", icon: SiFacebook },
  { id: "twitter" as Platform, label: "X (Twitter)", icon: SiX },
];

export default function ProfileAnalyzer() {
  const [selectedPlatform, setSelectedPlatform] = useState<Platform>("instagram");

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      platform: "instagram",
      username: "",
      followerCount: 0,
      followingCount: 0,
      postCount: 0,
      accountCreationDate: "",
      averageLikesPerPost: 0,
      averageCommentsPerPost: 0,
      bio: "",
      hasProfilePicture: true,
      isVerified: false,
      postFrequency: "",
      samplePostDates: "",
      sampleComments: "",
    },
  });

  const analysisMutation = useMutation({
    mutationFn: async (data: FormValues) => {
      const payload = {
        ...data,
        samplePostDates: data.samplePostDates?.split("\n").filter(Boolean) || [],
        sampleComments: data.sampleComments?.split("\n").filter(Boolean) || [],
      };
      const response = await apiRequest("POST", "/api/analyze-profile", payload);
      return response as ProfileAnalysis;
    },
  });

  const onSubmit = (data: FormValues) => {
    analysisMutation.mutate(data);
  };

  const result = analysisMutation.data;

  const getVerdictConfig = (verdict: string) => {
    switch (verdict) {
      case "likely_real":
        return {
          icon: ShieldCheck,
          label: "Likely Real",
          color: "text-green-600 dark:text-green-400",
          bg: "bg-green-100 dark:bg-green-900/30",
        };
      case "likely_fake":
        return {
          icon: ShieldAlert,
          label: "Likely Fake",
          color: "text-red-600 dark:text-red-400",
          bg: "bg-red-100 dark:bg-red-900/30",
        };
      default:
        return {
          icon: ShieldQuestion,
          label: "Suspicious",
          color: "text-amber-600 dark:text-amber-400",
          bg: "bg-amber-100 dark:bg-amber-900/30",
        };
    }
  };

  const getRiskBadge = (level: string) => {
    switch (level) {
      case "low":
        return <Badge variant="secondary" className="bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400">Low Risk</Badge>;
      case "medium":
        return <Badge variant="secondary" className="bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400">Medium Risk</Badge>;
      case "high":
        return <Badge variant="destructive">High Risk</Badge>;
      default:
        return null;
    }
  };

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold mb-2" data-testid="text-page-title">Profile Analyzer</h1>
        <p className="text-muted-foreground">
          Enter profile information to analyze if a social media account is real or potentially fake.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        {/* Input Form */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <UserSearch className="h-5 w-5" />
              Profile Details
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                {/* Platform Selection */}
                <div className="space-y-2">
                  <FormLabel>Platform</FormLabel>
                  <div className="flex gap-2">
                    {platforms.map((platform) => {
                      const Icon = platform.icon;
                      const isSelected = selectedPlatform === platform.id;
                      return (
                        <Button
                          key={platform.id}
                          type="button"
                          variant={isSelected ? "default" : "outline"}
                          className="flex-1"
                          onClick={() => {
                            setSelectedPlatform(platform.id);
                            form.setValue("platform", platform.id);
                          }}
                          data-testid={`button-platform-${platform.id}`}
                        >
                          <Icon className="h-4 w-4 mr-2" />
                          <span className="hidden sm:inline">{platform.label}</span>
                        </Button>
                      );
                    })}
                  </div>
                </div>

                <FormField
                  control={form.control}
                  name="username"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Username</FormLabel>
                      <FormControl>
                        <div className="relative">
                          <AtSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                          <Input {...field} placeholder="username" className="pl-9" data-testid="input-username" />
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="grid grid-cols-3 gap-4">
                  <FormField
                    control={form.control}
                    name="followerCount"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Followers</FormLabel>
                        <FormControl>
                          <Input type="number" {...field} data-testid="input-followers" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="followingCount"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Following</FormLabel>
                        <FormControl>
                          <Input type="number" {...field} data-testid="input-following" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="postCount"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Posts</FormLabel>
                        <FormControl>
                          <Input type="number" {...field} data-testid="input-posts" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="accountCreationDate"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Account Created (approximate)</FormLabel>
                      <FormControl>
                        <Input type="date" {...field} data-testid="input-created-date" />
                      </FormControl>
                      <FormDescription>When was the account created?</FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="averageLikesPerPost"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Avg Likes/Post</FormLabel>
                        <FormControl>
                          <Input type="number" {...field} data-testid="input-avg-likes" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="averageCommentsPerPost"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Avg Comments/Post</FormLabel>
                        <FormControl>
                          <Input type="number" {...field} data-testid="input-avg-comments" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="bio"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Bio</FormLabel>
                      <FormControl>
                        <Textarea {...field} placeholder="Profile bio text..." rows={2} data-testid="input-bio" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="flex gap-6">
                  <FormField
                    control={form.control}
                    name="hasProfilePicture"
                    render={({ field }) => (
                      <FormItem className="flex items-center gap-2">
                        <FormControl>
                          <Switch
                            checked={field.value}
                            onCheckedChange={field.onChange}
                            data-testid="switch-has-profile-pic"
                          />
                        </FormControl>
                        <FormLabel className="!mt-0">Has Profile Picture</FormLabel>
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="isVerified"
                    render={({ field }) => (
                      <FormItem className="flex items-center gap-2">
                        <FormControl>
                          <Switch
                            checked={field.value}
                            onCheckedChange={field.onChange}
                            data-testid="switch-is-verified"
                          />
                        </FormControl>
                        <FormLabel className="!mt-0">Verified Account</FormLabel>
                      </FormItem>
                    )}
                  />
                </div>

                <Accordion type="single" collapsible>
                  <AccordionItem value="advanced">
                    <AccordionTrigger>Advanced Options</AccordionTrigger>
                    <AccordionContent className="space-y-4 pt-4">
                      <FormField
                        control={form.control}
                        name="postFrequency"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Post Frequency</FormLabel>
                            <FormControl>
                              <Input {...field} placeholder="e.g., Daily, Weekly, Monthly" data-testid="input-post-frequency" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="samplePostDates"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Sample Post Dates</FormLabel>
                            <FormControl>
                              <Textarea {...field} placeholder="Enter dates (one per line)&#10;2024-01-15&#10;2024-01-10" rows={3} data-testid="input-sample-dates" />
                            </FormControl>
                            <FormDescription>Enter recent post dates to analyze patterns</FormDescription>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="sampleComments"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Sample Comments</FormLabel>
                            <FormControl>
                              <Textarea {...field} placeholder="Enter sample comments (one per line)" rows={3} data-testid="input-sample-comments" />
                            </FormControl>
                            <FormDescription>Sample comments to analyze authenticity</FormDescription>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>

                <Button
                  type="submit"
                  className="w-full"
                  disabled={analysisMutation.isPending}
                  data-testid="button-analyze-profile"
                >
                  {analysisMutation.isPending ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Analyzing...
                    </>
                  ) : (
                    <>
                      <UserSearch className="h-4 w-4 mr-2" />
                      Analyze Profile
                    </>
                  )}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>

        {/* Results Section */}
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5" />
              Analysis Results
            </CardTitle>
          </CardHeader>
          <CardContent>
            {analysisMutation.isPending ? (
              <div className="flex flex-col items-center justify-center min-h-[400px]">
                <Loader2 className="h-12 w-12 animate-spin text-primary mb-4" />
                <p className="text-lg font-medium">Analyzing Profile...</p>
                <p className="text-sm text-muted-foreground">Our AI is evaluating multiple factors</p>
              </div>
            ) : result ? (
              <div className="space-y-6">
                {/* Overall Score and Verdict */}
                <div className="grid sm:grid-cols-2 gap-4">
                  {/* Risk Score */}
                  <div className="p-4 rounded-lg bg-muted/50">
                    <p className="text-sm text-muted-foreground mb-2">Overall Risk Score</p>
                    <div className="flex items-end gap-3">
                      <span className="text-4xl font-mono font-bold" data-testid="text-risk-score">
                        {result.overallRiskScore}
                      </span>
                      <span className="text-muted-foreground mb-1">/ 100</span>
                    </div>
                    <Progress 
                      value={result.overallRiskScore} 
                      className="h-2 mt-3" 
                    />
                    <p className="text-xs text-muted-foreground mt-2">
                      Higher score = Higher risk of being fake
                    </p>
                  </div>

                  {/* Verdict */}
                  {(() => {
                    const config = getVerdictConfig(result.verdict);
                    const Icon = config.icon;
                    return (
                      <div className={`p-4 rounded-lg ${config.bg}`}>
                        <p className="text-sm text-muted-foreground mb-2">Verdict</p>
                        <div className="flex items-center gap-3">
                          <Icon className={`h-10 w-10 ${config.color}`} />
                          <span className={`text-2xl font-semibold ${config.color}`} data-testid="text-verdict">
                            {config.label}
                          </span>
                        </div>
                      </div>
                    );
                  })()}
                </div>

                <Separator />

                {/* Analysis Cards */}
                {result.analysis && (
                <Tabs defaultValue="overview">
                  <TabsList className="w-full grid grid-cols-2 sm:grid-cols-5">
                    <TabsTrigger value="overview">Overview</TabsTrigger>
                    <TabsTrigger value="followers">Followers</TabsTrigger>
                    <TabsTrigger value="posts">Posts</TabsTrigger>
                    <TabsTrigger value="engagement">Engagement</TabsTrigger>
                    <TabsTrigger value="account">Account</TabsTrigger>
                  </TabsList>

                  <TabsContent value="overview" className="mt-4">
                    <div className="grid sm:grid-cols-2 gap-4">
                      {/* Follower Analysis Card */}
                      {result.analysis.followerAnalysis && (
                      <Card>
                        <CardContent className="pt-4">
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center gap-2">
                              <Users className="h-4 w-4 text-muted-foreground" />
                              <span className="font-medium">Followers</span>
                            </div>
                            {getRiskBadge(result.analysis.followerAnalysis.riskLevel)}
                          </div>
                          <Progress value={100 - (result.analysis.followerAnalysis.score || 0)} className="h-2" />
                          <p className="text-xs text-muted-foreground mt-2">
                            Ratio: {(result.analysis.followerAnalysis.ratio || 0).toFixed(2)}
                          </p>
                        </CardContent>
                      </Card>
                      )}

                      {/* Post Frequency Card */}
                      {result.analysis.postFrequencyAnalysis && (
                      <Card>
                        <CardContent className="pt-4">
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center gap-2">
                              <Calendar className="h-4 w-4 text-muted-foreground" />
                              <span className="font-medium">Post Frequency</span>
                            </div>
                            {getRiskBadge(result.analysis.postFrequencyAnalysis.riskLevel)}
                          </div>
                          <Progress value={100 - (result.analysis.postFrequencyAnalysis.score || 0)} className="h-2" />
                        </CardContent>
                      </Card>
                      )}

                      {/* Engagement Card */}
                      {result.analysis.engagementAnalysis && (
                      <Card>
                        <CardContent className="pt-4">
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center gap-2">
                              <TrendingUp className="h-4 w-4 text-muted-foreground" />
                              <span className="font-medium">Engagement</span>
                            </div>
                            {getRiskBadge(result.analysis.engagementAnalysis.riskLevel)}
                          </div>
                          <Progress value={100 - (result.analysis.engagementAnalysis.score || 0)} className="h-2" />
                          {result.analysis.engagementAnalysis.engagementRate !== undefined && (
                            <p className="text-xs text-muted-foreground mt-2">
                              Rate: {result.analysis.engagementAnalysis.engagementRate.toFixed(2)}%
                            </p>
                          )}
                        </CardContent>
                      </Card>
                      )}

                      {/* Username Card */}
                      {result.analysis.usernameAnalysis && (
                      <Card>
                        <CardContent className="pt-4">
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center gap-2">
                              <AtSign className="h-4 w-4 text-muted-foreground" />
                              <span className="font-medium">Username</span>
                            </div>
                            {getRiskBadge(result.analysis.usernameAnalysis.riskLevel)}
                          </div>
                          <Progress value={100 - (result.analysis.usernameAnalysis.score || 0)} className="h-2" />
                        </CardContent>
                      </Card>
                      )}
                    </div>
                  </TabsContent>

                  <TabsContent value="followers" className="mt-4">
                    {result.analysis.followerAnalysis && (
                    <Card>
                      <CardContent className="pt-4 space-y-4">
                        <div className="flex items-center justify-between">
                          <h3 className="font-semibold flex items-center gap-2">
                            <Users className="h-5 w-5" />
                            Follower Analysis
                          </h3>
                          {getRiskBadge(result.analysis.followerAnalysis.riskLevel)}
                        </div>
                        <div className="space-y-2">
                          {(result.analysis.followerAnalysis.findings || []).map((finding, i) => (
                            <div key={i} className="flex items-start gap-2">
                              <AlertCircle className="h-4 w-4 text-muted-foreground mt-0.5 shrink-0" />
                              <p className="text-sm text-muted-foreground">{finding}</p>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                    )}
                  </TabsContent>

                  <TabsContent value="posts" className="mt-4">
                    {result.analysis.postFrequencyAnalysis && (
                    <Card>
                      <CardContent className="pt-4 space-y-4">
                        <div className="flex items-center justify-between">
                          <h3 className="font-semibold flex items-center gap-2">
                            <Calendar className="h-5 w-5" />
                            Post Frequency Analysis
                          </h3>
                          {getRiskBadge(result.analysis.postFrequencyAnalysis.riskLevel)}
                        </div>
                        <div className="space-y-2">
                          {(result.analysis.postFrequencyAnalysis.findings || []).map((finding, i) => (
                            <div key={i} className="flex items-start gap-2">
                              <AlertCircle className="h-4 w-4 text-muted-foreground mt-0.5 shrink-0" />
                              <p className="text-sm text-muted-foreground">{finding}</p>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                    )}
                  </TabsContent>

                  <TabsContent value="engagement" className="mt-4">
                    {result.analysis.engagementAnalysis && (
                    <Card>
                      <CardContent className="pt-4 space-y-4">
                        <div className="flex items-center justify-between">
                          <h3 className="font-semibold flex items-center gap-2">
                            <MessageSquare className="h-5 w-5" />
                            Engagement Analysis
                          </h3>
                          {getRiskBadge(result.analysis.engagementAnalysis.riskLevel)}
                        </div>
                        <div className="space-y-2">
                          {(result.analysis.engagementAnalysis.findings || []).map((finding, i) => (
                            <div key={i} className="flex items-start gap-2">
                              <AlertCircle className="h-4 w-4 text-muted-foreground mt-0.5 shrink-0" />
                              <p className="text-sm text-muted-foreground">{finding}</p>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                    )}
                  </TabsContent>

                  <TabsContent value="account" className="mt-4">
                    {result.analysis.accountAgeAnalysis && (
                    <Card>
                      <CardContent className="pt-4 space-y-4">
                        <div className="flex items-center justify-between">
                          <h3 className="font-semibold flex items-center gap-2">
                            <Calendar className="h-5 w-5" />
                            Account Age Analysis
                          </h3>
                          {getRiskBadge(result.analysis.accountAgeAnalysis.riskLevel)}
                        </div>
                        <div className="space-y-2">
                          {(result.analysis.accountAgeAnalysis.findings || []).map((finding, i) => (
                            <div key={i} className="flex items-start gap-2">
                              <AlertCircle className="h-4 w-4 text-muted-foreground mt-0.5 shrink-0" />
                              <p className="text-sm text-muted-foreground">{finding}</p>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                    )}
                  </TabsContent>
                </Tabs>
                )}

                {/* Recommendations */}
                {result.recommendations && result.recommendations.length > 0 && (
                  <>
                    <Separator />
                    <div>
                      <h3 className="font-semibold mb-3 flex items-center gap-2">
                        <CheckCircle className="h-5 w-5 text-primary" />
                        Recommendations
                      </h3>
                      <div className="space-y-2">
                        {result.recommendations.map((rec, i) => (
                          <div key={i} className="flex items-start gap-2 p-3 rounded-lg bg-muted/50">
                            <CheckCircle className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                            <p className="text-sm">{rec}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </>
                )}
              </div>
            ) : analysisMutation.isError ? (
              <div className="flex flex-col items-center justify-center min-h-[400px] text-center">
                <XCircle className="h-12 w-12 text-destructive mb-4" />
                <p className="text-lg font-medium">Analysis Failed</p>
                <p className="text-sm text-muted-foreground mb-4">
                  There was an error analyzing the profile. Please try again.
                </p>
                <Button variant="outline" onClick={() => analysisMutation.reset()}>
                  Try Again
                </Button>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center min-h-[400px] text-center">
                <UserSearch className="h-12 w-12 text-muted-foreground/50 mb-4" />
                <p className="text-lg font-medium text-muted-foreground">No Profile Analyzed</p>
                <p className="text-sm text-muted-foreground">
                  Enter profile details and click analyze to see results
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
