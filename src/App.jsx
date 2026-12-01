import Navbar from './Components/Navbar';
import Button from './Components/Button';
import { LuWallet } from "react-icons/lu";
import { LiaCarSideSolid } from "react-icons/lia";
import { IoPerson } from "react-icons/io5"
import { PiAirplane } from "react-icons/pi";
import Cardpaymnet from './Components/Cardpayment';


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

  <div className="bg-gray-200 w-[200px] min-h-[150px] flex flex-col items-center justify-center p-4 rounded-lg">
    <span>
    <LuWallet className="text-3xl text-white mb-2 bg-black" />
    </span>
    <h2 className="text-xl font-bold text-gray-800">All Payment Methods</h2>
    <p className="text-gray-600 text-center mt-2">
      Lorem Ipsum is simply dummy text of the printing and .
    </p>
  </div>

  <div className="bg-gray-200 w-[200px] min-h-[150px] flex flex-col items-center justify-center p-4 rounded-lg">
    <PiAirplane className="text-3xl text-gray-700 mb-2" />
    <h2 className="text-xl font-bold text-gray-800">Great Value</h2>
    <p className="text-gray-600 text-center mt-2">
      Lorem Ipsum is simply dummy text of the printing and typesetting industry.
    </p>
  </div>

  <div className="bg-gray-200 w-[200px] min-h-[150px] flex flex-col items-center justify-center p-4 rounded-lg">
    <IoPerson className="text-3xl text-gray-700 mb-2" />
    <h2 className="text-xl font-bold text-gray-800">Customers Service</h2>
    <p className="text-gray-600 text-center mt-2">
      Lorem Ipsum is simply dummy text of the printing and typesetting industry.
    </p>
  </div>

  <div className="bg-gray-200 w-[200px] min-h-[150px] flex flex-col items-center justify-center p-4 rounded-lg">
    <LiaCarSideSolid className="text-3xl text-gray-700 mb-2" />
    <h2 className="text-xl font-bold text-gray-800">Completely free shipping</h2>
    <p className="text-gray-600 text-center mt-2">
      Lorem Ipsum is simply dummy text of the printing and typesetting industry.
    </p>
  </div>

</section><br></br><br></br><br></br>
<div className="ml-45 flex flex-rows gap-40 rounder-lg">

  <div>
  <h1 className="text-3xl font-bold text-gray-800">
    Best in the <br />
    categories
  </h1>
  <p className="font-bold text-white bg-black w-[200px] h-[30px] flex items-center  rounded-lg">
    for woman
  </p>
  <p className="mt-0 shadow-sm w-50">
    for man
  </p>
  <p className="mt-0 shadow-sm w-50">
    for kid
  </p>
  </div>

  <div className="flex flex-rows gap-7 items-center justify-center">
  <img className='w-40 h-30' src="https://cdn.rikeys.co.ke/resized_1628554640.jpg" alt=""/>
  <img className="w-40 h-30" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQUT0j6c1qT5VAP4BXX3tio6RM8sgsZ-bmK_A5KC7GZo-3XCI6re9bDLA_T&s=10" alt=""/>
  <img className='w-40 h-30' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQlji9JM6CZkMiRGCQi4h60EPLpTDv9XvLRm7ejpnZLtBH4XQuI1HN5lQ5w&s=10" alt="" />
  </div>
</div>
 
  


    </>
  )
}

export default App
