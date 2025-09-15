import { Header } from "@/components/header"
import { TechSection } from "@/components/tech-section"
import { Footer } from "@/components/footer"
import { NavigationButtons } from "@/components/navigation-buttons"

export default function InternetPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <TechSection
          id="internet"
          title="La Era de Internet"
          period="1980-2000"
          description="La conectividad global transformó la forma en que nos comunicamos y accedemos a la información."
          highlights={[
            {
              title: "World Wide Web",
              description:
                "Tim Berners-Lee creó la web tal como la conocemos hoy mientras trabajaba en el CERN. Su visión de un sistema de información universal conectado mediante hipertexto revolucionó el acceso al conocimiento. Desarrolló los protocolos HTTP, HTML y las URLs que siguen siendo la base de internet. Su decisión de no patentar la web y mantenerla libre permitió su adopción masiva y transformó la sociedad global.",
              year: "1989",
            },
            {
              title: "Navegador Mosaic",
              description:
                "Desarrollado por Marc Andreessen en la Universidad de Illinois, Mosaic fue el primer navegador web gráfico que popularizó internet entre el público general. Permitía mostrar imágenes junto al texto y tenía una interfaz intuitiva que facilitaba la navegación. Su éxito inspiró el desarrollo de Netscape Navigator y estableció las bases para la guerra de navegadores. Mosaic democratizó el acceso a la web y marcó el inicio de la era de la información digital.",
              year: "1993",
            },
            {
              title: "Fundación de Google",
              description:
                "Larry Page y Sergey Brin fundaron Google con el algoritmo PageRank, que revolucionó la búsqueda web al clasificar páginas según su relevancia y autoridad. Su enfoque matemático para organizar la información mundial transformó internet de un laberinto confuso en una herramienta accesible. Google no solo mejoró la búsqueda, sino que estableció el modelo de negocio basado en publicidad dirigida. Su misión de 'organizar la información mundial' redefinió cómo interactuamos con el conocimiento digital.",
              year: "1998",
            },
          ]}
          imageUrl="/internet-era-world-wide-web-connectivity-1990s.jpg"
          reverse
        />
        <NavigationButtons
          prevPage="/transistor"
          prevTitle="Revolución Transistor"
          nextPage="/futuro"
          nextTitle="Futuro Digital"
        />
      </main>
      <Footer />
    </div>
  )
}
