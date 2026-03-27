//axios sirve para hacer las peticiones http a la api
//aqui se configura la instancia de axios para que tenga la url base de la api y el header con el token de autenticacion
import axios from 'axios';

export const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
    timeout: 15000,
    headers: {
        'Content-Type': 'application/json',
    },
});