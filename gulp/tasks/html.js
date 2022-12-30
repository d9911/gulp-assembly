import webpHtmlNosvg from "gulp-webp-html-nosvg";
import pug from "gulp-pug";

export const html = () => {
  return app.gulp.src(app.path.src.html)
    .pipe(app.plugins.plumber(
      app.plugins.notify.onError({
        title: "HTML",
        message: "Error: <%= error.message %>"
      })))
    // .pipe(app.plugins.fileInclude())
    .pipe(pug({
      basedir:app.path.buildFolder,
      doctype: 'html',
      encoding:'utf8',
      // Cжатие HTML файла
      pretty: true,
      // Показывать в терминале какой файл обработан
      verbose: true
    }))
    .pipe(app.plugins.replace(/@img\//g, 'img/'))
    .pipe(app.plugins.if(app.isBuild, webpHtmlNosvg()))
    .pipe(app.plugins.if( //adds version of CSS only in Build mode, for client could see changes without dropping browser cash
      app.isBuild, app.plugins.versionNumber({
        'value': '%DT%',
        'append': {
          'key': '_v',
          'cover': 0,
          'to': ['css', 'js', ]
        },
        'output': {
          'file': 'gulp/version.json'
        }
      })
    ))
    .pipe(app.gulp.dest(app.path.build.html))
    .pipe(app.plugins.browserSync.stream());
} 