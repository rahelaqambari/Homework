 function Cart({imgurl, text, number}){
    return (
        <div className="border border-sky-100 h-full w-[33.3%] text-center">
                <img className="hover:scale-105 px-10 pt-10" src={imgurl} alt="" />
          <div className="flex justify-around gap-36 pb-7 pt-4">
              <h1 className=" text-lg font-bold">{text}</h1>
              <h4 className="text-lg font-bold">{number}</h4>
          </div>
        </div>

    )
    
 } 
 export default Cart;