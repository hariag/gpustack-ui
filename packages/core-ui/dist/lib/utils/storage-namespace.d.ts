/**
 * Browser-storage namespacing.
 *
 * `localStorage` / `sessionStorage` / IndexedDB are isolated per *origin*,
 * not per *path*. When the app is embedded as a sub-system under a shared
 * origin (e.g. `https://portal.customer.com/tokenflash/` alongside other
 * apps), bare keys like `userSettings` collide with whatever the neighbours
 * store under the same name. Prefixing every key with a fixed brand
 * namespace fixes that.
 *
 * The namespace is a CONSTANT — deliberately not derived from
 * `window.location.pathname` or any other runtime input. A path-derived
 * namespace makes the whole persisted state depend on the URL the user
 * happened to type: a typo'd path (on a host with a catch-all rewrite) or a
 * second proxy alias pointing at the same instance would silently switch the
 * app onto a different set of keys. A constant is immune to all of it and is
 * available at the earliest module-eval time (before React, for the
 * non-React readers in the access / request seams).
 *
 * Trade-off: two TokenFlash instances under the SAME origin (`/a/` and `/b/`)
 * share one namespace and will still clobber each other. That is accepted —
 * co-hosting two instances on one origin is not a supported topology, while
 * co-hosting TokenFlash next to other apps is.
 *
 * All storage access across the three packages must route through the
 * helpers here (`nsLocal` / `nsSession` / `nsLocalJSONStorage` for jotai,
 * `NS_STORE_NAME` for localForage). Keys shared across packages — notably
 * `currentOrganizationId`, read/written by the OSS atoms, the enterprise
 * atoms, and the access/request seams — only stay in sync because every
 * side goes through this single source.
 */
/** Key prefix applied to every namespaced key. */
export declare const STORAGE_PREFIX = "tokenflash:";
/**
 * localForage instance name.
 *
 * Left at its historical value on purpose: an IndexedDB database cannot be
 * renamed in place, so changing it would strand the existing store (column
 * settings, `is_first_login`) instead of migrating it. The name is already
 * unique enough that no neighbouring app would pick it, which is all the
 * prefix buys elsewhere — so there is nothing to gain by renaming it.
 */
export declare const NS_STORE_NAME = "_xWXJKJ_S1Sna_";
/** Prefix a bare storage key with the brand namespace. */
export declare const nsKey: (key: string) => string;
/**
 * Namespaced raw-string storage. Every method fails soft: a missing key,
 * an unavailable store and a throwing store all collapse to `null` / a
 * no-op. Callers that must distinguish "storage threw" from "key absent"
 * — e.g. a fail-closed guard that has to decline when it can't record an
 * attempt — cannot use this and should talk to `Storage` directly.
 */
export interface RawStorage {
    get(key: string): string | null;
    set(key: string, value: string): void;
    remove(key: string): void;
}
export declare const nsLocal: RawStorage;
export declare const nsSession: RawStorage;
interface JSONStorage<Value> {
    getItem: (key: string, initialValue: Value) => Value;
    setItem: (key: string, newValue: Value) => void;
    removeItem: (key: string) => void;
    subscribe?: (key: string, callback: (value: Value) => void, initialValue: Value) => () => void;
}
/** Namespaced JSON storage backed by `localStorage`, for `atomWithStorage`. */
export declare const nsLocalJSONStorage: JSONStorage<any>;
export {};
