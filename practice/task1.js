
const fs = require('fs');

const readStream = fs.createReadStream('./practice/input.txt', { encoding: 'utf8', highWaterMark: 64 * 1024 });
const writeStream = fs.createWriteStream('./practice/output.txt');

readStream.pipe(writeStream);
writeStream.on('finish', () => {
    console.log('File copy completed.');
});