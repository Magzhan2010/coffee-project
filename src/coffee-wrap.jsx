const SectionCard = ({ img,title,description }) => {
	return (
		<>
			<div className="w-[280px] overflow-hidden bg-[#fbe6c6] transition-transform hover:bg-[#fbddb1] hover:scale-105 p-10 rounded-2xl shadow-md mt-10 mb-8 text-center">
				<img src={img} alt={title} className="max-w-[88px] mx-auto block"/>
				<div className="pt-2">
					<h2 className="text-lg lg:text-2xl font-player font-bold ">{title}</h2>
					<p className="text-[#707070]">
						{description}
					</p>
				</div>
			</div>
		</>
		
	)
}
export default SectionCard;