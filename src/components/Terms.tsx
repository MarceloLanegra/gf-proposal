import { Button } from "./ui/button"

function Terms() {
  const handleEmailClick = () => {

  }

  return (
    <div className="mt-20 text-center">
      <div className='flex flex-col gap-4'>
        <h4 className="text-2xl font-semibold text-center">Términos y condiciones</h4>
        <p className="text-justify text-pretty">Yo, Teresa Meléndez Contreras, doy mi consentimiento a estos términos y condiciones y acepto ser tu novia por siempre.</p>
      </div>
      <Button
        className='mt-6 active:scale-95 bg-pink-600 active:bg-pink-700'
        size='lg'
        onClick={handleEmailClick}
      >
        Acepto
      </Button>
    </div>
  )
}

export default Terms
