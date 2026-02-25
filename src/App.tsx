import { BrowserRouter, Routes, Route} from 'react-router-dom'
import { Home } from './pages/home/Home'
import { Paciente } from './pages/Pacientes/Pacientes'
/* import { Consulta } from './pages/Consultas/index'
 */import { Listagem } from './pages/Listagem/Listagem'
import { Menu } from './components/menu'


export function App() {
    return (
        <BrowserRouter>
            <Menu />
            <Routes>
                <Route path='/' element={<Home />} />
                {/* <Route path='/Consultas' element={< Consultas />} /> */}
                <Route path='/Pacientes' element={<Paciente />} />
                <Route path='/Listagem' element={<Listagem />} />
            </Routes>
        </BrowserRouter>
    )
}