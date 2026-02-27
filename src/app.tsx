import { useEffect } from "react";
import { PixelMap } from "./components";

export default function App() {
	useEffect(() => {
		const handleWheel = (e: WheelEvent) => {
			if (e.deltaMode === 0 && Math.abs(e.deltaY) < 50) {
				console.log("Provavelmente touchpad");
			} else {
				console.log("Provavelmente mouse");
			}
		};

		window.addEventListener("wheel", handleWheel);

		return () => {
			window.removeEventListener("wheel", handleWheel);
		};
	}, []);

	return (
		<main>
			<h1>testeeee</h1>

			<PixelMap />
		</main>
	);
}
