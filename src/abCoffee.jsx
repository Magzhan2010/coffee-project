import React from 'react'

export default function AbCoffee( { more,setMore }) {
	return (
		<div className='py-28 max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center px-4 relative'>
			<div className='md:w-1/2 mb-8 md:mb-0'>
				<h1 className='text-[#603809] text-6xl font-extrabold font-player'>
					Discover the best coffee
				</h1>
				<p className='mb-8 text-xl text-[#707070]'>Bean Scene is a coffee shop that provides you with quality coffee that helps boost your productivity and helps build your mood. Having a cup of coffee is good, but having a cup of real coffee is greater. There is no doubt that you will enjoy this coffee more than others you have ever tasted.
				</p>
				<p className='pt-1	 pb-2 text-[#606060] text-xl'>
					{more ? " Our beans are hand-selected and roasted to perfection, ensuring that every sip fuels your ambition and sparks joy. At Bean Scene, we don't just make your coffee—we make your day." : true}
				</p>
				<button className='px-5 py-3 bg-[#F9C06A] text-[#1e1e1e] rounded-2xl font-player font-semibold text-xl hover:scale-105 transition-transform
				' onClick={() => setMore(prev => !prev)}>Learn More</button>
			</div>
			<div className='md:w-1/2 flex justify-center'>
				<img src="/cupOfCoffee.png" alt="" className='max-w-xs md:max-w-sm'/>
			</div>
		</div>
	)
}
