import Nav from '../../components/Nav'
import './style.scss'

const Home = () => {
    return (
        <>
            <Nav logoTitle="Home" pathFirst="/login" titleFirst="Login" pathSecond="/register" titleSecond="Register"/>
            <div className="home">
                <h1>Hi ! You visit Home Page</h1>
            </div>
        </>
    )
}

export default Home