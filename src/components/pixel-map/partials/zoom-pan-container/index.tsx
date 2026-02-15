import { useEffect, useRef, useState } from "react";
import { calculateZoom } from "./utils";

type Props = {
	children: (props: {
		isPanning: boolean;
		hasPannedRef: React.RefObject<boolean>;
	}) => React.ReactNode;
};

export function ZoomPanContainer({ children }: Props) {
	const [zoom, setZoom] = useState(1);

	const [isPanning, setIsPanning] = useState(false);
	const [panStart, setPanStart] = useState({ x: 0, y: 0 });

	const [isMouseDown, setIsMouseDown] = useState(false);
	const [scrollStart, setScrollStart] = useState({ left: 0, top: 0 });

	const hasPannedRef = useRef(false);
	const containerRef = useRef<HTMLDivElement>(null);

	const onMouseDown = (e: React.MouseEvent) => {
		const container = containerRef.current;
		if (!container) return;

		setIsMouseDown(true);
		hasPannedRef.current = false;
		setPanStart({ x: e.clientX, y: e.clientY });
		setScrollStart({ left: container.scrollLeft, top: container.scrollTop });
	};

	const onMouseMove = (e: React.MouseEvent) => {
		if (!isMouseDown) return;

		const container = containerRef.current;
		if (!container) return;

		const deltaX = e.clientX - panStart.x;
		const deltaY = e.clientY - panStart.y;

		const hasMovedMoreThan5Pixels =
			Math.abs(deltaX) > 5 || Math.abs(deltaY) > 5;

		if (!isPanning && hasMovedMoreThan5Pixels) {
			setIsPanning(true);
			hasPannedRef.current = true;
		}

		if (isPanning) {
			container.scrollLeft = scrollStart.left - deltaX;
			container.scrollTop = scrollStart.top - deltaY;
		}
	};

	const clearPanning = () => {
		setIsPanning(false);
		setIsMouseDown(false);

		// Evitará que o pixel seja pintado imediatamente após o pan
		setTimeout(() => {
			hasPannedRef.current = false;
		}, 10);
	};

	useEffect(() => {
		const container = containerRef.current!;

		const onWheel = (e: WheelEvent) => {
			e.preventDefault();
			setZoom((prev) => calculateZoom(prev, e.deltaY));
		};

		container.addEventListener("wheel", onWheel, { passive: false });

		return () => {
			container.removeEventListener("wheel", onWheel);
		};
	}, []);

	return (
		// biome-ignore lint/a11y/useSemanticElements: div necessária para ref e eventos de mouse
		<div
			ref={containerRef}
			role="region"
			className={`h-100 w-200 overflow-auto ml-4 border select-none ${isPanning ? "cursor-grabbing" : "cursor-grab"}`}
			onMouseDown={onMouseDown}
			onMouseMove={onMouseMove}
			onMouseUp={clearPanning}
			onMouseLeave={clearPanning}
		>
			<div style={{ transform: `scale(${zoom})`, transformOrigin: "0 0" }}>
				{children({
					hasPannedRef,
					isPanning,
				})}
			</div>
		</div>
	);
}
