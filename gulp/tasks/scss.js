import dartSass from 'sass'; // compiler
import gulpSass from 'gulp-sass';
import cleanCss from 'gulp-clean-css'; // Сжатие CSS файла
import webpcss from 'gulp-webpcss'; // Вывод WEBP изображений
// webp pics output !works at apple devices) but needs webp-converter@2.2.3
import sourcemaps from 'gulp-sourcemaps';
import autoprefixer from 'gulp-autoprefixer'; // Добавление вендорных префиксов
//endor prefix adding, cross-browser layout
import groupCssMediaQueries from 'gulp-group-css-media-queries'; // Групировка медиа запросов
// media requests grouping
// import postcss from'gulp-postcss';

const sass = gulpSass(dartSass);

export const scss = () => {
  return app.gulp.src(app.path.src.scss, {
      sourcemaps: app.isDev
    })
    .pipe(app.plugins.plumber(
      app.plugins.notify.onError({
        title: "SCSS",
        message: "Error: <%= error.message %>"
      })))
      .pipe(sourcemaps.init()) // для того чтобы видить где в вайле scss находится этот код
    .pipe(app.plugins.replace(/@img\//g, '../img/'))
    .pipe(sass({
      outputStyle: 'expanded'// css compiling
    }))
    .pipe(app.plugins.if(app.isBuild, groupCssMediaQueries()))
    .pipe(app.plugins.if(app.isBuild, autoprefixer({
      grid: true,
      overrideBrowserslist: ["last 3 versions"],
      cascade: true
    })))
    // TODO check if it works
    .pipe(app.plugins.if(app.isBuild, webpcss({// some js will be needed to know if browser supports webp
      webpClass: ".webp",
      noWebpClass: ".no-webp"
    })))
    .pipe(sourcemaps.write('./')) //куда положить рамаметр положения scss файла
    // Раскомментировать если нужен не сжатый дубль файла стилей
    // uncomment next row if uncompressed css will be needed
    // .pipe(postcss())
    .pipe(app.gulp.dest(app.path.build.css))
    .pipe(app.plugins.if(app.isBuild, cleanCss()))
    .pipe(app.plugins.rename({
      extname: ".min.css"
    }))
    .pipe(app.gulp.dest(app.path.build.css))
    .pipe(app.plugins.browserSync.stream());
}