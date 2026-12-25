/**
 * Default plugin configuration.
 *
 * Exports the shared `settings` object with the default plugins installed.
 * Anything that reads `settings.PLUGINS` must import `settings` from here, not
 * from `./settings`: bundlers drop the configuration when this export is unused.
 */

import {
  BestImagePlugin,
  ExceptionHandlingPlugin,
  HTMLTagStripperPlugin,
  NormalizeStringPlugin,
  OpenGraphFillPlugin,
  OpenGraphImageFetchPlugin,
  SchemaOrgFillPlugin,
  StaticValueExceptionHandlingPlugin,
} from "./plugins";
import { configureDefaultPlugins, type Settings } from "./settings";

/**
 * Global settings instance
 * Can be modified by users to customize behavior
 */
// PURE: the call only fills in PLUGINS on the settings object it returns, so
// nothing can observe it unless this export is used.
export const settings: Settings = /* @__PURE__ */ configureDefaultPlugins([
  ExceptionHandlingPlugin,
  BestImagePlugin,
  StaticValueExceptionHandlingPlugin,
  HTMLTagStripperPlugin,
  NormalizeStringPlugin,
  OpenGraphImageFetchPlugin,
  OpenGraphFillPlugin,
  SchemaOrgFillPlugin,
]);
