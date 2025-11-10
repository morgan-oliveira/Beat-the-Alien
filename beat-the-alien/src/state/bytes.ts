export interface BeatTheAlien {
    bytes: number,
    byteIndex: string[],
    bytesClickPower: number
}

export const ByteObject: BeatTheAlien = {
    bytes: 0,
    byteIndex: 
        ["B",
        "KB",
        "MB",
        "GB",
        "TB",
        "PB",
        "EB",
        "ZB",
        "YB",
        "RB",
        "QB",
        "VB",
        "SB",
        "UB",
        "DB",
        "IB",
        "LB",
        "NB",
        "CB",
        "OB",
        "HB",
        "GgB",
        "JB",
        "CmB",
        "AB",
        "GlB",
        "InfB",
        "GglB"],
    bytesClickPower: 1
}

export function CalculateUpgradePrice(defaultValue: number, defaultUnitValue: number, quantity: number) {
    return (defaultValue * quantity * (1024 / Math.pow(defaultUnitValue, quantity)))
}

