import { Header } from "@/components/header"
import { TechSection } from "@/components/tech-section"
import { Footer } from "@/components/footer"
import { NavigationButtons } from "@/components/navigation-buttons"

export default function ElectronicaPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <TechSection
          id="electronica"
          title="El Nacimiento de la Electrónica"
          period="1940-1950"
          description="La Segunda Guerra Mundial impulsó el desarrollo de las primeras computadoras electrónicas."
          highlights={[
            {
              title: "Computadora Colossus",
              description:
                "Utilizada para descifrar códigos alemanes durante la Segunda Guerra Mundial, Colossus fue una de las primeras computadoras electrónicas programables. Desarrollada en secreto en Bletchley Park, procesaba mensajes cifrados con el sistema Lorenz a velocidades impensables para la época. Su existencia se mantuvo clasificada durante décadas, pero su impacto en el desarrollo de la criptografía y la computación fue fundamental para el futuro de la tecnología.",
              year: "1943",
            },
            {
              title: "ENIAC",
              description:
                "El Electronic Numerical Integrator and Computer fue el primer ordenador digital electrónico de propósito general. Pesaba 30 toneladas, ocupaba 167 metros cuadrados y consumía 150 kW de energía, pero podía realizar 5,000 operaciones por segundo. Programado mediante cables y switches, ENIAC demostró el potencial de la computación electrónica y estableció los principios que guiarían el desarrollo de futuras generaciones de computadoras.",
              year: "1946",
            },
            {
              title: "Tubos de Vacío",
              description:
                "La tecnología base que permitió las primeras computadoras electrónicas, los tubos de vacío funcionaban como interruptores electrónicos controlando el flujo de corriente. Aunque revolucionarios para su época, eran grandes, consumían mucha energía, generaban calor excesivo y se quemaban frecuentemente. Su fragilidad y limitaciones impulsaron la búsqueda de alternativas más eficientes, preparando el camino para la invención del transistor.",
              year: "1940s",
            },
          ]}
          imageUrl="https://www.moebius-bcn.com/wp-content/uploads/2012/08/colossus-01.jpg"
          reverse
        />
        <NavigationButtons
          prevPage="/mecanicos"
          prevTitle="Inventos Mecánicos"
          nextPage="/transistor"
          nextTitle="Revolución Transistor"
        />
      </main>
      <Footer />
    </div>
  )
}
