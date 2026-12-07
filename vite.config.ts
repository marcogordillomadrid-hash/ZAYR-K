import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * In the Base44 preview the app is served through a proxy, so the dev server
 * must accept the preview host. The platform provides the host variables; we
 * only widen the allowlist when BASE44_PREVIEW_MODE is exactly "1".
 */
const allowedHosts: string[] = [];
if (process.env.BASE44_PREVIEW_MODE === '1') {
  const publicSuffix = process.env.BASE44_PUBLIC_HOST_SUFFIX;
  const sandboxDomain = process.env.BASE44_SANDBOX_HOST_DOMAIN;
  if (publicSuffix) allowedHosts.push(`3000-${publicSuffix}`);
  if (sandboxDomain) allowedHosts.push(`.${sandboxDomain}`);
}

export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 3000,
    strictPort: true,
    ...(allowedHosts.length > 0 ? { allowedHosts } : {}),
  },
});
