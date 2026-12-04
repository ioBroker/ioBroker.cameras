/**
 * Report a resource this instance uses to js-controller, which lists it per host and warns when it is used twice.
 * Does nothing on a js-controller without the registry.
 *
 * @param adapter the adapter instance
 * @param type the resource type
 * @param data the resource, e.g. { port: 8200, bind: '127.0.0.1' }
 * @returns true if js-controller registered it
 */
export declare function registerUsedResource(adapter: ioBroker.Adapter, type: 'tcpPort' | 'udpPort' | 'serialPort', data: Record<string, string | number>): Promise<boolean>;
