// Only the numeric release version counts. The suffix is cut before splitting: the dot in
// '2.5.46-rc.1' would otherwise add a part and place the prerelease above 2.5.46 itself
function parseVersion(version: string) {
    return version.split(/[-+]/)[0].split('.').map((v) => parseInt(v));
}

export function compareVersions(a: string, b: string) {
    const partsA = parseVersion(a);
    const partsB = parseVersion(b);

    if (partsA.some(isNaN) || partsB.some(isNaN)) {
        throw new Error('Invalid version');
    }

    for (let i = 0; i < Math.max(partsA.length, partsB.length); i++) {
        const partA = partsA[i] || 0;
        const partB = partsB[i] || 0;

        if (partA > partB) {
            return 1;
        }

        if (partA < partB) {
            return -1;
        }
    }

    return 0;
}