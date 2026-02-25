import { NavLink, useLocation } from "react-router-dom";

export interface IMenu {
    routeSelected: string
}
export function Menu() {
    const { pathname } = useLocation()
    const routeSelected = pathname
    console.log('location', location)

    const selectedCss = 'py-2 px-4 rounded-xl bg-green-500 text-black-50'
    return (
        <nav className="bg-white-900 h-16 flex items-center justify-between px-8 text-zinc-00">
            <h1 className="g-4 font-serif tracking-tight text-xl">PetHealth <span className="text-green-500">Lite</span></h1>
            <ul className="flex gap-6 font-sans">
                <li className=" hover:text-zinc-300 text-zinc-900 rounded-xl "><NavLink to="/" className={`${routeSelected === '/' ? selectedCss : ''}`}>Home</NavLink></li>
                <li className=" hover:text-zinc-300 text-zinc-900 rounded-xl"><NavLink to="/Pacientes" className={`${routeSelected === '/Pacientes' ? selectedCss : ''}`}>Pacientes</NavLink></li>
                <li className=" hover:text-zinc-300 text-zinc-900 rounded-xl"><NavLink to="/Consultas" className={`${routeSelected === '/Consultas' ? selectedCss : ''}`}>Consultas</NavLink></li>
                <li className=" hover:text-zinc-300 text-zinc-900 rounded-xl"><NavLink to="/Listagem" className={`${routeSelected === '/Listagem' ? selectedCss : ''}`}>Listagem</NavLink></li>
            </ul>
        </nav>
    )
}