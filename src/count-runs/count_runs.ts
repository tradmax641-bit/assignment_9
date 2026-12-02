
export function countRuns(bits: string): {
    bit: string;
    count: number;
}[] {
    const result: { bit: string; count: number }[] = [];

    if (bits.length === 0) {
        return result;
    }

    let currentBit = bits[0];
    let count = 1;

    for (let i = 1; i < bits.length; i++) {
        if (bits[i] === currentBit) {
            count++;
        } else {
            result.push({
                bit: currentBit,
                count: count
            });

            currentBit = bits[i];
            count = 1;
        }
    }

    result.push({
        bit: currentBit,
        count: count
    });

    return result;
}
