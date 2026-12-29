import {createRoot} from 'react-dom/client';
import {flushSync} from 'react-dom';
import type Konva from 'konva';
import DesignCanvas from './components/DesignCanvas';
import {WIDTH, type Project} from './lib/model';
import '@fontsource/noto-sans/400.css';
import '@fontsource/noto-sans/700.css';

type Request = {project: Project; categoryId: string; title: string; image: string};
export function installRenderer(element: HTMLElement) {
  const root = createRoot(element);
  let busy = false;
  Object.assign(window, {renderCover: async (request: Request): Promise<string> => {
    if (busy) throw Error('Renderer busy');
    busy = true;
    try {
      const {categoryId, title, image} = request;
      const project = {...request.project, fontFamily: 'Noto Sans'};
      const category = project.categories.find(c => c.id === categoryId);
      if (!category || !title.trim() || !image.startsWith('data:image/jpeg;base64,')) throw Error('Invalid cover request');
      await Promise.all([document.fonts.load('400 40px "Noto Sans"', category.name), document.fonts.load('700 114px "Noto Sans"', project.name + title)]);
      await document.fonts.ready;
      const decoded = new Image();
      decoded.src = image;
      await decoded.decode();
      const stage: {current: Konva.Stage | null} = {current: null};
      flushSync(() => root.render(<DesignCanvas project={project} category={category} layout="cover" extra="overlay" title={title} loadedImage={decoded} fit="cover" position={{x:0,y:0,scale:1}} onPosition={()=>{}} stage={stage} width={WIDTH}/>));
      if (!stage.current) throw Error('Canvas not mounted');
      stage.current.draw();
      return stage.current.toDataURL({pixelRatio:1,mimeType:'image/jpeg',quality:.95});
    } finally {
      flushSync(() => root.render(null));
      busy = false;
    }
  }});
}
