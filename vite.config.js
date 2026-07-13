import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';

const repo = process.env.GITHUB_REPOSITORY;
const base = repo ? `/${repo.split('/')[1]}/` : '/';

// https://vite.dev/config/
export default defineConfig({
	plugins: [react()],
	base,
});
