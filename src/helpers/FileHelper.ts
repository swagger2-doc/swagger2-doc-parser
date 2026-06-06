import {
  existsSync,
  readdirSync,
  statSync,
  unlinkSync,
  rmSync,
  writeFileSync as fsWriteFileSync,
  mkdirSync as fsMkdirSync,
} from 'fs';

export function delDir(p: string): void {
  if (!existsSync(p)) return;
  const arr = readdirSync(p);
  for (const item of arr) {
    const stats = statSync(p + '/' + item);
    if (stats.isFile()) {
      unlinkSync(p + '/' + item);
    } else {
      delDir(p + '/' + item);
    }
  }
  rmSync(p, { recursive: true });
}

export function writeFileSync(path: string, content: string): void {
  fsWriteFileSync(path, content, { encoding: 'utf-8' });
}

export function mkdirSync(dir: string): void {
  if (!existsSync(dir)) {
    fsMkdirSync(dir, { recursive: true });
  }
}