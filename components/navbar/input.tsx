import Button, { NavBtn } from "@/components/button";

export default function Navbar() {
    return <nav className="flex justify-around m-3 fixed t-0 w-full">
        <div className="flex text-orange-600"><h1 className="font-bold text-3xl ">RCC</h1><span className="text-lg mt-1 ">Advanture</span></div>
        <div>
            <ul className="flex *:p-3 *:m-2 *:hover:text-orange-600">
                <li><a href="#">Home</a></li>
                <li><a href="#">Shop</a></li>
                <li><a href="#">About</a></li>
                <li><a href="#">Contact Us</a></li>
            </ul>
        </div>
        <div className="  ">
            <NavBtn text="Register" />
            <NavBtn text="Login" />
        </div>
    </nav>




}