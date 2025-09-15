import { Header } from "@/components/header"
import { TimelineSection } from "@/components/timeline-section"
import { Footer } from "@/components/footer"

export default function TimelinePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <div className="py-8">
          <TimelineSection />
        </div>
      </main>
      <Footer />
    </div>
  )
}
