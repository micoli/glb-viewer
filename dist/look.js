const studio = {
    camera: 'perspective',
    exposure: 1,
    ground: 0x7d9a62,
    grid: [0x4d5d3c, 0x6a8350],
    sunPosition: [-4, 8, 3],
    gap: 1.2,
    margin: 4,
    lighting: { shadowed: { background: 0x9fb4c8, sun: { color: 0xffffff, intensity: 2.2 }, environment: 0.4 } },
};
const indoor = {
    camera: 'isometric',
    ground: 0x7a4e33,
    grid: [0x3a2416, 0x5a3a26],
    sunPosition: [-20, 40, 10],
    gap: 1.5,
    margin: 6,
    lighting: {
        shadowed: { background: 0x0b0714, sun: { color: 0xfff1d6, intensity: 1.6 }, ambient: { color: 0xffffff, intensity: 1.1 } },
    },
    alternate: {
        label: 'Shadowed',
        shadowed: { background: 0x050309, sun: { color: 0xfff1d6, intensity: 0.3 }, ambient: { color: 0xffffff, intensity: 0.2 } },
    },
};
export const LOOKS = { studio, indoor };
