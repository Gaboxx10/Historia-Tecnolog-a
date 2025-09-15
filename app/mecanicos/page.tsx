import { Header } from "@/components/header"
import { TechSection } from "@/components/tech-section"
import { Footer } from "@/components/footer"
import { NavigationButtons } from "@/components/navigation-buttons"

export default function MecanicosPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <TechSection
          id="mecanicos"
          title="La Era de los Inventos Mecánicos"
          period="Hasta 1940"
          description="Los primeros pasos hacia la tecnología moderna comenzaron con inventos mecánicos que sentaron las bases de la computación."
          highlights={[
            {
              title: "El Ábaco",
              description:
                "Uno de los primeros instrumentos de cálculo de la historia, utilizado en civilizaciones antiguas como China, Grecia y Roma. Este dispositivo mecánico permitía realizar operaciones aritméticas básicas mediante el movimiento de cuentas en varillas. Su diseño influyó en el desarrollo posterior de máquinas calculadoras más complejas. Representa el primer paso hacia la automatización de los cálculos matemáticos.",
              year: "~2700 a.C.",
            },
            {
              title: "Máquina Analítica de Babbage",
              description:
                "Considerada el primer diseño de un ordenador de uso general, esta máquina conceptual incluía una unidad de procesamiento (molino) y memoria (almacén). Charles Babbage diseñó un sistema que podía ser programado mediante tarjetas perforadas para realizar cualquier operación matemática. Aunque nunca se construyó completamente debido a las limitaciones tecnológicas de la época, estableció los principios fundamentales de la computación moderna.",
              year: "1837",
            },
            {
              title: "Ada Lovelace",
              description:
                "La primera programadora de la historia, escribió el primer algoritmo destinado a ser procesado por una máquina. Sus notas sobre la Máquina Analítica incluían lo que hoy reconocemos como el primer programa de computadora. Lovelace visionó que las máquinas podrían ir más allá de los cálculos numéricos y procesar símbolos, música y arte. Su trabajo pionero estableció las bases teóricas de la programación moderna.",
              year: "1843",
            },
          ]}
          imageUrl="/ancient-mechanical-computing-devices-abacus-gears.jpg"
        />
        <NavigationButtons nextPage="/electronica" nextTitle="Era Electrónica" />
      </main>
      <Footer />
    </div>
  )
}
