import one from './assets/one.jpg'    
import tow from './assets/tow.jpg'    
import three from './assets/three.jpg'    
import four from './assets/four.jpg'    
import five from './assets/five.jpg' 
import Cart from './cart'
   
function Carts(){
    const Carts = [
        {
        imgurl: one,
        Text: "Dentist",
        number: "01",
        },
         {
        imgurl:tow,
        Text: "Dental Clinic",
        number: "02",
        },
         {
        imgurl: three,
        Text: "Cosmetic Dentistry",
        number: "03",
        },
         {
        imgurl: four,
        Text: "Children's Dentistry",
        number: "04",
        },
         {
        imgurl: five,
        Text: "Services & Shop",
        number: "05",
        },
       
    ]
    return <div className='flex flex-wrap w-full h-full bg-sky-200'>
        {Carts.map(cart =>(
           <Cart key={cart.Text} imgurl ={cart.imgurl} text ={cart.Text} number = {cart.number} /> 
        ))}
        <div className='w-[33.3%]  flex  flex-col items-center-safe justify-center border-b border-white  '>
            <h1 className='text-2xl font-bold'>Dentist & Dental Clinic</h1>
            <h1 className='text-2xl font-bold pb-7'>Wordpress Theme</h1>
             <button className="bg-sky-400 h-14 w-44 rounded-4xl ">Purchase theme</button>
        </div>

    </div>
}
export default Carts;