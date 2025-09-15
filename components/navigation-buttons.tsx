import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight } from "lucide-react"
import Link from "next/link"

interface NavigationButtonsProps {
  prevPage?: string
  prevTitle?: string
  nextPage?: string
  nextTitle?: string
}

export function NavigationButtons({ prevPage, prevTitle, nextPage, nextTitle }: NavigationButtonsProps) {
  return (
    <div className="py-12 px-4">
      <div className="container mx-auto max-w-4xl">
        <div className="flex justify-between items-center">
          {prevPage ? (
            <Link href={prevPage}>
              <Button variant="outline" className="flex items-center gap-2 bg-transparent">
                <ChevronLeft className="h-4 w-4" />
                {prevTitle}
              </Button>
            </Link>
          ) : (
            <div></div>
          )}

          <Link href="/">
            <Button variant="ghost">Volver al Inicio</Button>
          </Link>

          {nextPage ? (
            <Link href={nextPage}>
              <Button className="flex items-center gap-2">
                {nextTitle}
                <ChevronRight className="h-4 w-4" />
              </Button>
            </Link>
          ) : (
            <div></div>
          )}
        </div>
      </div>
    </div>
  )
}
