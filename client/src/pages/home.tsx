import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { 
  Shield, 
  ImageIcon, 
  UserSearch, 
  Zap, 
  Target, 
  BarChart3,
  CheckCircle,
  ArrowRight
} from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col min-h-full">
      {/* Hero Section */}
      <section className="relative py-16 px-6 md:py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/10" />
        <div className="relative max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary mb-6">
            <Shield className="h-4 w-4" />
            <span className="text-sm font-medium">AI-Powered Protection</span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight mb-6" data-testid="text-hero-title">
            AI-Powered Detection Suite
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 leading-relaxed">
            Protect yourself from deepfakes and fraudulent social media accounts with our advanced AI detection technology.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/deepfake">
              <Button size="lg" className="gap-2" data-testid="button-detect-deepfakes">
                <ImageIcon className="h-5 w-5" />
                Detect Deepfakes
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/profile">
              <Button size="lg" variant="outline" className="gap-2" data-testid="button-analyze-profiles">
                <UserSearch className="h-5 w-5" />
                Analyze Profiles
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16 px-6 bg-muted/30">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-semibold mb-4">How It Works</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Our AI analyzes content using advanced machine learning to identify manipulation and fraud.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {/* Deepfake Detection */}
            <Card className="p-6">
              <CardContent className="p-0">
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <ImageIcon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold">Deepfake Detection</h3>
                </div>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary text-sm font-medium shrink-0">1</div>
                    <p className="text-muted-foreground">Upload any image you want to verify</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary text-sm font-medium shrink-0">2</div>
                    <p className="text-muted-foreground">AI analyzes artifacts, lighting, and textures</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary text-sm font-medium shrink-0">3</div>
                    <p className="text-muted-foreground">Get detailed verdict with confidence score</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Profile Analysis */}
            <Card className="p-6">
              <CardContent className="p-0">
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <UserSearch className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold">Profile Analysis</h3>
                </div>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary text-sm font-medium shrink-0">1</div>
                    <p className="text-muted-foreground">Enter profile details from any platform</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary text-sm font-medium shrink-0">2</div>
                    <p className="text-muted-foreground">AI evaluates followers, posts, and engagement</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary text-sm font-medium shrink-0">3</div>
                    <p className="text-muted-foreground">Receive risk assessment with recommendations</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-semibold mb-4">Why Choose TrueSight</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Industry-leading accuracy powered by the latest AI models.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="p-6">
              <CardContent className="p-0">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 mb-4">
                  <Target className="h-5 w-5 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">High Accuracy</h3>
                <p className="text-sm text-muted-foreground">
                  Advanced AI models trained on millions of samples for reliable detection.
                </p>
              </CardContent>
            </Card>

            <Card className="p-6">
              <CardContent className="p-0">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 mb-4">
                  <Zap className="h-5 w-5 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">Instant Results</h3>
                <p className="text-sm text-muted-foreground">
                  Get comprehensive analysis in seconds, not minutes or hours.
                </p>
              </CardContent>
            </Card>

            <Card className="p-6">
              <CardContent className="p-0">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 mb-4">
                  <BarChart3 className="h-5 w-5 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">Detailed Reports</h3>
                <p className="text-sm text-muted-foreground">
                  In-depth analysis breakdown with specific findings and confidence scores.
                </p>
              </CardContent>
            </Card>

            <Card className="p-6">
              <CardContent className="p-0">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 mb-4">
                  <Shield className="h-5 w-5 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">Privacy First</h3>
                <p className="text-sm text-muted-foreground">
                  Your data is processed securely and never stored permanently.
                </p>
              </CardContent>
            </Card>

            <Card className="p-6">
              <CardContent className="p-0">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 mb-4">
                  <CheckCircle className="h-5 w-5 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">Multi-Platform</h3>
                <p className="text-sm text-muted-foreground">
                  Analyze profiles from Instagram, Facebook, Twitter and more.
                </p>
              </CardContent>
            </Card>

            <Card className="p-6">
              <CardContent className="p-0">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 mb-4">
                  <ImageIcon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">Any Image Format</h3>
                <p className="text-sm text-muted-foreground">
                  Support for JPG, PNG, WebP and other common image formats.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-6 bg-primary/5">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-semibold mb-4">
            Ready to Detect Fakes?
          </h2>
          <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
            Start analyzing images and profiles now. No sign-up required.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/deepfake">
              <Button size="lg" className="gap-2" data-testid="button-get-started">
                Get Started
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
