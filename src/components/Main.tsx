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

const content = [
  {
    id: 1,
    text: "Hola, mi reina.",
  },
  {
    id: 2,
    text: "asd",
  },
  {
    id: 3,
    text: "aadsfsds asdasfas saddasdas asdsa",
  },
  {
    id: 4,
    text: "Y me preguntaba...",
  },
  {
    id: 5,
    text: "¿Quisieras ser mi novia?",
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
      <Carousel className='min-w-full max-w-48'>
        {/* <Carousel> */}
        <CarouselContent>
          {content.map((item) => (
            <CarouselItem key={item.id} className=''>
              <div className='p-1'>
                <Card>
                  <CardContent className='p-6'>
                    <span className='text-4xl font-semibold'>{item.text}</span>
                  </CardContent>
                </Card>
              </div>
              {item.id === content.length && (
                <>
                  <div className='flex gap-4 justify-center mt-10 items-center'>
                    <Button
                      disabled={showTerms}
                      onClick={handleYesClick}
                      className='active:scale-95 bg-pink-600 active:bg-pink-700'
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
                        className='active:scale-95 bg-pink-600 active:bg-pink-700'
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
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </main>
  )
}

export default Main
