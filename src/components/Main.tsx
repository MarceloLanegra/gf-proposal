import { Card, CardContent } from "@/components/ui/card"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { useState } from "react"
import { Button } from "./ui/button"
import { Heart, HeartCrack } from "lucide-react"
import Terms from "./Terms"
import First from "../assets/first.webp"
import Together from "../assets/tog.webp"
import { twMerge } from "tailwind-merge"

const content = [
  {
    id: 1,
    text: "Hola, mi reina.",
    className: "text-4xl",
  },
  {
    id: 2,
    text: "Ha pasado exactamente un mes desde nuestra primera salida.",
    className: "text-3xl",
  },
  {
    id: 3,
    text: "Ante todo, gracias por haberme permitido entrar a tu vida. Nunca olvidaré aquel día en que nos quedamos conversando hasta las 3am. ¿Pero sabes? Solo bastó unos minutos para ver lo maravillosa mujer que eres y para saber que contigo lo quería (quiero) todo. Quiero hacerte eternamente feliz, seguir descubriéndote y apoyarte en cada una de tus metas. Tú eres el significado de la palabra amor. ",
    className: "text-2xl",
  },
  {
    id: 4,
    text: "Eres el mejor regalo de mi vida.",
    className: "text-3xl",
  },
  {
    id: 5,
    text: "Y me preguntaba...",
    className: "text-4xl",
  },
  {
    id: 6,
    text: "¿Quisieras ser mi novia?",
    className: "text-5xl",
  },
]

function Main() {
  const [count, setCount] = useState(0)
  const [showTerms, setShowTerms] = useState(false)
  const [yesButtonSize, setYesButtonSize] = useState({
    width: 75,
    height: 40,
  })
  const [noButtonSize, setNoButtonSize] = useState({
    width: 75,
    height: 40,
  })

  const handleYesClick = () => {
    setShowTerms((current) => !current)
  }

  const handleNoClick = () => {
    setCount((prev) => prev + 1)
    setYesButtonSize((current) => ({
      width: current.width + 5,
      height: current.height + 5,
    }))
    setNoButtonSize((current) => ({
      width: current.width - 5,
      height: current.height - 5,
    }))
  }

  return (
    <main className='flex-1 flex justify-center items-center p-14'>
      <Carousel
        className='min-w-full max-w-48'
        opts={{ watchDrag: !showTerms }}
      >
        <CarouselContent>
          {content.map((item) => (
            <CarouselItem
              key={item.id}
              className='flex flex-col justify-center'
            >
              {item.id === 2 && (
                <div className='align-middle mb-10'>
                  <img src={First} className='rounded-2xl' />
                </div>
              )}
              {item.id === 4 && (
                <div className='align-middle mb-10'>
                  <img src={Together} className='rounded-2xl' />
                </div>
              )}
              {item.id === content.length && (
                <div className='align-middle mb-10'>
                  <img
                    src='https://lh3.googleusercontent.com/aida-public/AB6AXuACysQNWNw-_ge-0WcTLVwLQExWQEhyvLZjJtLEyXnIV26YwpByiU9zAXVgAD7pzZh_EYMAHQuRzOzCpiiLXa7989wivmuzsEn4NtbJMjbe_mLf1d34h98I4-62kUl6bq2ErcmMWMI4arSoBuKQx7VH-AJIEs8CMYs-tnX2d08yhOleP52712fnkoT9zVUAKbvkK4ndLU9sekjXBOSWGV-FWRcWTDVcl-VpQ_ih9zwwU0uGRqbkKQh9I31ea6LikVURX41Lez0PUiM'
                    className='rounded-2xl'
                  />
                </div>
              )}
              <div className='p-1'>
                <Card>
                  <CardContent className='p-6'>
                    <span
                      className={twMerge(
                        item.className,
                        "font-cursive block text-center text-pretty"
                      )}
                    >
                      {item.text}
                    </span>
                  </CardContent>
                </Card>
              </div>
              {item.id === content.length && (
                <>
                  <div className='flex gap-4 justify-center mt-10 items-center'>
                    <Button
                      disabled={showTerms}
                      onClick={handleYesClick}
                      className='bg-pink-600 active:bg-pink-700 transition-transform hover:scale-110 active:scale-95 text-md'
                      style={{
                        width: yesButtonSize.width,
                        height: yesButtonSize.height,
                      }}
                    >
                      Sí!
                      <Heart />
                    </Button>
                    {count !== 10 && (
                      <Button
                        disabled={showTerms}
                        onClick={handleNoClick}
                        className='bg-pink-600 active:bg-pink-700 transition-transform hover:scale-110 active:scale-95 text-md'
                        style={{
                          width: noButtonSize.width,
                          height: noButtonSize.height,
                        }}
                      >
                        No
                        <HeartCrack />
                      </Button>
                    )}
                  </div>
                  {showTerms && <Terms />}
                </>
              )}
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious disabled={showTerms} />
        <CarouselNext />
      </Carousel>
    </main>
  )
}

export default Main
