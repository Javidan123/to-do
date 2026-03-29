import Nav from '../../components/Nav'
import { useForm } from 'react-hook-form'
import { Link, useNavigate } from "react-router-dom"
import '../Login/style.scss'

const Register = () => {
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

    const registerHandler = async(data) => {
        try {
            const res = await fetch('http://localhost:3000/api/register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(data)
            })
            const json = await res.json()

            if (res.status === 201) {
                alert(json.message)
                reset();
                navigate('/login')
            } else {
                alert(json.message)
            }
        } catch (err) {
            console.log(err)
        }
    }

    return (
        <>
            <Nav logoTitle={'RegisterPage'} pathFirst={'/'} titleFirst={'Home'} pathSecond={'/login'} titleSecond={'Login'}/>
            <div className="register">
                <form onClick={handleSubmit(registerHandler)} className="form">
                    <h1>Register</h1>

                    <div className="input-box">
                        <input
                            id="email"
                            {...register('email', {
                                required: true,
                                pattern: /\S+@\S+\.\S+/,
                            })}
                            type="text"
                            placeholder="Email..."
                        />
                        {errors.email && errors.email.type === 'required' && (
                            <span>Enter email!</span>
                        )}
                        {errors.email && errors.email.type === 'pattern' && (
                            <span>Wrong email syntax</span>
                        )}
                    </div>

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

                    <p>Already have an account? <Link to={'/login'}>Sign in!</Link></p>

                    <button type="submit">Register</button>
                </form>
            </div>
        </>
    )
}

export default Register