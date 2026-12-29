import { act, ReactElement } from 'react';

// Ships without type declarations
const Reconciler = require('react-reconciler');
const { DefaultEventPriority } = require('react-reconciler/constants');

// A host-less React renderer for specs: effects, state and context are real, native views are
// plain objects. react-reconciler ships with @shopify/react-native-skia, so this adds no dependency

export type HostNode = { type: string, props: Record<string, any>, children: (HostNode | string)[] };

const remove = (parent: HostNode, child: any) => {
    const index = parent.children.indexOf(child);
    if (index >= 0) {
        parent.children.splice(index, 1);
    }
};
const append = (parent: HostNode, child: any) => {
    remove(parent, child);
    parent.children.push(child);
};
const insertBefore = (parent: HostNode, child: any, before: any) => {
    remove(parent, child);
    parent.children.splice(parent.children.indexOf(before), 0, child);
};

let updatePriority = 0;

const hostConfig: any = {
    supportsMutation: true,
    supportsPersistence: false,
    supportsHydration: false,
    isPrimaryRenderer: true,
    noTimeout: -1,
    scheduleTimeout: setTimeout,
    cancelTimeout: clearTimeout,
    getRootHostContext: () => ({}),
    getChildHostContext: (context: any) => context,
    getPublicInstance: (instance: any) => instance,
    prepareForCommit: () => null,
    resetAfterCommit: () => { },
    preparePortalMount: () => { },
    shouldSetTextContent: () => false,
    createInstance: (type: string, props: any): HostNode => ({ type, props, children: [] }),
    createTextInstance: (text: string) => text,
    appendInitialChild: append,
    finalizeInitialChildren: () => false,
    appendChild: append,
    appendChildToContainer: append,
    insertBefore,
    insertInContainerBefore: insertBefore,
    removeChild: remove,
    removeChildFromContainer: remove,
    clearContainer: (container: HostNode) => { container.children = []; },
    commitUpdate: (instance: HostNode, _type: string, _prev: any, next: any) => { instance.props = next; },
    commitTextUpdate: () => { },
    detachDeletedInstance: () => { },
    getInstanceFromNode: () => null,
    beforeActiveInstanceBlur: () => { },
    afterActiveInstanceBlur: () => { },
    prepareScopeUpdate: () => { },
    getInstanceFromScope: () => null,
    setCurrentUpdatePriority: (priority: number) => { updatePriority = priority; },
    getCurrentUpdatePriority: () => updatePriority,
    resolveUpdatePriority: () => updatePriority || DefaultEventPriority,
    trackSchedulerEvent: () => { },
    resolveEventType: () => null,
    resolveEventTimeStamp: () => -1.1,
    shouldAttemptEagerTransition: () => false,
    requestPostPaintCallback: () => { },
    maySuspendCommit: () => false,
    preloadInstance: () => true,
    startSuspendingCommit: () => { },
    suspendInstance: () => { },
    waitForCommitToBeReady: () => null,
    NotPendingTransition: null,
    HostTransitionContext: { $$typeof: Symbol.for('react.context'), _currentValue: null, _currentValue2: null },
    resetFormInstance: () => { }
};

const reconciler = Reconciler(hostConfig);

export async function render(element: ReactElement) {
    (globalThis as any).IS_REACT_ACT_ENVIRONMENT = true;
    const container: HostNode = { type: 'root', props: {}, children: [] };
    const fail = (error: unknown) => { throw error; };
    const root = reconciler.createContainer(container, 1, null, false, null, '', fail, fail, fail, null);
    const update = (next: ReactElement | null) => act(async () => {
        reconciler.updateContainer(next, root, null, null);
    });
    await update(element);
    return { container, update, unmount: () => update(null) };
}

export function findAll(node: HostNode | string, type: string): HostNode[] {
    if (typeof node === 'string') {
        return [];
    }
    return [...(node.type === type ? [node] : []), ...node.children.flatMap((child) => findAll(child, type))];
}
