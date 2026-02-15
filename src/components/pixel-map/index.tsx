import { useCallback, useEffect, useRef, useState } from "react";
import type { HoveredPixel } from "./types";
import { ZoomPanContainer } from "./partials";

const PIXEL_SIZE = 10;
const IMAGE_SIZE = 10_000;

type Props = {
	isPanning: boolean;
	hasPannedRef: React.RefObject<boolean>;
};

function PixelMapElement({ isPanning, hasPannedRef }: Props) {
	const [hoveredPixel, setHoveredPixel] = useState<HoveredPixel | null>(null);

	const canvasRef = useRef<HTMLCanvasElement>(null);
	const pixelsRef = useRef<Map<string, string>>(new Map());

	const redrawCanvas = useCallback(() => {
		const canvas = canvasRef.current;
		if (!canvas) return;

		const ctx = canvas.getContext("2d")!;

		// Limpa e desenha fundo
		ctx.fillStyle = "#fff";
		ctx.fillRect(0, 0, canvas.width, canvas.height);

		// Desenha pixels pintados
		for (const [key, color] of pixelsRef.current.entries()) {
			const [x, y] = key.split(",").map(Number);
			ctx.fillStyle = color;
			ctx.fillRect(x * PIXEL_SIZE, y * PIXEL_SIZE, PIXEL_SIZE, PIXEL_SIZE);
		}

		// Desenha borda no pixel hover
		if (hoveredPixel) {
			ctx.strokeStyle = "#666";
			ctx.lineWidth = 1;
			ctx.strokeRect(
				hoveredPixel.x * PIXEL_SIZE + 0.5,
				hoveredPixel.y * PIXEL_SIZE + 0.5,
				PIXEL_SIZE - 1,
				PIXEL_SIZE - 1,
			);
		}
	}, [hoveredPixel]);

	useEffect(() => {
		redrawCanvas();
	}, [redrawCanvas]);

	function handleClick(e: React.MouseEvent<HTMLCanvasElement>) {
		if (isPanning || hasPannedRef?.current) return;

		const canvas = canvasRef.current!;
		const rect = canvas.getBoundingClientRect();

		const scaleX = canvas.width / rect.width;
		const scaleY = canvas.height / rect.height;

		const x = Math.floor(((e.clientX - rect.left) * scaleX) / PIXEL_SIZE);
		const y = Math.floor(((e.clientY - rect.top) * scaleY) / PIXEL_SIZE);

		pixelsRef.current.set(`${x},${y}`, "#000");
		redrawCanvas();
	}

	function handleMouseMove(e: React.MouseEvent<HTMLCanvasElement>) {
		const canvas = canvasRef.current!;
		const rect = canvas.getBoundingClientRect();

		const scaleX = canvas.width / rect.width;
		const scaleY = canvas.height / rect.height;

		const x = Math.floor(((e.clientX - rect.left) * scaleX) / PIXEL_SIZE);
		const y = Math.floor(((e.clientY - rect.top) * scaleY) / PIXEL_SIZE);

		setHoveredPixel({ x, y });
	}

	function handleMouseLeave() {
		setHoveredPixel(null);
	}

	return (
		<canvas
			ref={canvasRef}
			width={IMAGE_SIZE}
			height={IMAGE_SIZE}
			onClick={handleClick}
			onMouseMove={handleMouseMove}
			onMouseLeave={handleMouseLeave}
		/>
	);
}

export function PixelMap() {
	return (
		<ZoomPanContainer>
			{(props) => <PixelMapElement {...props} />}
		</ZoomPanContainer>
	);
}
