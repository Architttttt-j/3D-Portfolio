import { NavLink } from "react-router-dom"

const Navbar = () => {
  return (
    <header className="header">
        <NavLink to = "/" className="w-15 h-15 rounded-1g items-center justify-center flex font-bold">
            <p>Home</p>
        </NavLink>
        <nav className = "flex text-1g gap-7 font-medium">
            <NavLink to = "/about" className = {({isActive}) => isActive ?
            'text-blue-500' : 'text-black'}>
                About
            </NavLink>
        </nav>

        <nav className = "flex text-1g gap-7 font-medium">
            <NavLink to = "/projects" className = {({isActive}) => isActive ?
            'text-blue-500' : 'text-black'}>
                Projects
            </NavLink>
        </nav>
    </header>
  )
}

export default Navbar
