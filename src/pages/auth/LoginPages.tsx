import {useState} from 'react';
import { useNavigate } from 'react-router';
import { login } from '@/services/auth.service';
import { useAuthStore } from '@/store/auth.store';

export function LoginPage(){
    const navigate = useNavigate();
    const setSession = useAuthStore((state) => state.setSession);
    //geters y setters de los inputs son usados para manejar el estado de los inputs del formulario, 
    // es decir, para guardar lo que el usuario escribe en el email y password
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
   

    async function handleSubmit(e: React.FormEvent){
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const response = await login({email, password});
            setSession(response.accessToken, response.refreshToken);
            navigate('/users', {replace: true});
        }catch (error) {
            setError('No se pudo iniciar sesión');
        } finally {
            setLoading(false);
        }
    }

    return(
        <div className='rounded-2xl bg-white p-8 text-slate-900 shadow-lg'>
            <h1 className='mt-2 text-sm text.slate-500'>
                Iniciar sesión 😊
            </h1>
            <p className='mt-2 text-sm text-slate-500'>
                Accede al ERP con React y Backend en Node (ﾉ◕ヮ◕)ﾉ*:･ﾟ✧     
            </p>
            <form onSubmit={handleSubmit} className='mt-6 space-y-4'>
                <input type="email" placeholder='Correo' value={email} 
                onChange={(e) => setEmail(e.target.value)} className='w-full rounded-xl border px-4 py-3' />
                <input type="password" placeholder='Contraseña' value={password} 
                onChange={(e) => setPassword(e.target.value)} className='w-full rounded-xl border px-4 py-3' />
                { error ? (
                    <div className='rounded-xl bg-red-100 px-4 py-3 text-sm text-red-700'>
                        {error}
                    </div>
                ) : null }
                <button type='submit' disabled={loading} className='w-full bg-slate-900 px-4 py-3 text-white'>
                    {loading ? 'Ingresando... (～￣▽￣)～.｡.☆' : 'Entrar ✧(*￣▽￣*)ブ✧'}
                </button>
            </form>
        </div>
    )
}