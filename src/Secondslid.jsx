export default function Secondslider(){
    return(
        <div className="h-screen w-full text-center relative bg-sky-200 flex  justify-center">
            <div className="h-[70%] w-[78%]">
                <img src="/images/1.jpg" alt="" />
                <h1 className="h-14 w-full bg-green-700 text-white pt-3"> Takes Secondes to Makeproofread Content</h1>
            </div>
            <div className=" flex justify-between gap-20  items-end absolute  bottom-12">
                <img className="h-[24%] w-[40%] " src="/images/2.jpg" alt="" />
                <img className="h-[24%] w-[16%]" src="/images/3.jpg" alt="" />
                
            </div>

        </div>
    );
}