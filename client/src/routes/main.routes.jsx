import { createBrowserRouter } from 'react-router-dom'
import Home from '../pages/Home'
import Login from '../pages/Login'
import Register from '../pages/Register'
import Account from '../pages/Account'

import PrivateRoute from './private.routes'

export const routes = createBrowserRouter([
    {
        path: '/',
        element: <Home/>
    },
    {
        path: '/login',
        element: <Login/>
    },
    {
        path: '/register',
        element: <Register/>
    },
    {
        path: '/account',
        element: (
            <PrivateRoute>
                <Account/>
            </PrivateRoute>    
        )
    }
])