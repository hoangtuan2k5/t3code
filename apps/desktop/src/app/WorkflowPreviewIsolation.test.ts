import * as NodeServices from "@effect/platform-node/NodeServices";
import { assert, it } from "@effect/vitest";
import * as Effect from "effect/Effect";
import * as Option from "effect/Option";
import * as Path from "effect/Path";

import { resolveDesktopAppBranding } from "./DesktopEnvironment.ts";
import { resolveDesktopBaseDir } from "./DesktopStatePaths.ts";
import { resolveUserDataPath } from "./DesktopUserData.ts";

it.effect("keeps the preview home and Electron profile separate from an existing T3 home", () =>
  Effect.gen(function* () {
    const path = yield* Path.Path;
    const home = path.join("test", "home");
    const appData = path.join(home, "AppData", "Roaming");
    assert.equal(
      resolveDesktopBaseDir({
        homeDirectory: home,
        joinPath: path.join,
        t3Home: Option.some(path.join(home, ".t3")),
      }),
      path.join(home, ".workflow-preview-unofficial"),
    );
    const profile = yield* resolveUserDataPath({
      appDataDirectory: appData,
      isDevelopment: false,
      platform: "win32",
    });
    assert.equal(profile, path.join(appData, "workflow-preview-unofficial"));
    assert.include(
      resolveDesktopAppBranding({ isDevelopment: false, appVersion: "0.1.13-pr.1" }).displayName,
      "Unofficial",
    );
  }).pipe(Effect.provide(NodeServices.layer)),
);
