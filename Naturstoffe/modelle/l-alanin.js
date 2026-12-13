// wwPDB · Koordinaten in Å. Element und Atomname sind getrennte Felder.
(window.NaturstoffDaten ??= Object.create(null))["l-alanin"] = {
  "kind": "molecule",
  "fallbackGroups": {"atoms":[1,0,2,4,8],"labels":["C","NH₂","COOH","CH₃","H"]},
  "atoms": [
    ["N", "N", -0.966, 0.493, 1.5],
    ["CA", "C", 0.257, 0.418, 0.692],
    ["C", "C", -0.094, 0.017, -0.716],
    ["O", "O", -1.056, -0.682, -0.923],
    ["CB", "C", 1.204, -0.62, 1.296],
    ["OXT", "O", 0.661, 0.439, -1.742],
    ["H", "H", -1.383, -0.425, 1.482],
    ["H2", "H", -0.676, 0.661, 2.452],
    ["HA", "H", 0.746, 1.392, 0.682],
    ["HB1", "H", 1.459, -0.33, 2.316],
    ["HB2", "H", 0.715, -1.594, 1.307],
    ["HB3", "H", 2.113, -0.676, 0.697],
    ["HXT", "H", 0.435, 0.182, -2.647]
  ],
  "bonds": [
    [0, 1, 1],
    [0, 6, 1],
    [0, 7, 1],
    [1, 2, 1],
    [1, 4, 1],
    [1, 8, 1],
    [2, 3, 2],
    [2, 5, 1],
    [4, 9, 1],
    [4, 10, 1],
    [4, 11, 1],
    [5, 12, 1]
  ],
  "groups": [
    {
      "label": "Aminogruppe · NH₂", "atoms": [
        0,   6,   7
      ]
    },
    {
      "label": "Carboxygruppe · COOH", "atoms": [
        2,   3,   5,   12
      ]
    },
    {
      "label": "Methylgruppe · CH₃", "atoms": [
        4,   9,   10,   11
      ]
    },
    {
      "label": "α-C-Atom", "atoms": [
        1
      ]
    }
  ],
  "view": [
    10,
    -20
  ],
  "formula": "l-alanin",
  "modes": [
    "ball",
    "space",
    "formula"
  ]
};
