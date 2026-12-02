import Navbar from './Components/Navbar';
import Button from './Components/Button';
import { LuWallet } from "react-icons/lu";
import { LiaCarSideSolid } from "react-icons/lia";
import { IoPerson } from "react-icons/io5"
import { PiAirplane } from "react-icons/pi";
import Cardpayment from './Components/Cardpayment';
import Component from '/Components/ProductCard';


function App() {

  return (
    <>

      <Navbar /><br /><br /> <br />

      <div className="text-center mb-4" style={{ fontFamily: 'Roboto, sans-serif' }}>

        <h1
          className="text-center text-8xl font-regular text-black">

          Step into Style<br /> & Comfort
        </h1> <br />
        <h3 className="text-center text-black opacity-50 text-lg font-regular text-sm">

          loremLorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.<br />
          uis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
        </h3>

      </div>
      <Button />



     <section className="flex flex-nowrap justify-center gap-4 mt-10">

  

  

  
</section><br></br><br></br>

 <Cardpayment/>
 <CardComponent/>


    </>
  )
}

export default App
