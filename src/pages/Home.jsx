import React from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { Link } from 'react-router-dom'

const Home = () => {
  return (
    <section id='home'>
        <Header />
        <div className='px-20 bg-white/10 backdrop-blur-lg border border-white/20 mx-20 rounded-3xl pt-10 pb-20 text-white'>
        <h1 className='text-center text-3xl font-bold mb-10'>Idea Vault A website for Manageing Ideas</h1>
            <div className='grid grid-cols-2 gap-30 justify-between items-center'>
                <div id='homeSection1Img'>
                    <img className='rounded-4xl w-180 hover:shadow-[0_0_10px_#22d3ee,0_0_20px_#22d3ee,0_0_40px_#22d3ee]' src="https://static.vecteezy.com/system/resources/previews/008/627/770/non_2x/company-employees-planning-task-and-brainstorming-flat-illustration-cartoon-people-sharing-ideas-and-meeting-flat-design-modern-illustration-vector.jpg" alt="image" />
                </div>
                <div className='h-100 grid justify-center items-center'>
                    <p className='text-justify bg-cyan-950 p-6 rounded-3xl text-white hover:drop-shadow-[0_0_8px_#22d3ee]'>Welcome to Idea Vault, a visually striking workspace designed to capture and organize your creative sparks. Built with a modern, glassmorphic aesthetic, this platform allows you to effortlessly log concepts, categorize them, and measure their potential impact in a distraction-free environment. Crafted by front-end developer AKASH V S, this application moves beyond standard management tools to deliver a fluid, intuitive experience that turns raw inspiration into beautifully structured, actionable cards.</p>
                    <Link to={'/vault'} className='bg-black rounded-3xl p-3 animate-pulse text-3xl text-cyan-300 pl-4 font-bold
                            drop-shadow-[0_0_8px_#22d3ee] text-center hover:shadow-[0_0_10px_#22d3ee,0_0_20px_#22d3ee,0_0_40px_#22d3ee]'>Go to DashBoard</Link>
                </div>
            </div>
        </div>
        <Footer />
    </section>
  )
}

export default Home