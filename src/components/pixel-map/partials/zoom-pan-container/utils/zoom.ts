export const calculateZoom = (previousZoom: number, deltaY: number) => {
	const delta = deltaY > 0 ? -0.1 : 0.1;

	return Math.max(0.25, Math.min(5, previousZoom + delta));
};
