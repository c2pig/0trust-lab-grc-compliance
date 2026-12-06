import {
  createBaseLabApp,
  verifyRouterSecret,
  type BaseCloudRunEnv,
  type StateStore
} from '@c2pig/lab-runtime';
import {
  onRequestPost as posturePost,
  type GrcEnv
} from './routes/posture';
import { onRequestPost as verifyPost } from './routes/verify';

export { verifyRouterSecret };

export interface CloudRunEnv extends GrcEnv, BaseCloudRunEnv {}

export function createCloudRunApp(options?: {
  env?: CloudRunEnv;
  kv?: StateStore;
}) {
  return createBaseLabApp<CloudRunEnv>({
    labSlug: 'grc-compliance',
    env: options?.env,
    kv: options?.kv,
    registerRoutes: (app, wrap) => {
      app.post('/api/grc-compliance/posture', wrap(posturePost));
      app.post('/api/grc-compliance/verify', wrap(verifyPost));
    }
  });
}
