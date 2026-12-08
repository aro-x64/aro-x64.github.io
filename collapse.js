const MAX_ITEMS		= 7;
const abilities		= document.getElementById("abilities");
const lists			= abilities.querySelectorAll("ul");

lists.forEach((list) => {
	const items = list.querySelectorAll("li");
	if(items.length > MAX_ITEMS) {
		items.forEach((item, index) => {
			if(index >= MAX_ITEMS) item.classList.add("is-folded");
		});
		const toggleListBtn			= document.createElement("button");
		const overflowCount			= items.length - MAX_ITEMS;

		toggleListBtn.textContent	= `+ Afficher ${overflowCount}`;
		toggleListBtn.setAttribute("aria-expanded", String(false));
		toggleListBtn.classList.add("list-toggle");
		
		list.insertAdjacentElement("afterend", toggleListBtn);

		toggleListBtn.addEventListener("click", () => {
			const current		= toggleListBtn.getAttribute("aria-expanded");
			const next			= (current === "false") ? "true" : "false";
			toggleListBtn.setAttribute("aria-expanded", next);

			toggleListBtn.textContent = (next === "false") ? `+ Afficher ${overflowCount}` : "- Réduire";
			items.forEach((item, index) => {
				if(index >= MAX_ITEMS) item.classList.toggle("is-folded");
			});
		});
	}
});