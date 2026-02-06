import HeartBg from './assets/heart-bg.webp'
import Main from "./components/Main"
import Footer from "./components/Footer"

function App() {
  return (
    <div className='flex flex-col min-h-dvh bg-cover bg-center' style={{ backgroundImage: `url(${HeartBg})`}}>
      <Main />
      <Footer />
    </div>
  )
}

export default App
