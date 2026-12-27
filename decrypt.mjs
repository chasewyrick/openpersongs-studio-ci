import fs from 'node:fs';
import crypto from 'node:crypto';

const key = Buffer.from(process.env.PAYLOAD_KEY || '', 'base64');
if (key.length !== 32) {
  console.error('PAYLOAD_KEY secret is missing or not a base64-encoded 32-byte key.');
  process.exit(1);
}
const buf = fs.readFileSync('payload.bin');
const iv = buf.subarray(0, 12);
const tag = buf.subarray(12, 28);
const data = buf.subarray(28);
const decipher = crypto.createDecipheriv('aes-256-gcm', key, iv);
decipher.setAuthTag(tag);
fs.writeFileSync('payload.tar.gz', Buffer.concat([decipher.update(data), decipher.final()]));
console.log(`Decrypted payload.tar.gz (${fs.statSync('payload.tar.gz').size} bytes).`);
