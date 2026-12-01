import { CiSearch } from 'react-icons/ci';
import { GiRunningShoe } from 'react-icons/gi';
import { IoCartOutline } from 'react-icons/io5';
import { IoMdContact } from 'react-icons/io';

export function Navbar() {
    return (
        <header
            className="flex items-center justify-between p-4 shadow-sm"
            style={{ fontFamily: 'Roboto, sans-serif' }}
        >
            <div className="flex items-center gap-2">
                <GiRunningShoe size={30} />
                <div>
                    <h1 className="text-xl font-bold">Brand Name</h1>
                    <p className="text-sm text-muted-foreground">
                        Tagline Here
                    </p>
                </div>
            </div>

            <nav className="flex flex-1 items-center justify-center gap-10">
                <a href="#home">Home</a>
                <a href="#shop">Shop</a>
                <a href="#collections">Collections</a>
                <a href="#about">About Us</a>
            </nav>

            <div className="flex items-center gap-4">

                <label className="relative flex items-center">
                    <CiSearch className="absolute left-2 text-muted-foreground"/>
                    <input className="border border-input shadow-md w-35 bg-white rounded pl-8 placeholder:text-sm" type="search" placeholder="Search Here" aria-label="Search" />
                </label>

                <span className="flex items-center gap-0 bg-black text-white px-2 py-1 rounded">
                    <IoCartOutline size={24} />
                </span>
                <span className="flex items-center gap-0 bg-black text-white px-2 py-1 rounded">
                    <IoMdContact size={24} />contact
                </span>
            </div>
        </header>
    )
}

export default Navbar;
