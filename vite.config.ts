import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
declare const process: any;

// https://vite.dev/config/
export default defineConfig(async ({ mode }) => {
  const plugins = [react()];
  try {
    // @ts-ignore - optional plugin may not be installed in all environments
    const tailwindMod = await import('@tailwindcss/vite');
    if (tailwindMod && tailwindMod.default) plugins.push(tailwindMod.default());
  } catch { }
  try {
    // @ts-ignore
    const m = await import('./.vite-source-tags.js');
    plugins.push(m.sourceTags());
  } catch { }

  const env = loadEnv(mode, process.cwd(), ['VITE_', 'NEXT_PUBLIC_']);
  const processEnvDefines: Record<string, string> = {};
  for (const [key, value] of Object.entries(env)) {
    processEnvDefines[`process.env.${key}`] = JSON.stringify(value);
  }

  return {
    plugins,
    envPrefix: ['VITE_', 'NEXT_PUBLIC_'],
    define: processEnvDefines,
  };
})
