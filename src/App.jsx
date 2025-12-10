import Footer from "./components/Footer"
import Header from "./components/Header"
import HeroStudent from "./components/HeroStudent"
import Navbar from "./components/Navbar"

function App() {
  return (
    <>
    <div className="bg-slate-950 text-white min-h-screen">
      {/* <h1>Assalmaoalaikm</h1> */}
      <Navbar />
      <Header/>
      <HeroStudent/>
      <Footer/>
    </div>
      
    </>
  )
}

export default App
