// When this process started. Survives an in-app reboot (see RebootContext), not a restart, so
// it separates what was received in this session from what was restored from disk
export const SESSION_STARTED_AT = Date.now();
