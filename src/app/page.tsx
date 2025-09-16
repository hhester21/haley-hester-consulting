import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Mail, ExternalLink, Linkedin, FileText } from "lucide-react"
import Link from "next/link"

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <header className="fixed top-0 right-0 z-50 p-6">
        <Link
          href="mailto:haley@hestercopilot.com"
          className="text-sm text-orange-400 hover:text-orange-300 transition-colors"
        >
          haley@hestercopilot.com
        </Link>
      </header>

      {/* Enhanced Header with Name and Tagline */}
      <div className="fixed top-0 left-0 z-50 p-6">
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-orange-500 to-red-600 p-0.5">
            <div className="w-full h-full rounded-full bg-gray-800 flex items-center justify-center">
              <span className="text-sm font-bold text-white">HH</span>
            </div>
          </div>
          <div>
            <div className="text-white font-semibold text-lg">Haley Hester Juarez</div>
            <div className="text-orange-400 text-sm">AI-Powered Growth for Startups & Enterprises</div>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center px-6 relative overflow-hidden">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          {/* Profile Image */}
          <div className="relative">
            <div className="w-80 h-80 mx-auto lg:mx-0 rounded-full bg-gradient-to-br from-orange-500 to-red-600 p-1">
              <div className="w-full h-full rounded-full bg-gray-800 flex items-center justify-center">
                <span className="text-6xl font-bold text-white">HH</span>
              </div>
            </div>
          </div>

          {/* Hero Text */}
          <div className="text-center lg:text-left">
            <h1 className="text-5xl lg:text-7xl font-bold mb-6 leading-tight">
              I'M{" "}
              <span className="bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent">
                HALEY
              </span>
              <br />
              LET'S TALK
              <br />
              ABOUT
              <br />
              <span className="text-orange-400">OPERATIONS<br />EFFICIENCY.</span>
            </h1>
          </div>
        </div>

        {/* Floating Elements */}
        <div className="absolute top-1/4 left-1/4 w-12 h-12 bg-orange-500/20 rounded-lg rotate-45 animate-pulse"></div>
        <div className="absolute top-3/4 right-1/4 w-8 h-8 bg-red-500/20 rounded-full animate-bounce"></div>
        <div className="absolute bottom-1/4 left-1/3 w-6 h-6 bg-orange-400/20 rounded-sm rotate-12 animate-pulse"></div>
      </section>

      {/* Enhanced About Section with Storytelling */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-8 text-lg leading-relaxed text-gray-300">
            <p className="text-3xl font-light text-white leading-relaxed">
              From the trenches of early-stage startups to the cutting edge of AI and blockchain — I've spent over a <span className="text-orange-400 font-medium">decade turning ambitious visions into profitable realities</span>.
            </p>

            <p className="text-xl">
              It started in those critical early days where every decision mattered, every process needed optimization, and every dollar had to work harder. That's where I learned that <span className="text-orange-400 font-medium">operational efficiency isn't just about saving time — it's about unlocking exponential growth</span>.
            </p>

            <p>
              Today, as a consultant specializing in <span className="text-white font-medium">AI workplace automation, Bitcoin, blockchain, HubSpot, operations, sales, and customer success</span>, I help ambitious teams navigate the digital economy and scale sustainably through intelligent process optimization.
            </p>

            <div className="bg-zinc-900/50 p-8 rounded-lg border border-orange-500/20">
              <h3 className="text-xl font-semibold text-orange-400 mb-4">Proven Track Record</h3>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <span className="text-orange-400 mr-3">•</span>
                  <span>Built <span className="text-orange-400 font-medium">high-performance teams from the ground up</span> across multiple successful startups</span>
                </li>
                <li className="flex items-start">
                  <span className="text-orange-400 mr-3">•</span>
                  <span>Managed a <span className="text-orange-400 font-medium">$4M+ book of business</span>, consistently closing high-stakes deals with C-suite executives</span>
                </li>
                <li className="flex items-start">
                  <span className="text-orange-400 mr-3">•</span>
                  <span>Implemented AI solutions that <span className="text-orange-400 font-medium">accelerated workplace processes by 40-60%</span></span>
                </li>
                <li className="flex items-start">
                  <span className="text-orange-400 mr-3">•</span>
                  <span>Optimized sales funnels with HubSpot to <span className="text-orange-400 font-medium">boost client revenue by 20-30%</span> consistently</span>
                </li>
              </ul>
            </div>

            <p>
              Whether you're <span className="text-orange-400 font-medium">implementing AI to eliminate operational bottlenecks</span>, leveraging blockchain for unbreakable security and transparency, or optimizing your entire revenue engine — I blend deep technical expertise with practical business strategy to deliver measurable results.
            </p>

            <p className="text-xl font-light text-white">
              The digital economy waits for no one. If you're a startup founder, executive, or team leader ready to harness AI's power for faster processes and explosive growth, let's build something extraordinary together.
            </p>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 px-6 bg-zinc-900/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16">
            Expertise That <span className="text-orange-400">Drives Results</span>
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="bg-black/50 border-orange-500/20 hover:border-orange-500/40 transition-all duration-300">
              <CardContent className="p-8">
                <div className="w-12 h-12 bg-orange-500/20 rounded-lg flex items-center justify-center mb-6">
                  <span className="text-2xl">🤖</span>
                </div>
                <h3 className="text-xl font-bold mb-4 text-white">AI Workplace Implementation</h3>
                <p className="text-gray-300">Transform your operations with AI automation, accelerating processes and eliminating bottlenecks for measurable productivity gains.</p>
              </CardContent>
            </Card>

            <Card className="bg-black/50 border-orange-500/20 hover:border-orange-500/40 transition-all duration-300">
              <CardContent className="p-8">
                <div className="w-12 h-12 bg-orange-500/20 rounded-lg flex items-center justify-center mb-6">
                  <span className="text-2xl">₿</span>
                </div>
                <h3 className="text-xl font-bold mb-4 text-white">Bitcoin & Blockchain</h3>
                <p className="text-gray-300">Years deep in crypto, turning cutting-edge blockchain tech into business advantages and unbreakable security solutions.</p>
              </CardContent>
            </Card>

            <Card className="bg-black/50 border-orange-500/20 hover:border-orange-500/40 transition-all duration-300">
              <CardContent className="p-8">
                <div className="w-12 h-12 bg-orange-500/20 rounded-lg flex items-center justify-center mb-6">
                  <span className="text-2xl">📈</span>
                </div>
                <h3 className="text-xl font-bold mb-4 text-white">Sales & Revenue Growth</h3>
                <p className="text-gray-300">Proven track record of boosting client revenue by 20-30% through optimized sales funnels and data-driven strategies.</p>
              </CardContent>
            </Card>

            <Card className="bg-black/50 border-orange-500/20 hover:border-orange-500/40 transition-all duration-300">
              <CardContent className="p-8">
                <div className="w-12 h-12 bg-orange-500/20 rounded-lg flex items-center justify-center mb-6">
                  <span className="text-2xl">🔧</span>
                </div>
                <h3 className="text-xl font-bold mb-4 text-white">HubSpot & Operations</h3>
                <p className="text-gray-300">Expert in leveraging HubSpot to streamline operations, automate processes, and create scalable business systems.</p>
              </CardContent>
            </Card>

            <Card className="bg-black/50 border-orange-500/20 hover:border-orange-500/40 transition-all duration-300">
              <CardContent className="p-8">
                <div className="w-12 h-12 bg-orange-500/20 rounded-lg flex items-center justify-center mb-6">
                  <span className="text-2xl">🚀</span>
                </div>
                <h3 className="text-xl font-bold mb-4 text-white">Startup Growth</h3>
                <p className="text-gray-300">Decade of experience building high-performance teams and scaling early-stage startups from ground up.</p>
              </CardContent>
            </Card>

            <Card className="bg-black/50 border-orange-500/20 hover:border-orange-500/40 transition-all duration-300">
              <CardContent className="p-8">
                <div className="w-12 h-12 bg-orange-500/20 rounded-lg flex items-center justify-center mb-6">
                  <span className="text-2xl">⚡</span>
                </div>
                <h3 className="text-xl font-bold mb-4 text-white">Process Optimization</h3>
                <p className="text-gray-300">Navigate digital transformation with AI-powered solutions that align technology with strategic business goals for maximum efficiency.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Social Links Section */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-8">
            Stay <span className="text-orange-400">Connected</span>
          </h2>
          <p className="text-xl text-gray-300 mb-12">
            Follow my insights on AI implementation, operations efficiency, Bitcoin, blockchain, and business growth
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Button asChild size="lg" className="bg-orange-500 hover:bg-orange-600 text-black font-semibold">
              <Link href="https://substack.com" target="_blank" rel="noopener noreferrer">
                <FileText className="mr-2 h-5 w-5" />
                Read My Substack
                <ExternalLink className="ml-2 h-4 w-4" />
              </Link>
            </Button>

            <Button asChild variant="outline" size="lg" className="border-orange-500 text-orange-400 hover:bg-orange-500 hover:text-black">
              <Link href="https://www.linkedin.com/in/haleyhester" target="_blank" rel="noopener noreferrer">
                <Linkedin className="mr-2 h-5 w-5" />
                Connect on LinkedIn
                <ExternalLink className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 px-6 bg-black relative overflow-hidden">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-12">
            <h2 className="text-4xl lg:text-6xl font-bold mb-8 leading-tight">
              Ready to{" "}
              <span className="bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent">
                Transform
              </span>{" "}
              Your Operations?
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              I'm always up for a conversation. Reach out to explore how AI implementation and cutting-edge operational strategies can drive your success forward.
            </p>
          </div>

          <div className="space-y-6">
            <Button asChild size="lg" className="bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white font-semibold text-lg px-8 py-6 h-auto">
              <Link href="mailto:haley@hestercopilot.com">
                <Mail className="mr-3 h-6 w-6" />
                Let's Talk - haley@hestercopilot.com
              </Link>
            </Button>

            <p className="text-sm text-gray-500">
              AI implementation • Blockchain consulting • Operations optimization for explosive growth
            </p>
          </div>
        </div>

        {/* Background Elements */}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-red-500/5 rounded-full blur-3xl"></div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-gray-800">
        <div className="max-w-6xl mx-auto text-center text-gray-500">
          <p>&copy; 2024 Haley Hester Juarez. Accelerating business growth through AI and cutting-edge technology.</p>
        </div>
      </footer>
    </div>
  )
}
