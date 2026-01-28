import React from 'react'

export default function CoffeeCard({ name,image,price,description }) {
	return (
		<div className='bg-[#FFF9F1] w-[280px] hover:bg-[#fff1df] hover:scale-105 transition-transform overflow-hidden shadow-md m-4 rounded-xl mb-22'>
				<img src={image} alt={name} className='w-full'/>
				<div className='p-4'>
					<h2 className='text-xl text-[rgb(96,56,9)] font-player font-bold '>{name}</h2>
					<p className='text-[#1E1E1E]'>{description}</p>
					<p className='text-[#1E1E1E]'>{price}</p>
					<button className='rounded-3xl bg-[#F9C06A] text-[#1E1E1E] px-5 py-3 mt-2 hover:scale-105 transition-transform'>
						Order now
					</button>

				</div>
		</div>
	)
}
