const root			= document.documentElement;
const toggleBtn		= document.getElementById("theme-toggle");
const icon			= toggleBtn.querySelector("i");

function applyTheme(theme) {
	root.setAttribute("data-theme", theme);
	localStorage.setItem("theme", theme);

	if(theme === "light") {
		icon.classList.remove("nf-fa-sun");
		icon.classList.add("nf-oct-moon");
	} else {
		icon.classList.remove("nf-oct-moon");
		icon.classList.add("nf-fa-sun");
	}
}

toggleBtn.addEventListener("click", () => {
	const currentTheme	= root.getAttribute("data-theme");
	const nextTheme		= currentTheme === "light" ? "dark" : "light";
	applyTheme(nextTheme);
});
