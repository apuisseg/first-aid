import {defineConfig} from 'vite'
import vue from '@vitejs/plugin-vue'
import {VitePWA} from 'vite-plugin-pwa'

const hosts = ['first-aid-dyx1.onrender.com']

export default defineConfig({
 plugins:[vue(),VitePWA({registerType:'autoUpdate',workbox:{globPatterns:['**/*.{js,css,html,png,woff2}']},
  manifest:{name:'Les gestes qui sauvent',short_name:'Secours',lang:'fr',display:'standalone',theme_color:'#12324a',background_color:'#f5f8f9',
  icons:[192,512].map(s=>({src:`icon-${s}.png`,sizes:`${s}x${s}`,type:'image/png',purpose:'any maskable'}))}})],
    server: { port: 10000, host: true, strictPort: true, allowedHosts: hosts },
  preview: { port: 10000, host: true, strictPort: true, allowedHosts: hosts },

 test:{environment:'jsdom',coverage:{include:['src/**'],exclude:['src/main.js'],thresholds:{lines:50,functions:50,branches:50,statements:50}}}
})
