import { createNativeVideoParameters } from "./nativeVideoParameters.js";
import { getMagiConfiguration, resolveMagiVariant } from "./magiModels.js";

export const magiParameters = createNativeVideoParameters({
  getConfiguration: getMagiConfiguration,
  resolveVariant: resolveMagiVariant,
});
