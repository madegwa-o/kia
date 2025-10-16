import Link from "next/link"
import {ArrowRight, MessageSquare, ScanLine, Shield, Users, CheckCircle2, Bookmark} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import ShareComponent from "@/components/share-component";

export default function HomePage() {
  return (
      <main className="flex flex-col w-full mx-auto">
        {/* Hero Section */}
        <section className="container px-4 py-24 md:py-32 mx-auto">
          <div className="mx-auto max-w-4xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
              <Shield className="h-4 w-4" />
              HIPAA Compliant & Secure
            </div>

            <h1 className="mb-6 text-balance font-bold text-4xl leading-tight tracking-tight md:text-6xl">
              Smarter Care Starts with Kia.
            </h1>
            <p className="mb-8 text-balance text-muted-foreground text-lg md:text-xl leading-relaxed">
              Get instant medical insights through conversational AI. Kia analyzes your symptoms, predicts potential
              conditions, and guides you to the right healthcare professional.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button asChild size="lg" className="w-full sm:w-auto">
                <Link href="/consult">
                  Start Consultation
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="w-full sm:w-auto bg-transparent">
                <Link href="/docs">Learn More</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="border-t border-border/40 bg-muted/30 py-24 w-full">
          <div className="container px-4 mx-auto">
            <div className="mx-auto max-w-2xl text-center mb-16">
              <h2 className="mb-4 font-bold text-3xl md:text-4xl text-balance">
                Healthcare Intelligence at Your Fingertips
              </h2>
              <p className="text-muted-foreground text-lg text-balance">
                Advanced AI technology combined with medical expertise to provide you with reliable health insights.
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-3">
              <Card className="border-border/50">
                <CardContent className="pt-6">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <MessageSquare className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="mb-2 font-semibold text-xl">Conversational Diagnosis</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Chat naturally with Kia about your symptoms. Our AI asks the right questions to understand your
                    condition thoroughly.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-border/50">
                <CardContent className="pt-6">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10">
                    <ScanLine className="h-6 w-6 text-accent" />
                  </div>
                  <h3 className="mb-2 font-semibold text-xl">Image Analysis</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Upload medical images for AI-powered analysis. Get preliminary insights on skin conditions, injuries,
                    and more.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-border/50">
                <CardContent className="pt-6">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <Users className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="mb-2 font-semibold text-xl">Provider Matching</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Receive personalized recommendations for which medical specialists to see and how to find them in your
                    area.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-24 w-full">
          <div className="container px-4 mx-auto">
            <div className="mx-auto max-w-2xl text-center mb-16">
              <h2 className="mb-4 font-bold text-3xl md:text-4xl text-balance">Your Health Journey with Kia</h2>
              <p className="text-muted-foreground text-lg text-balance">
                From instant diagnosis to long-term health prediction
              </p>
            </div>

            <div className="mx-auto max-w-5xl">
              <div className="grid gap-8 md:grid-cols-4">
                <div className="flex flex-col items-center text-center">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-2xl">
                    1
                  </div>
                  <h3 className="mb-2 font-semibold text-lg">Describe Symptoms</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Tell Kia about your symptoms in your own words through our conversational interface
                  </p>
                </div>

                <div className="flex flex-col items-center text-center">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-2xl">
                    2
                  </div>
                  <h3 className="mb-2 font-semibold text-lg">Get Analysis</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Receive AI-powered insights about potential conditions and severity assessment
                  </p>
                </div>

                <div className="flex flex-col items-center text-center">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-2xl">
                    3
                  </div>
                  <h3 className="mb-2 font-semibold text-lg">Records Stored</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Every interaction builds your medical history, creating a comprehensive health timeline
                  </p>
                </div>

                <div className="flex flex-col items-center text-center">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-accent text-accent-foreground font-bold text-2xl">
                    4
                  </div>
                  <h3 className="mb-2 font-semibold text-lg">Future Predictions</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    AI analyzes patterns to predict and prevent potential health issues before they develop
                  </p>
                </div>
              </div>

              <div className="mt-16 bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 rounded-2xl p-8 border border-primary/20">
                <div className="text-center max-w-3xl mx-auto">
                  <h3 className="font-bold text-2xl mb-4 text-balance">The More You Use Kia, The Smarter It Gets</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    With each consultation, Kia develops a deeper understanding of your unique health profile.
                    This continuous learning enables increasingly accurate predictions and personalized health recommendations,
                    transforming reactive healthcare into proactive wellness management.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Trust Section */}
        <section className="border-t border-border/40 bg-muted/30 py-24 w-full">
          <div className="container px-4 mx-auto">
            <div className="mx-auto max-w-3xl">
              <h2 className="mb-12 text-center font-bold text-3xl md:text-4xl text-balance">Built on Trust & Security</h2>
              <div className="grid gap-6 md:grid-cols-2">
                <div className="flex gap-4">
                  <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="mb-1 font-semibold">HIPAA Compliant</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      Your health data is encrypted and protected according to healthcare privacy standards
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="mb-1 font-semibold">Medical Expertise</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      AI trained on extensive medical literature and validated by healthcare professionals
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="mb-1 font-semibold">24/7 Availability</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      Access health guidance anytime, anywhere, without waiting for appointments
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="mb-1 font-semibold">Longitudinal Health Tracking</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      Your complete medical history stored securely, enabling AI to spot trends and patterns over months and years
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="mb-1 font-semibold">Predictive Analytics</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      Advanced algorithms detect disease risks and health changes before clinical symptoms appear
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 w-full">
          <div className="container px-4 mx-auto">
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="mb-4 font-bold text-3xl md:text-4xl text-balance">Ready to Get Started?</h2>
              <p className="mb-8 text-muted-foreground text-lg text-balance">
                Begin your health consultation with Kia today and take control of your wellbeing.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button asChild size="lg" className="w-full sm:w-auto">
                  <Link href="/consult">
                    Start Free Consultation
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="w-full sm:w-auto bg-transparent">
                  <Link href="/pricing">View Pricing</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Additional Share CTA */}
        <div className="bg-card rounded-2xl shadow-lg p-8 text-center border border-border">
          {/* Share Section */}
          <div className="bg-gradient-to-r from-secondary to-muted rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="text-left">
                <h3 className="text-2xl font-bold text-card-foreground mb-2">
                  Love this app?
                </h3>
                <p className="text-muted-foreground">
                  Share it with your friends
                </p>
              </div>
              <button className="p-3 hover:bg-primary hover:text-primary-foreground rounded-full transition-colors">
                <Bookmark className="text-muted-foreground" size={24} />
              </button>
            </div>

            <ShareComponent
                url="https://kia.aistartupclub.com"
                title="Join the Smart Care Revolution 🚀"
                description="Kia is redefining how we access healthcare — instant, secure, and powered by AI. Share and invite others to experience the future of medicine."
                hashtag="#KiaAI #DigitalHealth"
                platforms={['facebook', 'twitter', 'linkedin', 'whatsapp', 'native']}
                size={50}
            />

          </div>
        </div>
      </main>
  )
}