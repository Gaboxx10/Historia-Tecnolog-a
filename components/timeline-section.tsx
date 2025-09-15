import { Card, CardContent } from "@/components/ui/card"
import { Calendar, Cpu, Globe, Brain, Cog } from "lucide-react"
import Link from "next/link"

const timelineEvents = [
  {
    year: "Hasta 1940",
    title: "Inventos Mecánicos",
    description:
      "Los primeros pasos hacia la computación moderna comenzaron con dispositivos mecánicos como el ábaco y la máquina analítica de Charles Babbage. Esta era sentó las bases conceptuales para el procesamiento automático de información. Los inventores de esta época imaginaron máquinas capaces de realizar cálculos complejos sin intervención humana. Sus visiones revolucionarias allanaron el camino para toda la tecnología que vendría después.",
    icon: Cog,
    color: "text-primary",
    bgColor: "bg-primary/20",
    href: "/mecanicos",
    image: "/vintage-mechanical-computing-devices-gears-abacus.jpg",
  },
  {
    year: "1940-1950",
    title: "Era Electrónica",
    description:
      "La Segunda Guerra Mundial catalizó el desarrollo de las primeras computadoras electrónicas como ENIAC y Colossus. Los tubos de vacío reemplazaron los componentes mecánicos, permitiendo cálculos mucho más rápidos. Esta década marcó la transición de los dispositivos mecánicos a los electrónicos verdaderos. Las computadoras comenzaron a procesar información a velocidades nunca antes imaginadas.",
    icon: Calendar,
    color: "text-secondary",
    bgColor: "bg-secondary/20",
    href: "/electronica",
    image: "https://www.moebius-bcn.com/wp-content/uploads/2012/08/colossus-01.jpg",
  },
  {
    year: "1950-1980",
    title: "Revolución Transistor",
    description:
      "El transistor revolucionó completamente la industria tecnológica al reemplazar los voluminosos tubos de vacío. Los microprocesadores hicieron posible la miniaturización y el nacimiento de las computadoras personales. Esta era vio el surgimiento de gigantes como Intel, Apple y Microsoft. La tecnología se volvió más accesible y comenzó a entrar en los hogares de todo el mundo.",
    icon: Cpu,
    color: "text-accent",
    bgColor: "bg-accent/20",
    href: "/transistor",
    image: "https://uvn-brightspot.s3.amazonaws.com/assets/vixes/btg/curiosidades.batanga.com/files/La-historia-de-los-transistores-5.jpg",
  },
  {
    year: "1980-2000",
    title: "Era Internet",
    description:
      "La creación de la World Wide Web transformó la forma en que compartimos información globalmente. Los navegadores web hicieron que Internet fuera accesible para usuarios comunes, no solo académicos. Esta época vio el nacimiento del comercio electrónico y las primeras redes sociales. La conectividad global cambió para siempre la comunicación, el comercio y la cultura mundial.",
    icon: Globe,
    color: "text-chart-4",
    bgColor: "bg-chart-4/20",
    href: "/internet",
    image: "/internet-era-world-wide-web-connectivity-1990s.jpg",
  },
  {
    year: "2000+",
    title: "Futuro Digital",
    description:
      "La inteligencia artificial y el Internet de las Cosas están redefiniendo nuestra relación con la tecnología. La computación cuántica promete resolver problemas que son imposibles para las computadoras clásicas. Los dispositivos inteligentes se integran seamlessly en nuestras vidas diarias. Estamos en el umbral de una nueva era donde la tecnología y la humanidad se fusionan de maneras inimaginables.",
    icon: Brain,
    color: "text-chart-5",
    bgColor: "bg-chart-5/20",
    href: "/futuro",
    image: "https://i.pinimg.com/736x/90/56/d3/9056d37cff0fcead7492b2a4fb4b01cf.jpg",
  },
]

export function TimelineSection() {
  return (
    <section id="timeline" className="py-24 px-4 bg-gradient-to-b from-background to-muted/30">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 bg-primary/20 border border-primary/30 rounded-full px-6 py-3 mb-6">
            <Calendar className="h-5 w-5 text-primary" />
            <span className="text-primary font-semibold">Cronología Tecnológica</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">
            Línea de Tiempo Tecnológica
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty leading-relaxed">
            Un recorrido cronológico por los hitos más importantes que han definido la evolución de la tecnología
            moderna
          </p>
        </div>

        <div className="relative">
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 bg-gradient-to-b from-primary via-secondary to-accent h-full hidden lg:block rounded-full"></div>

          <div className="space-y-16">
            {timelineEvents.map((event, index) => (
              <div key={index} className="relative">
                <div
                  className={`flex items-center ${index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"} flex-col gap-8`}
                >
                  <div className="w-full lg:w-5/12">
                    <Link href={event.href} className="group block">
                      <Card className="overflow-hidden hover:shadow-2xl transition-all duration-500 cursor-pointer group-hover:scale-[1.02] border-0 shadow-lg">
                        <div className="relative h-48 overflow-hidden">
                          <img
                            src={event.image || "/placeholder.svg"}
                            alt={event.title}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                          <div className="absolute bottom-4 left-4 right-4">
                            <span
                              className={`inline-flex items-center gap-2 ${event.bgColor} ${event.color} px-3 py-1 rounded-full text-sm font-semibold border border-current/20`}
                            >
                              <event.icon className="h-4 w-4" />
                              {event.year}
                            </span>
                          </div>
                        </div>
                        <CardContent className="p-6">
                          <h3 className="text-2xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                            {event.title}
                          </h3>
                          <p className="text-muted-foreground leading-relaxed">{event.description}</p>
                          <div className="mt-4 flex items-center text-primary font-semibold group-hover:gap-3 gap-2 transition-all">
                            <span>Explorar más</span>
                            <span className="group-hover:translate-x-1 transition-transform">→</span>
                          </div>
                        </CardContent>
                      </Card>
                    </Link>
                  </div>

                  <div className="hidden lg:flex w-2/12 justify-center">
                    <div
                      className={`w-6 h-6 ${event.bgColor} ${event.color} rounded-full border-4 border-background shadow-xl flex items-center justify-center`}
                    >
                      <event.icon className="h-3 w-3" />
                    </div>
                  </div>

                  <div className="hidden lg:block w-5/12"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
