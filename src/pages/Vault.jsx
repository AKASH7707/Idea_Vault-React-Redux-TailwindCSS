import React, { useState } from 'react'
import Header from '../components/Header'
import { MdDeleteOutline } from 'react-icons/md'
import { useDispatch, useSelector } from 'react-redux'
import { addVaultItems, removeFromVault } from '../slices/VaultSlice'
import Footer from '../components/Footer'


const Vault = () => {
    const [item, setItem] = useState({
        title:'',
        category: '',
        impact:''
    })

    const [colorChanger, setColorChanger] = useState('yellow')
    const chageImpactColor = (value) => {
        if(value == 'high'){
            setColorChanger('red');
        }else if(value == 'medium'){
            setColorChanger('green')
        }
    }
    console.log(item)
    const dispatch = useDispatch();

    const {vault} = useSelector((state) => state.vaultReducer);
    console.log(vault)
  return (
    <section id='vault'>
        <Header />
        <div className='grid grid-cols-4 text-white px-20 gap-10 pb-20'>
            <div>
                <div className='flex flex-col gap-9 col-span-1 bg-white/10 backdrop-blur-4xl border border-white/20 rounded-3xl p-7 hover:shadow-[0_0_10px_#22d3ee,0_0_20px_#22d3ee,0_0_40px_#22d3ee] pb-10 mt-20'>
                    <h2 className='text-3xl font-bold'>ADD NEW IDEA</h2>
                    <div>
                        <input onChange={(e) => {
                            setItem({...item, title:e.target.value})
                        }} className='p-2 bg-white/10 backdrop-blur-3xl border border-white/20 rounded-2xl focus:shadow-[0_0_10px_#22d3ee,0_0_20px_#22d3ee] placeholder-white' type="text" placeholder='Idea Title'/>
                    </div>
                    <div>
                        <input  onChange={(e) => {
                            setItem({...item, category:e.target.value})
                        }} className='p-2 bg-white/10 backdrop-blur-3xl border border-white/20 rounded-2xl focus:shadow-[0_0_10px_#22d3ee,0_0_20px_#22d3ee] placeholder-white' type="text" placeholder='Category'/>
                    </div>
                    <div>
                        <h3 className='pl-2 mb-2 font-semibold'>Impact Level</h3>
                        <div className='flex gap-3'>
                            <button onClick={()=>
                                setItem({...item, impact:'high'})
                            } className='hover:bg-red-500 py-1 px-4 rounded-4xl hover:cursor-pointer'>High</button>
                            <button button onClick={()=>
                                setItem({...item, impact:'medium'})
                            } className='hover:bg-red-500 py-1 px-4 rounded-4xl hover:cursor-pointer'>Medium</button>
                            <button button onClick={()=>
                                setItem({...item, impact:'low'})
                            } className='hover:bg-red-500 py-1 px-4 rounded-4xl hover:cursor-pointer'>Low</button>
                        </div>
                    </div>
                    <button onClick={() => dispatch(addVaultItems(item))} className='w-full border border-white font-bold drop-shadow-[0_0_8px_#22d3ee] p-3 shadow-white
                    hover:bg-cyan-200 active:bg-cyan-400 hover:text-black rounded-3xl hover:cursor-pointer'>Add Idea</button>

                </div>
            </div>
            <div className='col-span-3 bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl  mt-10'>
                <div className='p-5'>
                    <h1 className='text-3xl font-bold'>IDEA VAULT <span className='text-2xl font-light'>({vault.length} Active Ideas)</span></h1>
                    {
                        vault?.length>0 ? <div className='mt-5 grid grid-cols-3 gap-9'>
                        {
                            vault.map((eachItem, index) => (
                                <div key={index} className='bg-white/10 backdrop-blur-3xl border border-white/20 rounded-2xl p-5 flex flex-col gap-5 hover:shadow-[0_0_10px_#22d3ee,0_0_20px_#22d3ee,0_0_40px_#22d3ee]'>
                                    <h3 className='text-2xl font-semibold'>Title : {eachItem?.title}</h3>
                                    <h2>Category : <span className='p-2 bg-blue-500 rounded-2xl'>{eachItem?.category}</span></h2>
                                    <h2> Impact : <span className={`p-2 rounded-2xl ml-2 
                                    ${
                                        eachItem?.impact === 'high'
                                            ? 'bg-orange-500'
                                            : eachItem?.impact === 'medium'
                                            ? 'bg-green-500'
                                            : 'bg-yellow-500 text-black'
                                    }`} >
                                        {eachItem?.impact} </span> </h2>
                                    <hr />
                                    <div onClick={() => dispatch(removeFromVault(index))} className='flex justify-end text-red-600 text-3xl hover:cursor-pointer'>
                                        <MdDeleteOutline />
                                    </div>
                                </div>
                            ))
                        }
                        </div> : <h1 className='h-70 flex justify-center items-center text-3xl'>Add Some Ideas</h1>
                    }
                </div>
            </div>
        </div>
        <Footer/>
    </section>
  )
}

export default Vault