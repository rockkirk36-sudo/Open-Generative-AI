import { createGroupedVideoRegistry } from "./groupedVideoRegistry.js";

export const MAGI_FAMILY_NAMES = Object.freeze({
  "magi-2": "Magi 2",
});

const registry = createGroupedVideoRegistry({
  facetOptions: {},
  facetLabels: {},
  registerVariants(register) {
    register("magi-2-text-to-video", "magi-2", [null]);
    register("magi-2-image-to-video", "magi-2", ["animate_image", "keyframes"]);
    register("magi-2-reference-to-video", "magi-2", ["references"]);
  },
});

export const {
  getConfiguration: getMagiConfiguration,
  resolveVariant: resolveMagiVariant,
} = registry;

export const MAGI_MODEL_GROUP = Object.freeze({
  copyKey: "magi",
  familyNames: MAGI_FAMILY_NAMES,
  configurations: registry.configurations,
  workflowVariants: registry.workflowVariants,
  resolveVariant: resolveMagiVariant,
  getVariantOptions: registry.getVariantOptions,
});
