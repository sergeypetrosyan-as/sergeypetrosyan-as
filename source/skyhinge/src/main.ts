import '@fontsource-variable/bodoni-moda';
import '@fontsource-variable/instrument-sans';
import './styles/main.css';
import { App } from './ui/screens.ts';
import { Sky } from './ui/sky.ts';

const sky = new Sky(document.getElementById('sky') as HTMLCanvasElement);
const app = new App(document.getElementById('app')!, sky);
app.menu();
