// import {del} from "del";
import { deleteAsync } from "del"
// export const reset = () => {
//     return deleteAsync(['dist'])
// }
import zipPlugin from "gulp-zip";

export const zip = () => {
	// del(`./${app.path.rootFolder}.zip`);
  delete (`./${app.gulp.rootFolder}.zip`);
	return app.gulp.src(`${app.path.buildFolder}/**/*.*`, {})
		.pipe(app.plugins.plumber(
			app.plugins.notify.onError({
				title: "ZIP",
				message: "Error: <%= error.message %>"
			}))
		)
		.pipe(zipPlugin(`${app.path.rootFolder}.zip`))
		.pipe(app.gulp.dest('./'));
}