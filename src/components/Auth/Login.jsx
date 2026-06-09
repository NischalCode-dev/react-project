import React from 'react'
import { useState } from 'react'
const Login = ({handleLogin}) => {

const [email, setEmail] = useState('')

const [password, setPassword] = useState('')

    const submitHandler = (e) => {
        
        e.preventDefault()
        handleLogin(email, password)
        setEmail("")
        setPassword("")
    }

    return (
      
        <>
            <div className='w-full h-screen flex flex-col items-center justify-center bg-[#000000]'>
                <h3 className='text-white text-xl font-bold mb-4'>Welcome to the Login Page</h3>

                <div className='border-2 border-green-600 p-8 rounded-xl bg-[#000000] h-100 w-96'>
                    <form 
                    onSubmit={(e) => submitHandler(e)}
                    className='flex flex-col items-center justify-center mt-16 gap-4'>
                        <input 
                        value={email}
                            onChange={(e) => setEmail(e.target.value)} 
                            required 
                            type="email" 
                            placeholder="Enter Email" 
                            className=' text-white border-2 outline-none  border-green-400 p-2 rounded-full mb-4 w-full' 
                        />
                        <input 
                            value={password}
                            onChange={(e) => setPassword(e.target.value)} 
                            required 
                            type="password" 
                            placeholder="Enter Password" 
                            className='text-white border-2 outline-none transparent  border-green-400 p-2 rounded-full mb-4 w-full' 
                        />
                        <button type='submit' className='bg-green-700 text-white p-2 rounded-xl  cursor-pointer w-full'>Login</button>
                    </form>
                </div>

            </div>
        </>
    )
}

export default Login
