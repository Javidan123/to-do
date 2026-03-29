import Nav from "../../components/Nav"
import { useForm } from 'react-hook-form'
import { Link, useNavigate } from "react-router-dom"
import './style.scss'

const Login = () => {
    const navigate = useNavigate()

    const {
        handleSubmit,
        reset,
        register,
        formState: { errors }
    } = useForm({
        mode: "onSubmit",
        shouldFocusError: false
    })


    const loginHandler = async(data) => {
        try {
            const res = await fetch('http://localhost:3000/api/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(data)
            })
            const json = await res.json()

            if (res.status === 200) {
                const token = res.headers.get('Authorization')

                localStorage.setItem('token', token)

                reset()
                navigate('/account')
            } else {
                alert(json.message)
                reset()
            }
        } catch (err) {
            console.log(err)
        }
    }

    return (
        <>
            <Nav logoTitle={'LoginPage'} pathFirst={'/'} titleFirst={'Home'} pathSecond={'/register'} titleSecond={'Register'}/>
            <div className="login">
                <form onClick={handleSubmit(loginHandler)} className="form" >
                    <h1>Login</h1>

                    <div className="input-box">
                        <input 
                        id='username'
                        {...register('username', { 
                            required: true,
                            minLength: 3,
                            maxLength: 10
                        })}
                        type="text"
                        placeholder="Username..."
                        />
                        {errors.username && errors.username.type === 'required' && (
                            <span>Enter username</span>
                        )}
                        {errors.username && errors.username.type === 'minLength' && (
                            <span>Enter min 5 characters</span>
                        )}
                        {errors.username && errors.username.type === 'maxLength' && (
                            <span>Enter max 10 characters</span>
                        )}
                    </div>


                    <div className="input-box">
                        <input 
                        id='password'
                        {...register('password', { 
                            required: true,
                            minLength: 6,
                            maxLength: 20
                        })}
                        type="password"
                        placeholder="Password..."
                        />
                        {errors.password && errors.password.type === 'required' && (
                            <span>Enter password</span>
                        )}
                        {errors.password && errors.password.type === 'minLength' && (
                            <span>Enter min 6 characters</span>
                        )}
                        {errors.password && errors.password.type === 'maxLength' && (
                            <span>Enter max 20 characters</span>
                        )}
                    </div>

                    <p>Don't have an account? <Link to={'/register'}>Sign up!</Link></p>

                    <button type="submit">Login</button>
                </form>
            </div>
        </>
    )
}

export default Login