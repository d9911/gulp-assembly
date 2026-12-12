import webpack from 'webpack';
import { resolve } from 'node:path';
import { path } from '../config/path.js';
import { bs, isBuild } from '../config/env.js';

const bundle = ({ filename, minimize, mode }, done) => {
	webpack(
		{
			mode,
			entry: resolve(path.src.js),
			output: { path: resolve(path.build.js), filename },
			devtool: mode === 'development' ? 'source-map' : false,
			optimization: { minimize },
			target: ['web', 'browserslist'],
			module: {
				rules: [
					{
						test: /\.m?js$/,
						exclude: /node_modules/,
						use: { loader: 'babel-loader', options: { presets: ['@babel/preset-env'] } },
					},
				],
			},
		},
		(error, stats) => {
			const failure = error || (stats.hasErrors() && new Error(stats.toString('errors-only')));
			if (failure) {
				if (isBuild) return done(failure);
				console.error(failure.message);
			}
			bs.reload();
			done();
		},
	);
};

export const js = (done) =>
	bundle({ filename: 'app.min.js', minimize: isBuild, mode: isBuild ? 'production' : 'development' }, done);

export const jsNoMin = (done) => bundle({ filename: 'script.js', minimize: false, mode: 'production' }, done);
