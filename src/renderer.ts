import './index.css';

const canvas = document.querySelector<HTMLCanvasElement>('#canvas');
const ctx = canvas?.getContext('2d');
if (!ctx) throw new Error('Could not get a 2D canvas context');

ctx.fillStyle = 'hotpink';
ctx.beginPath();
ctx.arc(64, 64, 64, 0, Math.PI * 2);
ctx.fill();