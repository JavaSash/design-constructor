import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';
import {VitePWA} from 'vite-plugin-pwa';
export default defineConfig({base:'/design-constructor/',plugins:[react(),VitePWA({registerType:'autoUpdate',manifest:{name:'Design Constructor',short_name:'Design Constructor',display:'standalone',theme_color:'#172331',background_color:'#f5f6f7',start_url:'/design-constructor/',scope:'/design-constructor/',icons:[{src:'icon.svg',sizes:'any',type:'image/svg+xml'}]}})]});