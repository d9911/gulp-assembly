
== Команды проекта ===

npm run dev - режим разработки
npm run build - режим билда
npm run zip - создать архив
npm run ftp - загрузить проект на хостинг

# структура
|-
|dist<!-- результат сборки -->
|src <!-- sourse - исходники -->
|-html
|-files
|
|gulp
|-config <!-- здесь хранятся настройки  -->
|-tasks <!-- задачи  -->

# пакеты
для вас всего надо
```
npm i
```

1)глобальный gulp  клиент для доступа команд 
```
npm i gulp-cli -g
```
2) gulp в сам проект ставим основную констукцию
npm i gulp -D

или latest для подгрузки последней версии
```
npm i -D browser-sync del fs gulp gulp-autoprefixer gulp-clean-css gulp-file-include gulp-fonter gulp-group-css-media-queries gulp-if gulp-imagemin gulp-newer gulp-notify gulp-plumber gulp-rename gulp-replace gulp-sass gulp-svg-sprite gulp-ttf2woff2 gulp-util gulp-version-number gulp-webp gulp-webp-html-nosvg gulp-webpcss gulp-zip sass swiper vinyl-ftp webp-converter@2.2.3 webpack webpack-stream groupCssMediaQueries gulp-webpcss gulp-autoprefixer del gulp-pug gulp-sourcemaps
```