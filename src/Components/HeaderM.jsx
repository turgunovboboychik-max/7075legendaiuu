
import { MdOutlineShoppingBag } from "react-icons/md";



const HeaderM = () => {
    return (
        <div>
            <header>
                <div className='max-w-[100%] w-[85%] mx-auto' >
                    <div className='font-bold flex justify-between items-center'>
                        <div>
                            <p className='text-[34px] bg-gradient-to-r from-[#FF6432] to-[#FFA228] bg-clip-text text-transparent' >pizzashop</p>
                        </div>

                        <div className='flex gap-2.5' >
                            <ul className='flex gap-5' >
                                <li><a href="">Home</a></li>
                                <li><a href="">Menu</a></li>
                                <li><a href="">Events</a></li>
                                <li><a href="">About us</a></li>
                            </ul>
                        </div>

                        <div className="flex gap-3.5 items-center" >
                            <button className='bg-gradient-to-r from-[#FF5D29] to-[#FE9C1C] w-[100px] h-[30px] rounded-[10px]'>Log in</button>
                            <MdOutlineShoppingBag className='w-[30px] h-[30px] bg-[#FF6932] rounded-[10px]' />

                        </div>


                    </div>
                </div>
            </header>
        </div>
    )
}

export default HeaderM