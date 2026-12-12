// Credentials come from environment variables so that they never get into Git.
export const configFTP = {
	host: process.env.FTP_HOST,
	user: process.env.FTP_USER,
	password: process.env.FTP_PASSWORD,
	secure: process.env.FTP_SECURE !== 'false', // FTPS by default
};
export const remoteDir = process.env.FTP_DIR;
