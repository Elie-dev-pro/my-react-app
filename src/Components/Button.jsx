

export function Button() {
    return (
        <div className="flex flex-col gap-4 font- Roboto, sans-serif">
            <div className="flex flex-row items-center justify-center gap-4 mt-10">
                <a className="bg-black text-white px-4 py-2 rounded" href="#Shop Now">Shop Now</a>
                <a className="bg-white text-black px-4 py-2 rounded border border-black" href="#Explore Collection">Explore Collection</a>
            </div>
            <div className="flex items-center justify-center relative mt-10  h-50 ">
                <h1 className="text-[200px] text-gray-300 font-bold absolute z-0 londrina-outline-regular  ">SHOES</h1>
                <img className="absolute z-1" src="images-removebg-preview.png"
                    alt="" />
            </div>
        </div>
    )
}


export default Button;