import React from 'react'
import { SiVaultwarden } from 'react-icons/si'
import { Link } from 'react-router-dom'

const Header = () => {
  return (
    <header className='py-10 text-white'>
        <div className='grid grid-cols-3 items-center p-5 rounded-3xl mx-20 bg-white/10 backdrop-blur-sm border border-white/20
        hover:shadow-[0_0_10px_#22d3ee,0_0_20px_#22d3ee,0_0_40px_#22d3ee]
        ' >
            <div className='flex items-center'>
                <h1 className='text-3xl text-cyan-400'>< SiVaultwarden /></h1>
                <Link to={'/vault'} className='animate-pulse text-3xl text-cyan-300 pl-4 font-bold
                        drop-shadow-[0_0_8px_#22d3ee]'>Idea Vault</Link>
            </div>
            <div className='flex justify-center items-center gap-5'>
                <div className='bg-white/10 backdrop-blur-3xl border border-white/20 rounded-4xl px-2'>
                    <Link to={'/'} className='p-2 text-2xl text-cyan-400 hover:text-cyan-200'>Home</Link>
                </div>
                <div className='bg-white/10 backdrop-blur-3xl border border-white/20 rounded-4xl px-2'>
                    <Link to={'/vault'} className='p-2 text-2xl text-cyan-400 hover:text-cyan-200'>Dash Board</Link>
                </div>
                
            </div>
            <div className='flex justify-center'>
                <input className='bg-white/10 backdrop-blur-3xl border border-white/20 p-2 rounded-2xl text-center placeholder-white' type="text" placeholder='Search' />
            </div>
        </div>
    </header>
  )
}

export default Header