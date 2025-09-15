import { Header } from "@/components/header"
import { TechSection } from "@/components/tech-section"
import { Footer } from "@/components/footer"
import { NavigationButtons } from "@/components/navigation-buttons"

export default function TransistorPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <TechSection
          id="transistor"
          title="La Revolución del Transistor"
          period="1950-1980"
          description="La transición de los tubos de vacío a los transistores revolucionó la tecnología, haciendo las computadoras más pequeñas y accesibles."
          highlights={[
            {
              title: "Invención del Transistor",
              description:
                "Inventado por John Bardeen, Walter Brattain y William Shockley en Bell Labs, el transistor reemplazó los tubos de vacío voluminosos y poco fiables. Este dispositivo semiconductor podía amplificar señales y actuar como interruptor usando una fracción de la energía y espacio. Su invención marcó el inicio de la era de la electrónica moderna, permitiendo la miniaturización que haría posibles las computadoras personales, radios portátiles y eventualmente los smartphones.",
              year: "1947",
            },
            {
              title: "Fundación de Intel",
              description:
                "Fundada por Robert Noyce y Gordon Moore, Intel nació con la visión de crear circuitos integrados más avanzados. La empresa revolucionaría la industria con el desarrollo del microprocesador, concentrando la potencia de procesamiento en un solo chip. Su famosa 'Ley de Moore' predijo que la densidad de transistores se duplicaría cada dos años, estableciendo el ritmo de innovación que definiría la industria tecnológica durante décadas.",
              year: "1968",
            },
            {
              title: "Apple II",
              description:
                "Diseñada por Steve Wozniak, la Apple II fue una de las primeras computadoras personales verdaderamente exitosas comercialmente. Incluía características revolucionarias como gráficos en color, sonido integrado y la capacidad de ejecutar software desde disquetes. Su diseño elegante en una carcasa de plástico beige y su facilidad de uso la convirtieron en la computadora que llevó la informática personal a hogares y escuelas, estableciendo a Apple como pionera en el mercado de consumo.",
              year: "1977",
            },
          ]}
          imageUrl="https://uvn-brightspot.s3.amazonaws.com/assets/vixes/btg/curiosidades.batanga.com/files/La-historia-de-los-transistores-5.jpg"
        />
        <NavigationButtons
          prevPage="/electronica"
          prevTitle="Era Electrónica"
          nextPage="/internet"
          nextTitle="Era Internet"
        />
      </main>
      <Footer />
    </div>
  )
}
