import "./css/main.css";
import header from "./html/header.html?raw";
import mobileMenu from "./html/mobile-menu.html?raw";
import hero from "./html/hero.html?raw";
import fleet from "./html/fleet.html?raw";
import yachts from "./html/yachts.html?raw";
import activities from "./html/activities.html?raw";
import rent from "./html/rent.html?raw";
import team from "./html/team.html?raw";
import footer from "./html/footer.html?raw";

document.querySelector("#app").innerHTML = `
	${header}
	${mobileMenu}
	<main>
		${hero}
		${fleet}
		${yachts}
		${activities}
		${rent}
		${team}
	</main>
	${footer}
`;

import("./js/menu.js");
