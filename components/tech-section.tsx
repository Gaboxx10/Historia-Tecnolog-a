import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar } from "lucide-react"

interface Highlight {
  title: string
  description: string
  year: string
}

interface TechSectionProps {
  id: string
  title: string
  period: string
  description: string
  highlights: Highlight[]
  imageUrl: string
  reverse?: boolean
}

export function TechSection({
  id,
  title,
  period,
  description,
  highlights,
  imageUrl,
  reverse = false,
}: TechSectionProps) {
  return (
    <section id={id} className="py-20 px-4">
      <div className="container mx-auto max-w-7xl">
        <div className={`grid lg:grid-cols-2 gap-12 items-center ${reverse ? "lg:grid-flow-col-dense" : ""}`}>
          {/* Content */}
          <div className={reverse ? "lg:col-start-2" : ""}>
            <div className="mb-6">
              <Badge variant="secondary" className="mb-4">
                <Calendar className="w-4 h-4 mr-2" />
                {period}
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">{title}</h2>
              <p className="text-lg text-muted-foreground text-pretty">{description}</p>
            </div>

            <div className="space-y-4">
              {highlights.map((highlight, index) => (
                <Card key={index} className="hover:shadow-md transition-shadow duration-300">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg">{highlight.title}</CardTitle>
                      <Badge variant="outline">{highlight.year}</Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <p className="text-muted-foreground">{highlight.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Image */}
          <div className={reverse ? "lg:col-start-1" : ""}>
            <div className="relative">
              <img
                src={imageUrl || "/placeholder.svg"}
                alt={title}
                className="w-full h-96 object-cover rounded-lg shadow-lg"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-lg"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
