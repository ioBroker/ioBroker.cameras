"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerUsedResource = registerUsedResource;
/** Feature flag of js-controller 8+, which keeps the used resources (ports, serial ports, ...) per host */
const USED_RESOURCES_FEATURE = 'CONTROLLER_USED_RESOURCES';
/**
 * Report a resource this instance uses to js-controller, which lists it per host and warns when it is used twice.
 * Does nothing on a js-controller without the registry.
 *
 * @param adapter the adapter instance
 * @param type the resource type
 * @param data the resource, e.g. { port: 8200, bind: '127.0.0.1' }
 * @returns true if js-controller registered it
 */
async function registerUsedResource(adapter, type, data) {
    const resourceAdapter = adapter;
    if (typeof resourceAdapter.registerUsedResource !== 'function' ||
        typeof resourceAdapter.supportsFeature !== 'function' ||
        !resourceAdapter.supportsFeature.call(adapter, USED_RESOURCES_FEATURE)) {
        return false;
    }
    try {
        await resourceAdapter.registerUsedResource.call(adapter, type, data);
        return true;
    }
    catch (err) {
        adapter.log.warn(`Cannot report the used ${type} ${JSON.stringify(data)} to js-controller: ${err.message}`);
        return false;
    }
}
//# sourceMappingURL=usedResources.js.map