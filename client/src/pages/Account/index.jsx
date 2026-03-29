import { useNavigate } from 'react-router-dom'
import { useRef, useState, useEffect, useMemo, Fragment } from 'react'
import gallon from '../../../public/gallon.svg'
import pen from '../../../public/pen.svg'
import plus from '../../../public/plus.svg'
import search from '../../../public/search.svg'
import sun from '../../../public/sun.svg'
import trash from '../../../public/trash.svg'
import empty from '../../../public/empty.svg'
import './style.scss'

const Account = () => {
    const navigate = useNavigate()
    const [isOpen, setIsOpen] = useState(false)
    const [header, setHeader] = useState('')
    const [tasks, setTasks] = useState([])
    const [id, setId] = useState('')
    const [isDone, setIsDone] = useState(false)
    const [title, setTitle] = useState('')
    const [find, setFind] = useState('')
    const [select, setSelect] = useState('All')
    const input = useRef()


    const getTasks = async() => {
        try {
            const res = await fetch('http://localhost:3000/api/tasks', {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                    token: localStorage.getItem('token')
                }
            })
            const json = await res.json()

            if (res.status === 200) {
                console.log(json)
                setTasks(json.tasks)
            } else {
                alert(json.message)
            }
        } catch (err) {
            console.log(err)
        }
    }

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        getTasks()
    }, [])

    const exitHandler = () => {
        localStorage.removeItem('token')
        navigate('/login')
    }

    const reset = () => {
        setIsOpen(false)
        setHeader('')
        setId('')
        setIsDone(false)
        setTitle('')
    }

    const createTask = async(title) => {
        const data = { title }

        try {
            const res = await fetch('http://localhost:3000/api/create', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    token: localStorage.getItem('token')
                },
                body: JSON.stringify(data)
            })
            const json = await res.json()

            if (res.status === 201) {
                setTasks(prev => [...prev, json.task])
                reset()
            } else {
                alert(json.message)
            }

        } catch (err) {
            console.log(err)
        }
    }

    const updateTask = async(data) => {
        
        const newData = {
            taskId: data.id,
            title: data.title,
            isDone: data.isDone
        }

        try {
            const res = await fetch('http://localhost:3000/api/update', {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    token: localStorage.getItem('token')
                },
                body: JSON.stringify(newData)
            })
            const json = await res.json()

            if (res.status === 201) {               
                setTasks(prev => 
                    prev.map(item => 
                        item._id === data.id 
                        ? { ...item, title: data.title, isDone: data.isDone } 
                        : item 
                    )
                )
                reset()
            } else {
                alert(json.message)
            }

        } catch (err) {
            console.log(err)
        }
    }

    const deleteTask = async(taskId) => {
        try {
            const res = await fetch(`http://localhost:3000/api/delete`, {
                method: 'DELETE',
                headers: {
                    'Content-Type': 'application/json',
                    token: localStorage.getItem('token')
                },
                body: JSON.stringify({ taskId })
            })
            const json = await res.json()

            if (res.status === 200) {
                await getTasks()
            }else {
                alert(json.message)
            }

        } catch (err) {
            console.log(err)
        }
    }

    const searchTask = useMemo(() => {
        return tasks.filter(item => {
            const match = item.title.toLowerCase().includes(find.toLowerCase())
            if (select === 'All') {
                return match
            } else if (select === 'Complete') {
                return match && item.isDone
            } else if (select === 'Incomplete') {
                return match && !item.isDone
            }
            return true
        })
    }, [tasks, find, select])

    return (
        <div className="account">

            {isOpen && (
                <div className="overlay"/>
            )}

            <div className="hero">
                <h1>TODO LIST</h1>
                <div className="search">
                    <form className="input" onClick={() => input.current.focus()}>
                        <input 
                            ref={ input } 
                            type="text" 
                            placeholder="Search note..." 
                            value={ find }
                            onChange={((e) => setFind(e.target.value))}
                        />
                        <img src={ search } />
                    </form>
                    <select name="select" id="select" onClick={(e) => setSelect(e.target.value)}>
                        <option value="All">All</option>
                        <option value="Complete">Complete</option>
                        <option value="Incomplete">Incomplete</option>
                    </select>
                    <img src={ sun } id='sun'/>
                    <button className='exit' onClick={exitHandler}>EXIT</button>
                </div>
            </div>

            <div className="list">

                {!searchTask.length && (
                    <div className="empty">
                        <img src={ empty } alt="" />
                        <h1>Empty...</h1>
                    </div>
                )}

                <div className="main">
                    {searchTask?.map((item, index) => (
                        <Fragment key={ item._id }>
                            <div className="note">
                                <div className="first">
                                    <button className={`btn ${item.isDone ? 'active' : ''}`} onClick={() => {
                                        updateTask({
                                            id: item._id,
                                            title: item.title,
                                            isDone: !item.isDone
                                        })
                                    }}>
                                        <img src={ gallon } />
                                    </button>
                                    <h1 className={`title ${item.isDone ? 'active' : ''}`}>{ item.title }</h1>
                                </div>
                                <div className="second">
                                    <img src={ pen } alt="" onClick={() => {
                                        setIsOpen(true)
                                        setHeader('UPDATE')
                                        setId(item._id)
                                        setIsDone(item.isDone)
                                    }}/>
                                    <img src={ trash } alt="" onClick={() => deleteTask( item._id )}/>
                                </div>
                            </div>
                            {index !== tasks.length - 1 && <div className="line"></div>}
                        </Fragment>
                    ))}
                </div>
                <button className="add" onClick={() => {
                    setIsOpen(true)
                    setHeader('CREATE')
                }}>
                    <img src={plus} alt="" />
                </button>
            </div>

            {isOpen && (
                <form className="new-task" onSubmit={(e) => {
                    e.preventDefault()
                    const sendData = {
                        id,
                        title,
                        isDone
                    }
                    header === 'CREATE' 
                    ? createTask(title) 
                    : updateTask(sendData)
                }}>
                    <div className="enter">
                        <h1>{header} TASK</h1>
                        <input 
                            type="text" 
                            value={title} 
                            onChange={(e) => setTitle(e.target.value)} 
                            placeholder="Enter your note..." 
                            autoFocus
                        />
                    </div>
                    <div className="btns">
                        <button type='button' onClick={() => reset()} id='cancel'>CANCEL</button>
                        <button type='submit' id='apply'>APPLY</button>
                    </div>
                </form>
            )}



        </div>
    )
}

export default Account
