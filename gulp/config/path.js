// так как используем > "type": "module", < 
// в package.json  мы можем исмользовать от туда переменные 
// Получаем имя папки проекта
import * as nodePath from 'path';
// получаем название папки проекта
const rootFolder = nodePath.basename(nodePath.resolve());


const buildFolder = `./build`; // результа проекта ,можно использовать rootFolder
// const buildFolder = `./dist`; //  github.com/LeonidHr
const srcFolder = `./src`;

//все пути проекта 
export const path = {
  build: {
    js: `${buildFolder}/js/`,
    css: `${buildFolder}/css/`,
    html: `${buildFolder}/`,
    images: `${buildFolder}/img/`,
    fonts: `${buildFolder}/fonts/`,
    files: `${buildFolder}/files/`,
    json: `${buildFolder}/json/`,
  },
  src: {
    js: `${srcFolder}/js/app.js`,
    images: `${srcFolder}/img/**/*.{jpg,jpeg,png,gif,webp}`,
    svg: `${srcFolder}/img/**/*.svg`,
    scss: `${srcFolder}/scss/style.scss`,
    // html: `${srcFolder}/*.html`, //.pug
    html: `${srcFolder}/*.pug`, //.pug
    files: `${srcFolder}/files/**/*.*`,
    svgicons: `${srcFolder}/svgicons/*.svg`,
    json: `${srcFolder}/json/*.*`
  },
  watch: {
    js: `${srcFolder}/js/**/*.js`,
    scss: `${srcFolder}/scss/**/*.scss`,
    // html: `${srcFolder}/**/*.html`, //.pug
    html: `${srcFolder}/**/*.pug`, //.pug
    images: `${srcFolder}/img/**/*.{jpg,jpeg,png,svg,gif,ico,webp}`,
    files: `${srcFolder}/files/**/*.*`,
    json: `${srcFolder}/json/*.*`
  },
  clean: buildFolder,
  buildFolder: buildFolder,
  srcFolder: srcFolder,
  rootFolder: rootFolder,
  ftp: ``
}