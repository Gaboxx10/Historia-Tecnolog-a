import { Header } from "@/components/header"
import { TechSection } from "@/components/tech-section"
import { Footer } from "@/components/footer"
import { NavigationButtons } from "@/components/navigation-buttons"

export default function FuturoPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <TechSection
          id="futuro"
          title="El Futuro Digital"
          period="2000 en adelante"
          description="La inteligencia artificial y las tecnologías emergentes están redefiniendo nuestro mundo."
          highlights={[
            {
              title: "Inteligencia Artificial",
              description:
                "Los algoritmos de aprendizaje automático han evolucionado desde simples sistemas expertos hasta redes neuronales profundas capaces de reconocer patrones complejos. La IA moderna puede procesar lenguaje natural, generar contenido creativo, diagnosticar enfermedades y conducir vehículos autónomos. Tecnologías como GPT, DALL-E y sistemas de visión computacional están transformando industrias enteras. El futuro promete IA general que podría igualar o superar la inteligencia humana en múltiples dominios.",
              year: "2000s",
            },
            {
              title: "Internet de las Cosas",
              description:
                "La conectividad se ha extendido más allá de computadoras y smartphones para incluir electrodomésticos, vehículos, sensores industriales y dispositivos médicos. Esta red de objetos inteligentes recopila datos en tiempo real, optimiza procesos y permite nuevas formas de interacción con nuestro entorno. Ciudades inteligentes utilizan IoT para gestionar tráfico, energía y servicios públicos de manera eficiente. La convergencia de IoT con IA está creando ecosistemas autónomos que aprenden y se adaptan continuamente.",
              year: "2010s",
            },
            {
              title: "Computación Cuántica",
              description:
                "Los ordenadores cuánticos aprovechan principios de la mecánica cuántica como superposición y entrelazamiento para procesar información de formas imposibles para computadoras clásicas. Empresas como IBM, Google y startups especializadas están desarrollando sistemas que podrían resolver problemas complejos en criptografía, simulación molecular y optimización. Aunque aún en desarrollo, la computación cuántica promete revolucionar campos como la medicina personalizada, el diseño de materiales y la inteligencia artificial avanzada.",
              year: "2020s",
            },
          ]}
          imageUrl="https://i.pinimg.com/736x/90/56/d3/9056d37cff0fcead7492b2a4fb4b01cf.jpg"
        />
        <NavigationButtons prevPage="/internet" prevTitle="Era Internet" />
      </main>
      <Footer />
    </div>
  )
}
