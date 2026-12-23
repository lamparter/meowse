import './index.css';

const canvas = document.querySelector<HTMLCanvasElement>('#canvas');
const ctx = canvas?.getContext('2d');
if (!ctx) throw new Error('Could not get a 2D canvas context');

ctx.fillStyle = 'hotpink';
ctx.fillRect(32, 32, 64, 64); // x,y,w,h