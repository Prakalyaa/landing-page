import Logo from "../commons/Logo";
import Nav from "../commons/Nav";
 function Header(){
    return(
        <header className="fixed w-full sticky-top z-100 flex justify-between items-center bg-white text-black h-13 shadow-lg px-6 ">
            <Logo />
            <Nav />
        </header>
    )
 }

 export default Header