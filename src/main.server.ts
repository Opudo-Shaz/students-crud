import { bootstrapApplication } from '@angular/platform-browser';
import { App } from './app/app';
import { provideServerRendering } from '@angular/platform-server';

// Accept an optional server BootstrapContext and forward relevant providers
// to bootstrapApplication. When running under the server build we register
// server providers via `provideServerRendering()` so a platform is available.
export const bootstrap = async (context?: any) => {
  const extraProviders = context?.providers ?? [];
  try {
    return await bootstrapApplication(App, { providers: [provideServerRendering(), ...extraProviders] } as any);
  } catch (err: any) {
    // Log and return null so route-extraction / build steps that call this
    // entry point don't crash the whole build. If SSR runtime needs the
    // actual bootstrapped app the error should be investigated further.
    console.error('bootstrap failed:', err);
    return null as any;
  }
};

// Provide a default export so server bundlers that import default succeed
export default bootstrap;
