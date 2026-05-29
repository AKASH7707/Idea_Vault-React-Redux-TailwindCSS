import React from 'react'
import { FaFacebookF, FaInstagram, FaWhatsapp } from 'react-icons/fa'
import { FaArrowRightLong, FaTruckFast, FaXTwitter } from 'react-icons/fa6'
import { IoCall } from 'react-icons/io5'
import { SiVaultwarden } from 'react-icons/si'
import { TbMail } from 'react-icons/tb'

const Footer = () => {
  return (
    <footer className='py-10'>
        <div className='mx-20 px-20 grid p-15 rounded-3xl bg-white/10 backdrop-blur-sm border border-white/20 grid-cols-4 text-white hover:shadow-[0_0_10px_#22d3ee,0_0_20px_#22d3ee,0_0_40px_#22d3ee]'>
            <div className=' grid grid-cols-1 gap-3'>
                <div className='flex gap-2 items-center'>
                    <h1 className='text-3xl text-cyan-400'>< SiVaultwarden /></h1>
                    <h3 className='animate-pulse text-3xl text-cyan-300 pl-4 font-bold
                                            drop-shadow-[0_0_8px_#22d3ee]'>Idea Vault</h3>
                </div>
                <p>Designed and built by Akash V S.</p>
                <p>Current version v.1.0</p>
            </div>
            <div className='ml-15'>
                <h4 className='text-3xl font-semibold'>Links</h4>
                <ul>
                    <li>Home</li>
                    <li>Idea Vault</li>
                </ul>
            </div>
            <div className='ml-5'>
                <h4 className='text-3xl font-semibold'>Guides</h4>
                <ul>
                    <li>React</li>
                    <li>Redux</li>
                    <li>React Router</li>
                </ul>
            </div>
            <div >
                <h4 className='text-3xl font-semibold'>Contact US</h4>
                <ul className='mt-3'>
                    <li className='flex gap-5'>
                        <input className='p-2 bg-white text-black' type="text" placeholder='Email Here!!' />
                        <span className='mt-3'><FaArrowRightLong/></span>
                    </li>
                    <li >
                        <ul className='flex justify-between mt-5'>
                            <li className='animate-bounce'><FaFacebookF /></li>
                            <li className='animate-bounce'><FaXTwitter /></li>
                            <li className='animate-bounce'><FaWhatsapp /></li>
                            <li className='animate-bounce'><FaInstagram /></li>
                            <li className='animate-bounce'><TbMail /></li>
                            <li className='animate-bounce'><IoCall /></li>
                        </ul>
                    </li>
                    
                </ul>
            </div>
        
        </div>
    </footer>
  )
}

export default Footer