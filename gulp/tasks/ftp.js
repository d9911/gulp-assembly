import { Client } from 'basic-ftp';
import { configFTP, remoteDir } from '../config/ftp.js';
import { path } from '../config/path.js';

export const ftp = async () => {
	if (!configFTP.host || !configFTP.user || !configFTP.password) {
		throw new Error('Set FTP_HOST, FTP_USER and FTP_PASSWORD (see README).');
	}
	const client = new Client();
	try {
		await client.access(configFTP);
		await client.ensureDir(remoteDir || `/${path.rootFolder}`);
		await client.uploadFromDir(path.out);
	} finally {
		client.close();
	}
};
