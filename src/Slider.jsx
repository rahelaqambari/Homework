import { useEffect, useState } from "react";

function Slider(){
    const [slider,setslider] = useState([
        {
             img : "images/3 (7).jpg"
        },
        //  {
        //      img : "images/2 (1).jpg"
        // },
        //  {
        //      img : "images/2-1.webp"
        // },
    ]);
    const [curentindex,setcurentindex] = useState(0);
    useEffect(()=>{
        const interval = setInterval(()=>{
            setcurentindex((index)=> (index+1)% slider.length)
        },3000);
        return()=>clearInterval(interval);
    },[Slider.length]
)
    return (
        <div className="h-screen w-full relative ">
            <img className="h-full w-full" src={slider[curentindex].img} alt="" />
            <div className=" absolute top-0 left-0 h-[120px] w-full border-b-white border-2 border-transparent flex justify-between items-center px-5">
                <img className="h-10 w-10" src="/images/logo.webp" alt="" />
                <div className="flex justify-center w-1/2 items-center pl-32 gap-6 text-center">
                    <h1 className="text-3xl font-bold text-white  cursor-pointer w-full border-b-2 hover:border-block border-hidden  ">Demos</h1>
                    <h1 className="text-3xl font-bold text-white  cursor-pointer w-full border-b-2 hover:border-block border-hidden  ">Documentation</h1>
                    <h1 className="text-3xl font-bold text-white  cursor-pointer w-full border-b-2 hover:border-block border-hidden  ">Support</h1>
                </div>
                <button className="bg-sky-400 h-14 w-44 rounded-4xl">Purchase theme</button>
            </div>
            <div className="absolute bottom-4 left-2 flex flex-col ">
                <h1 className="text-white text-7xl font-bold pt-4">Dentist & </h1>
                <h1 className="text-white text-7xl font-bold">Dental Clinic </h1>
            </div>
        </div>
    );
}
export default Slider;