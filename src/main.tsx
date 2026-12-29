import {createRoot} from 'react-dom/client';
import App from './App';
import './styles.css';
const element = document.getElementById('root')!;
if (new URLSearchParams(location.search).get('render') === '1') {
  void import('./render-cover').then(({installRenderer}) => installRenderer(element));
} else {
  createRoot(element).render(<App/>);
}
