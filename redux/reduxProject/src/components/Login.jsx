import { useDispatch } from "react-redux"
import {login,logout} from "../features/user"

export default function Login(){
    const dispatch=useDispatch()
    return(
        <div>
            <button onClick={()=>{
                dispatch(login({name:'kevin',age:20,email:'kevin@gmail.com '}));
                }
                } >Login
             </button>
             <button  onClick={()=>{
                dispatch(logout())
             }}>
                logout
             </button>
        </div>
    )
}