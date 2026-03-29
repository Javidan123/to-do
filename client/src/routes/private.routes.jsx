import { Navigate } from "react-router-dom"
import { useState, useEffect } from "react"

const PrivateRouter = ({ children }) => {
    const [isAuthenticated, setIsAuthenticated] = useState(null)

    useEffect(() => {
        const checkToken = async() => {
            try {
                const res = await fetch('http://localhost:3000/api/verify', {
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        token: localStorage.getItem('token')
                    }
                })
                
                if (res.status === 200) {
                    setIsAuthenticated(true)
                } else {
                    setIsAuthenticated(false)
                }
            } catch (err) {
                console.log(err)
            }
        }
        
        checkToken()
    }, [])

    return (
        <>
            {isAuthenticated === null && <div>Loading...</div>}
            {isAuthenticated === false && <Navigate to="/login" replace/>}
            {isAuthenticated === true && children}
        </>
    )
}

export default PrivateRouter