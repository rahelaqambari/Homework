function Forthpart (){
    return(
        <div className="h-screen w-full grid grid-cols-2 grid-rows-1 items-center justify-center gap-12">
            <div>
                <p className="text-center">BLOCKS COLLECTION</p>
                <h1 className="font-bold text-5xl pl-4">Stomatology includes the ultimate creative block collection</h1>
            </div>
            <div className=" w-[80%] flex justify-center items-center h-[80%] border-l-8 border-r-8 border-sky-200  ">
              <div className="w-full h-full overflow-y-scroll overflow-hidden" >
                <img className="pt-4 " src="/images/1 (3).jpg" alt="" />
                <img className="pt-4 " src="/images/2 (6).jpg" alt="" />
                <img className="pt-4 " src="/images/3 (4).jpg" alt="" />
                <img className="pt-4 " src="/images/2-1.webp" alt="" />
              
              </div>

            </div>
        </div>
    )
}
export default Forthpart;