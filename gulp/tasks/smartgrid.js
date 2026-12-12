import smartGrid from 'smart-grid';
import { path } from '../config/path.js';

export const sgrid = (done) => {
	smartGrid(path.src.grid, {
		outputStyle: 'scss',
		columns: 12,
		offset: '20px',
		container: { maxWidth: '1200px', fields: '15px' },
		breakPoints: {
			md: { width: '991.9px' },
			sm: { width: '767.9px' },
			xs: { width: '575.9px', fields: '10px' },
			xxs: { width: '359.9px' },
		},
	});
	done();
};
