const NavFooter = ({ title, items }) => {
	return (
		<div className="min-w-[140px]">
			<h3 className="text-lg font-semibold mb-3">{title}</h3>
			<ul className="space-y-1 text-sm opacity-90">
				{items?.map((item, index) => (
					<a href="https://github.com/Magzhan2010"><li key={index}>{item}</li></a>
				))}
			</ul>
		</div>
	)
}

export default NavFooter;