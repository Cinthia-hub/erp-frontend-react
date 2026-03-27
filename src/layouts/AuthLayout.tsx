//Outlet es el que hace que se renderice el componente hijo dentro del componente padre, 
// en este caso el componente hijo es el LoginPage y el componente padre es el AuthLayout
import {Outlet} from 'react-router'

export function AuthLayout(){
    return(
        <div className="flex min-h-screen items-center justify-center bg-slate-950 p-6 text-white">
            <div className='w-full max-w-md'>
                <Outlet />
            </div>
        </div>
    )
}

//Ese <Outlet /> es lo mismo que el slot en Vue, es decir, 
// es un espacio reservado para que se renderice el componente hijo, 
// en este caso el LoginPage, dentro del AuthLayout.