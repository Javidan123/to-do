import { Link } from 'react-router-dom'
import './style.scss'

const Nav = ({ logoTitle, pathFirst, titleFirst, pathSecond, titleSecond}) => {
    return (
        <div className="nav">
            <h1>Todo Task | {logoTitle}</h1>
            <div className="links">
                <Link to={pathFirst}>
                    <button>{titleFirst}</button>
                </Link>
                <Link to={pathSecond}>
                    <button>{titleSecond}</button>
                </Link>
            </div>
        </div>
    )
}

export default Nav
