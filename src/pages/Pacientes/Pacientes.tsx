import { useState } from "react"


export function Paciente(){
const [pet, setPet] = useState("") 
const [raca, setRaca] = useState("")
const [tutor, setTutor] = useState("")

  return(
    <div className=" m-7 shadow-2xs"><h1 className="text-3xl flex justify-center">Cadastrar Pet</h1>
    <p className="flex justify-center">Preencha os dados do pet e do seu tutor.</p>
    <div>
    <h1 className="p-1">Nome do Pet</h1>
    <input className="gap-2 border rounded p-1 w-full" type="text" placeholder="Ex.:Rex"value={pet} onChange={(e) => setPet(e.target.value)}/>
    <h1 className="p-1" >Raça</h1>
    <input className="gap-2 border rounded p-1 w-full" value={raca} onChange={(e) => setRaca(e.target.value)} type="text" placeholder="Ex.:Labrador" />
    <h1 className="p-1" >Nome do Tutor</h1>
    <input className= "gap-2 border rounded p-1 w-full" type="text" placeholder="Ex.:Joao Silva" value={tutor} onChange={(e) => setTutor(e.target.value)}/><br/>
  
  <p className="m-6 text-3xl">Pet Cadastrado: {pet}</p>
  <p className="m-6 text-3xl">Raça: {pet}</p>
  <p className="m-6 text-3xl">Nome do Tutor: {pet}</p>
  
    </div></div>
  )
}
