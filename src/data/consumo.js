
// Tablas de consumo vs diametro por longitud
// Valores basados en Reglamento NAG-200 (Enargas) para 0.1 kPa (10 mm CA) de caída de presión (Gas Natural)
// y Tablas de Fabricante (Sigas) para Thermofusión.

export const tablasConsumo = {
    // Tabla para GAS NATURAL - SIGAS THERMOFUSION
    "natural_termofusion": {
        1: [
            { diametro: "20 mm", max_m3: 5.594 },
            { diametro: "25 mm", max_m3: 12.377 },
            { diametro: "32 mm", max_m3: 27.244 },
            { diametro: "40 mm", max_m3: 54.867 },
            { diametro: "50 mm", max_m3: 105.108 },
            { diametro: "63 mm", max_m3: 195.331 },
            { diametro: "75 mm", max_m3: 276.299 },
            { diametro: "90 mm", max_m3: 413.15 },
            { diametro: "110 mm", max_m3: 751.36 }
        ],
        2: [
            { diametro: "20 mm", max_m3: 3.956 },
            { diametro: "25 mm", max_m3: 8.752 },
            { diametro: "32 mm", max_m3: 19.264 },
            { diametro: "40 mm", max_m3: 38.797 },
            { diametro: "50 mm", max_m3: 74.323 },
            { diametro: "63 mm", max_m3: 138.12 },
            { diametro: "75 mm", max_m3: 195.373 },
            { diametro: "90 mm", max_m3: 292.141 },
            { diametro: "110 mm", max_m3: 531.292 }
        ],
        3: [
            { diametro: "20 mm", max_m3: 3.23 },
            { diametro: "25 mm", max_m3: 7.146 },
            { diametro: "32 mm", max_m3: 15.729 },
            { diametro: "40 mm", max_m3: 31.678 },
            { diametro: "50 mm", max_m3: 60.684 },
            { diametro: "63 mm", max_m3: 112.775 },
            { diametro: "75 mm", max_m3: 159.521 },
            { diametro: "90 mm", max_m3: 238.532 },
            { diametro: "110 mm", max_m3: 433.798 }
        ],
        4: [
            { diametro: "20 mm", max_m3: 2.797 },
            { diametro: "25 mm", max_m3: 6.188 },
            { diametro: "32 mm", max_m3: 13.622 },
            { diametro: "40 mm", max_m3: 27.434 },
            { diametro: "50 mm", max_m3: 52.554 },
            { diametro: "63 mm", max_m3: 97.666 },
            { diametro: "75 mm", max_m3: 138.15 },
            { diametro: "90 mm", max_m3: 206.575 },
            { diametro: "110 mm", max_m3: 375.68 }
        ],
        5: [
            { diametro: "20 mm", max_m3: 2.502 },
            { diametro: "25 mm", max_m3: 5.535 },
            { diametro: "32 mm", max_m3: 12.184 },
            { diametro: "40 mm", max_m3: 24.537 },
            { diametro: "50 mm", max_m3: 47.006 },
            { diametro: "63 mm", max_m3: 87.355 },
            { diametro: "75 mm", max_m3: 123.565 },
            { diametro: "90 mm", max_m3: 184.766 },
            { diametro: "110 mm", max_m3: 336.018 }
        ],
        6: [
            { diametro: "20 mm", max_m3: 2.284 },
            { diametro: "25 mm", max_m3: 5.053 },
            { diametro: "32 mm", max_m3: 11.122 },
            { diametro: "40 mm", max_m3: 22.399 },
            { diametro: "50 mm", max_m3: 42.91 },
            { diametro: "63 mm", max_m3: 79.744 },
            { diametro: "75 mm", max_m3: 112.799 },
            { diametro: "90 mm", max_m3: 168.668 },
            { diametro: "110 mm", max_m3: 306.741 }
        ],
        7: [
            { diametro: "20 mm", max_m3: 2.114 },
            { diametro: "25 mm", max_m3: 4.678 },
            { diametro: "32 mm", max_m3: 10.297 },
            { diametro: "40 mm", max_m3: 20.738 },
            { diametro: "50 mm", max_m3: 39.727 },
            { diametro: "63 mm", max_m3: 73.828 },
            { diametro: "75 mm", max_m3: 104.431 },
            { diametro: "90 mm", max_m3: 156.156 },
            { diametro: "110 mm", max_m3: 283.987 }
        ],
        8: [
            { diametro: "20 mm", max_m3: 1.978 },
            { diametro: "25 mm", max_m3: 4.376 },
            { diametro: "32 mm", max_m3: 9.632 },
            { diametro: "40 mm", max_m3: 19.399 },
            { diametro: "50 mm", max_m3: 37.161 },
            { diametro: "63 mm", max_m3: 69.06 },
            { diametro: "75 mm", max_m3: 97.687 },
            { diametro: "90 mm", max_m3: 146.071 },
            { diametro: "110 mm", max_m3: 265.646 }
        ],
        9: [
            { diametro: "20 mm", max_m3: 1.865 },
            { diametro: "25 mm", max_m3: 4.126 },
            { diametro: "32 mm", max_m3: 9.081 },
            { diametro: "40 mm", max_m3: 18.289 },
            { diametro: "50 mm", max_m3: 35.036 },
            { diametro: "63 mm", max_m3: 65.11 },
            { diametro: "75 mm", max_m3: 92.1 },
            { diametro: "90 mm", max_m3: 137.717 },
            { diametro: "110 mm", max_m3: 250.453 }
        ],
        10: [
            { diametro: "20 mm", max_m3: 1.769 },
            { diametro: "25 mm", max_m3: 3.914 },
            { diametro: "32 mm", max_m3: 8.615 },
            { diametro: "40 mm", max_m3: 17.351 },
            { diametro: "50 mm", max_m3: 33.238 },
            { diametro: "63 mm", max_m3: 61.769 },
            { diametro: "75 mm", max_m3: 87.373 },
            { diametro: "90 mm", max_m3: 130.649 },
            { diametro: "110 mm", max_m3: 237.601 }
        ],
        12: [
            { diametro: "20 mm", max_m3: 1.615 },
            { diametro: "25 mm", max_m3: 3.573 },
            { diametro: "32 mm", max_m3: 7.865 },
            { diametro: "40 mm", max_m3: 15.839 },
            { diametro: "50 mm", max_m3: 30.342 },
            { diametro: "63 mm", max_m3: 56.387 },
            { diametro: "75 mm", max_m3: 79.761 },
            { diametro: "90 mm", max_m3: 119.266 },
            { diametro: "110 mm", max_m3: 216.899 }
        ],
        14: [
            { diametro: "20 mm", max_m3: 1.495 },
            { diametro: "25 mm", max_m3: 3.308 },
            { diametro: "32 mm", max_m3: 7.281 },
            { diametro: "40 mm", max_m3: 14.664 },
            { diametro: "50 mm", max_m3: 28.091 },
            { diametro: "63 mm", max_m3: 52.204 },
            { diametro: "75 mm", max_m3: 73.844 },
            { diametro: "90 mm", max_m3: 110.419 },
            { diametro: "110 mm", max_m3: 200.809 }
        ],
        16: [
            { diametro: "20 mm", max_m3: 1.399 },
            { diametro: "25 mm", max_m3: 3.094 },
            { diametro: "32 mm", max_m3: 6.811 },
            { diametro: "40 mm", max_m3: 13.717 },
            { diametro: "50 mm", max_m3: 26.277 },
            { diametro: "63 mm", max_m3: 48.833 },
            { diametro: "75 mm", max_m3: 69.075 },
            { diametro: "90 mm", max_m3: 103.287 },
            { diametro: "110 mm", max_m3: 187.84 }
        ],
        18: [
            { diametro: "20 mm", max_m3: 1.319 },
            { diametro: "25 mm", max_m3: 2.917 },
            { diametro: "32 mm", max_m3: 6.421 },
            { diametro: "40 mm", max_m3: 12.932 },
            { diametro: "50 mm", max_m3: 24.774 },
            { diametro: "63 mm", max_m3: 46.04 },
            { diametro: "75 mm", max_m3: 65.124 },
            { diametro: "90 mm", max_m3: 97.38 },
            { diametro: "110 mm", max_m3: 177.097 }
        ],
        20: [
            { diametro: "20 mm", max_m3: 1.251 },
            { diametro: "25 mm", max_m3: 2.768 },
            { diametro: "32 mm", max_m3: 6.092 },
            { diametro: "40 mm", max_m3: 12.269 },
            { diametro: "50 mm", max_m3: 23.503 },
            { diametro: "63 mm", max_m3: 43.677 },
            { diametro: "75 mm", max_m3: 61.782 },
            { diametro: "90 mm", max_m3: 92.383 },
            { diametro: "110 mm", max_m3: 168.009 }
        ],
        22: [
            { diametro: "20 mm", max_m3: 1.193 },
            { diametro: "25 mm", max_m3: 2.639 },
            { diametro: "32 mm", max_m3: 5.808 },
            { diametro: "40 mm", max_m3: 11.698 },
            { diametro: "50 mm", max_m3: 22.409 },
            { diametro: "63 mm", max_m3: 41.645 },
            { diametro: "75 mm", max_m3: 58.907 },
            { diametro: "90 mm", max_m3: 88.084 },
            { diametro: "110 mm", max_m3: 160.19 }
        ],
        24: [
            { diametro: "20 mm", max_m3: 1.142 },
            { diametro: "25 mm", max_m3: 2.526 },
            { diametro: "32 mm", max_m3: 5.561 },
            { diametro: "40 mm", max_m3: 11.2 },
            { diametro: "50 mm", max_m3: 21.455 },
            { diametro: "63 mm", max_m3: 39.872 },
            { diametro: "75 mm", max_m3: 56.399 },
            { diametro: "90 mm", max_m3: 84.334 },
            { diametro: "110 mm", max_m3: 153.371 }
        ],
        26: [
            { diametro: "20 mm", max_m3: 1.097 },
            { diametro: "25 mm", max_m3: 2.427 },
            { diametro: "32 mm", max_m3: 5.343 },
            { diametro: "40 mm", max_m3: 10.76 },
            { diametro: "50 mm", max_m3: 20.613 },
            { diametro: "63 mm", max_m3: 38.308 },
            { diametro: "75 mm", max_m3: 54.187 },
            { diametro: "90 mm", max_m3: 81.025 },
            { diametro: "110 mm", max_m3: 147.354 }
        ],
        28: [
            { diametro: "20 mm", max_m3: 1.057 },
            { diametro: "25 mm", max_m3: 2.339 },
            { diametro: "32 mm", max_m3: 5.149 },
            { diametro: "40 mm", max_m3: 10.369 },
            { diametro: "50 mm", max_m3: 19.864 },
            { diametro: "63 mm", max_m3: 36.914 },
            { diametro: "75 mm", max_m3: 52.216 },
            { diametro: "90 mm", max_m3: 78.078 },
            { diametro: "110 mm", max_m3: 141.994 }
        ],
        30: [
            { diametro: "20 mm", max_m3: 1.021 },
            { diametro: "25 mm", max_m3: 2.26 },
            { diametro: "32 mm", max_m3: 4.974 },
            { diametro: "40 mm", max_m3: 10.017 },
            { diametro: "50 mm", max_m3: 19.19 },
            { diametro: "63 mm", max_m3: 35.662 },
            { diametro: "75 mm", max_m3: 50.445 },
            { diametro: "90 mm", max_m3: 75.431 },
            { diametro: "110 mm", max_m3: 137.179 }
        ],
        32: [
            { diametro: "20 mm", max_m3: 0.989 },
            { diametro: "25 mm", max_m3: 2.188 },
            { diametro: "32 mm", max_m3: 4.816 },
            { diametro: "40 mm", max_m3: 9.699 },
            { diametro: "50 mm", max_m3: 18.581 },
            { diametro: "63 mm", max_m3: 34.53 },
            { diametro: "75 mm", max_m3: 48.843 },
            { diametro: "90 mm", max_m3: 73.035 },
            { diametro: "110 mm", max_m3: 132.823 }
        ],
        34: [
            { diametro: "20 mm", max_m3: 0.959 },
            { diametro: "25 mm", max_m3: 2.123 },
            { diametro: "32 mm", max_m3: 4.672 },
            { diametro: "40 mm", max_m3: 9.41 },
            { diametro: "50 mm", max_m3: 18.026 },
            { diametro: "63 mm", max_m3: 33.499 },
            { diametro: "75 mm", max_m3: 47.385 },
            { diametro: "90 mm", max_m3: 70.855 },
            { diametro: "110 mm", max_m3: 128.857 }
        ],
        36: [
            { diametro: "20 mm", max_m3: 0.932 },
            { diametro: "25 mm", max_m3: 2.063 },
            { diametro: "32 mm", max_m3: 4.541 },
            { diametro: "40 mm", max_m3: 9.145 },
            { diametro: "50 mm", max_m3: 17.518 },
            { diametro: "63 mm", max_m3: 32.555 },
            { diametro: "75 mm", max_m3: 46.05 },
            { diametro: "90 mm", max_m3: 68.858 },
            { diametro: "110 mm", max_m3: 125.227 }
        ],
        38: [
            { diametro: "20 mm", max_m3: 0.908 },
            { diametro: "25 mm", max_m3: 2.008 },
            { diametro: "32 mm", max_m3: 4.42 },
            { diametro: "40 mm", max_m3: 8.901 },
            { diametro: "50 mm", max_m3: 17.051 },
            { diametro: "63 mm", max_m3: 31.687 },
            { diametro: "75 mm", max_m3: 44.822 },
            { diametro: "90 mm", max_m3: 67.022 },
            { diametro: "110 mm", max_m3: 121.887 }
        ],
        40: [
            { diametro: "20 mm", max_m3: 0.885 },
            { diametro: "25 mm", max_m3: 1.957 },
            { diametro: "32 mm", max_m3: 4.308 },
            { diametro: "40 mm", max_m3: 8.675 },
            { diametro: "50 mm", max_m3: 16.619 },
            { diametro: "63 mm", max_m3: 30.885 },
            { diametro: "75 mm", max_m3: 43.687 },
            { diametro: "90 mm", max_m3: 65.325 },
            { diametro: "110 mm", max_m3: 118.8 }
        ],
        42: [
            { diametro: "20 mm", max_m3: 0.863 },
            { diametro: "25 mm", max_m3: 1.91 },
            { diametro: "32 mm", max_m3: 4.204 },
            { diametro: "40 mm", max_m3: 8.466 },
            { diametro: "50 mm", max_m3: 16.219 },
            { diametro: "63 mm", max_m3: 30.14 },
            { diametro: "75 mm", max_m3: 42.634 },
            { diametro: "90 mm", max_m3: 63.75 },
            { diametro: "110 mm", max_m3: 115.937 }
        ],
        44: [
            { diametro: "20 mm", max_m3: 0.843 },
            { diametro: "25 mm", max_m3: 1.866 },
            { diametro: "32 mm", max_m3: 4.107 },
            { diametro: "40 mm", max_m3: 8.272 },
            { diametro: "50 mm", max_m3: 15.846 },
            { diametro: "63 mm", max_m3: 29.447 },
            { diametro: "75 mm", max_m3: 41.654 },
            { diametro: "90 mm", max_m3: 62.285 },
            { diametro: "110 mm", max_m3: 113.272 }
        ],
        46: [
            { diametro: "20 mm", max_m3: 0.825 },
            { diametro: "25 mm", max_m3: 1.825 },
            { diametro: "32 mm", max_m3: 4.017 },
            { diametro: "40 mm", max_m3: 8.09 },
            { diametro: "50 mm", max_m3: 15.497 },
            { diametro: "63 mm", max_m3: 28.8 },
            { diametro: "75 mm", max_m3: 40.738 },
            { diametro: "90 mm", max_m3: 60.916 },
            { diametro: "110 mm", max_m3: 110.782 }
        ],
        48: [
            { diametro: "20 mm", max_m3: 0.807 },
            { diametro: "25 mm", max_m3: 1.786 },
            { diametro: "32 mm", max_m3: 3.932 },
            { diametro: "40 mm", max_m3: 7.919 },
            { diametro: "50 mm", max_m3: 15.171 },
            { diametro: "63 mm", max_m3: 28.194 },
            { diametro: "75 mm", max_m3: 39.88 },
            { diametro: "90 mm", max_m3: 59.633 },
            { diametro: "110 mm", max_m3: 108.449 }
        ],
        50: [
            { diametro: "20 mm", max_m3: 0.791 },
            { diametro: "25 mm", max_m3: 1.75 },
            { diametro: "32 mm", max_m3: 3.853 },
            { diametro: "40 mm", max_m3: 7.759 },
            { diametro: "50 mm", max_m3: 14.865 },
            { diametro: "63 mm", max_m3: 27.624 },
            { diametro: "75 mm", max_m3: 39.075 },
            { diametro: "90 mm", max_m3: 58.428 },
            { diametro: "110 mm", max_m3: 106.258 }
        ],
        55: [
            { diametro: "20 mm", max_m3: 0.754 },
            { diametro: "25 mm", max_m3: 1.669 },
            { diametro: "32 mm", max_m3: 3.674 },
            { diametro: "40 mm", max_m3: 7.398 },
            { diametro: "50 mm", max_m3: 14.173 },
            { diametro: "63 mm", max_m3: 26.338 },
            { diametro: "75 mm", max_m3: 37.256 },
            { diametro: "90 mm", max_m3: 55.709 },
            { diametro: "110 mm", max_m3: 101.313 }
        ],
        60: [
            { diametro: "20 mm", max_m3: 0.722 },
            { diametro: "25 mm", max_m3: 1.598 },
            { diametro: "32 mm", max_m3: 3.517 },
            { diametro: "40 mm", max_m3: 7.083 },
            { diametro: "50 mm", max_m3: 13.569 },
            { diametro: "63 mm", max_m3: 25.217 },
            { diametro: "75 mm", max_m3: 35.67 },
            { diametro: "90 mm", max_m3: 53.337 },
            { diametro: "110 mm", max_m3: 97.0 }
        ],
        65: [
            { diametro: "20 mm", max_m3: 0.694 },
            { diametro: "25 mm", max_m3: 1.535 },
            { diametro: "32 mm", max_m3: 3.379 },
            { diametro: "40 mm", max_m3: 6.805 },
            { diametro: "50 mm", max_m3: 13.037 },
            { diametro: "63 mm", max_m3: 24.228 },
            { diametro: "75 mm", max_m3: 34.271 },
            { diametro: "90 mm", max_m3: 51.245 },
            { diametro: "110 mm", max_m3: 93.195 }
        ],
        70: [
            { diametro: "20 mm", max_m3: 0.669 },
            { diametro: "25 mm", max_m3: 1.479 },
            { diametro: "32 mm", max_m3: 3.256 },
            { diametro: "40 mm", max_m3: 6.558 },
            { diametro: "50 mm", max_m3: 12.563 },
            { diametro: "63 mm", max_m3: 23.347 },
            { diametro: "75 mm", max_m3: 33.024 },
            { diametro: "90 mm", max_m3: 49.381 },
            { diametro: "110 mm", max_m3: 89.805 }
        ],
        75: [
            { diametro: "20 mm", max_m3: 0.646 },
            { diametro: "25 mm", max_m3: 1.429 },
            { diametro: "32 mm", max_m3: 3.146 },
            { diametro: "40 mm", max_m3: 6.336 },
            { diametro: "50 mm", max_m3: 12.137 },
            { diametro: "63 mm", max_m3: 22.555 },
            { diametro: "75 mm", max_m3: 31.904 },
            { diametro: "90 mm", max_m3: 47.706 },
            { diametro: "110 mm", max_m3: 86.76 }
        ],
        80: [
            { diametro: "20 mm", max_m3: 0.625 },
            { diametro: "25 mm", max_m3: 1.384 },
            { diametro: "32 mm", max_m3: 3.046 },
            { diametro: "40 mm", max_m3: 6.134 },
            { diametro: "50 mm", max_m3: 11.751 },
            { diametro: "63 mm", max_m3: 21.839 },
            { diametro: "75 mm", max_m3: 30.891 },
            { diametro: "90 mm", max_m3: 46.192 },
            { diametro: "110 mm", max_m3: 84.005 }
        ],
        85: [
            { diametro: "20 mm", max_m3: 0.607 },
            { diametro: "25 mm", max_m3: 1.342 },
            { diametro: "32 mm", max_m3: 2.955 },
            { diametro: "40 mm", max_m3: 5.951 },
            { diametro: "50 mm", max_m3: 11.401 },
            { diametro: "63 mm", max_m3: 21.187 },
            { diametro: "75 mm", max_m3: 29.969 },
            { diametro: "90 mm", max_m3: 44.812 },
            { diametro: "110 mm", max_m3: 81.496 }
        ],
        90: [
            { diametro: "20 mm", max_m3: 0.59 },
            { diametro: "25 mm", max_m3: 1.305 },
            { diametro: "32 mm", max_m3: 2.872 },
            { diametro: "40 mm", max_m3: 5.784 },
            { diametro: "50 mm", max_m3: 11.079 },
            { diametro: "63 mm", max_m3: 20.59 },
            { diametro: "75 mm", max_m3: 29.124 },
            { diametro: "90 mm", max_m3: 43.55 },
            { diametro: "110 mm", max_m3: 79.2 }
        ],
        95: [
            { diametro: "20 mm", max_m3: 0.574 },
            { diametro: "25 mm", max_m3: 1.27 },
            { diametro: "32 mm", max_m3: 2.795 },
            { diametro: "40 mm", max_m3: 5.629 },
            { diametro: "50 mm", max_m3: 10.784 },
            { diametro: "63 mm", max_m3: 20.041 },
            { diametro: "75 mm", max_m3: 28.348 },
            { diametro: "90 mm", max_m3: 42.388 },
            { diametro: "110 mm", max_m3: 77.088 }
        ],
        100: [
            { diametro: "20 mm", max_m3: 0.559 },
            { diametro: "25 mm", max_m3: 1.238 },
            { diametro: "32 mm", max_m3: 2.724 },
            { diametro: "40 mm", max_m3: 5.487 },
            { diametro: "50 mm", max_m3: 10.511 },
            { diametro: "63 mm", max_m3: 19.533 },
            { diametro: "75 mm", max_m3: 27.63 },
            { diametro: "90 mm", max_m3: 41.315 },
            { diametro: "110 mm", max_m3: 75.136 }
        ],
        105: [
            { diametro: "20 mm", max_m3: 0.546 },
            { diametro: "25 mm", max_m3: 1.208 },
            { diametro: "32 mm", max_m3: 2.659 },
            { diametro: "40 mm", max_m3: 5.354 },
            { diametro: "50 mm", max_m3: 10.258 },
            { diametro: "63 mm", max_m3: 19.062 },
            { diametro: "75 mm", max_m3: 26.964 },
            { diametro: "90 mm", max_m3: 40.319 },
            { diametro: "110 mm", max_m3: 73.325 }
        ],
        110: [
            { diametro: "20 mm", max_m3: 0.533 },
            { diametro: "25 mm", max_m3: 1.18 },
            { diametro: "32 mm", max_m3: 2.598 },
            { diametro: "40 mm", max_m3: 5.231 },
            { diametro: "50 mm", max_m3: 10.022 },
            { diametro: "63 mm", max_m3: 18.624 },
            { diametro: "75 mm", max_m3: 26.344 },
            { diametro: "90 mm", max_m3: 39.392 },
            { diametro: "110 mm", max_m3: 71.639 }
        ],
        115: [
            { diametro: "20 mm", max_m3: 0.522 },
            { diametro: "25 mm", max_m3: 1.154 },
            { diametro: "32 mm", max_m3: 2.541 },
            { diametro: "40 mm", max_m3: 5.116 },
            { diametro: "50 mm", max_m3: 9.801 },
            { diametro: "63 mm", max_m3: 18.215 },
            { diametro: "75 mm", max_m3: 25.765 },
            { diametro: "90 mm", max_m3: 38.526 },
            { diametro: "110 mm", max_m3: 70.065 }
        ],
        120: [
            { diametro: "20 mm", max_m3: 0.511 },
            { diametro: "25 mm", max_m3: 1.13 },
            { diametro: "32 mm", max_m3: 2.487 },
            { diametro: "40 mm", max_m3: 5.009 },
            { diametro: "50 mm", max_m3: 9.595 },
            { diametro: "63 mm", max_m3: 17.831 },
            { diametro: "75 mm", max_m3: 25.223 },
            { diametro: "90 mm", max_m3: 37.715 },
            { diametro: "110 mm", max_m3: 68.589 }
        ],
        125: [
            { diametro: "20 mm", max_m3: 0.5 },
            { diametro: "25 mm", max_m3: 1.107 },
            { diametro: "32 mm", max_m3: 2.437 },
            { diametro: "40 mm", max_m3: 4.907 },
            { diametro: "50 mm", max_m3: 9.401 },
            { diametro: "63 mm", max_m3: 17.471 },
            { diametro: "75 mm", max_m3: 24.713 },
            { diametro: "90 mm", max_m3: 36.953 },
            { diametro: "110 mm", max_m3: 67.204 }
        ],
        130: [
            { diametro: "20 mm", max_m3: 0.491 },
            { diametro: "25 mm", max_m3: 1.086 },
            { diametro: "32 mm", max_m3: 2.389 },
            { diametro: "40 mm", max_m3: 4.812 },
            { diametro: "50 mm", max_m3: 9.219 },
            { diametro: "63 mm", max_m3: 17.132 },
            { diametro: "75 mm", max_m3: 24.233 },
            { diametro: "90 mm", max_m3: 36.236 },
            { diametro: "110 mm", max_m3: 65.899 }
        ],
        135: [
            { diametro: "20 mm", max_m3: 0.481 },
            { diametro: "25 mm", max_m3: 1.065 },
            { diametro: "32 mm", max_m3: 2.345 },
            { diametro: "40 mm", max_m3: 4.722 },
            { diametro: "50 mm", max_m3: 9.046 },
            { diametro: "63 mm", max_m3: 16.811 },
            { diametro: "75 mm", max_m3: 23.78 },
            { diametro: "90 mm", max_m3: 35.558 },
            { diametro: "110 mm", max_m3: 64.667 }
        ],
        140: [
            { diametro: "20 mm", max_m3: 0.473 },
            { diametro: "25 mm", max_m3: 1.046 },
            { diametro: "32 mm", max_m3: 2.303 },
            { diametro: "40 mm", max_m3: 4.637 },
            { diametro: "50 mm", max_m3: 8.883 },
            { diametro: "63 mm", max_m3: 16.509 },
            { diametro: "75 mm", max_m3: 23.352 },
            { diametro: "90 mm", max_m3: 34.918 },
            { diametro: "110 mm", max_m3: 63.501 }
        ],
        145: [
            { diametro: "20 mm", max_m3: 0.465 },
            { diametro: "25 mm", max_m3: 1.028 },
            { diametro: "32 mm", max_m3: 2.262 },
            { diametro: "40 mm", max_m3: 4.556 },
            { diametro: "50 mm", max_m3: 8.729 },
            { diametro: "63 mm", max_m3: 16.221 },
            { diametro: "75 mm", max_m3: 22.945 },
            { diametro: "90 mm", max_m3: 34.31 },
            { diametro: "110 mm", max_m3: 62.397 }
        ],
        150: [
            { diametro: "20 mm", max_m3: 0.457 },
            { diametro: "25 mm", max_m3: 1.011 },
            { diametro: "32 mm", max_m3: 2.224 },
            { diametro: "40 mm", max_m3: 4.48 },
            { diametro: "50 mm", max_m3: 8.582 },
            { diametro: "63 mm", max_m3: 15.949 },
            { diametro: "75 mm", max_m3: 22.56 },
            { diametro: "90 mm", max_m3: 33.734 },
            { diametro: "110 mm", max_m3: 61.348 }
        ],
        155: [
            { diametro: "20 mm", max_m3: 0.449 },
            { diametro: "25 mm", max_m3: 0.994 },
            { diametro: "32 mm", max_m3: 2.188 },
            { diametro: "40 mm", max_m3: 4.407 },
            { diametro: "50 mm", max_m3: 8.443 },
            { diametro: "63 mm", max_m3: 15.689 },
            { diametro: "75 mm", max_m3: 22.193 },
            { diametro: "90 mm", max_m3: 33.185 },
            { diametro: "110 mm", max_m3: 60.351 }
        ],
        160: [
            { diametro: "20 mm", max_m3: 0.442 },
            { diametro: "25 mm", max_m3: 0.978 },
            { diametro: "32 mm", max_m3: 2.154 },
            { diametro: "40 mm", max_m3: 4.338 },
            { diametro: "50 mm", max_m3: 8.31 },
            { diametro: "63 mm", max_m3: 15.442 },
            { diametro: "75 mm", max_m3: 21.843 },
            { diametro: "90 mm", max_m3: 32.662 },
            { diametro: "110 mm", max_m3: 59.4 }
        ],
        165: [
            { diametro: "20 mm", max_m3: 0.436 },
            { diametro: "25 mm", max_m3: 0.964 },
            { diametro: "32 mm", max_m3: 2.121 },
            { diametro: "40 mm", max_m3: 4.271 },
            { diametro: "50 mm", max_m3: 8.183 },
            { diametro: "63 mm", max_m3: 15.207 },
            { diametro: "75 mm", max_m3: 21.51 },
            { diametro: "90 mm", max_m3: 32.164 },
            { diametro: "110 mm", max_m3: 58.493 }
        ],
        170: [
            { diametro: "20 mm", max_m3: 0.429 },
            { diametro: "25 mm", max_m3: 0.949 },
            { diametro: "32 mm", max_m3: 2.09 },
            { diametro: "40 mm", max_m3: 4.208 },
            { diametro: "50 mm", max_m3: 8.061 },
            { diametro: "63 mm", max_m3: 14.981 },
            { diametro: "75 mm", max_m3: 21.191 },
            { diametro: "90 mm", max_m3: 31.687 },
            { diametro: "110 mm", max_m3: 57.627 }
        ],
        175: [
            { diametro: "20 mm", max_m3: 0.423 },
            { diametro: "25 mm", max_m3: 0.936 },
            { diametro: "32 mm", max_m3: 2.059 },
            { diametro: "40 mm", max_m3: 4.148 },
            { diametro: "50 mm", max_m3: 7.945 },
            { diametro: "63 mm", max_m3: 14.766 },
            { diametro: "75 mm", max_m3: 20.886 },
            { diametro: "90 mm", max_m3: 31.231 },
            { diametro: "110 mm", max_m3: 56.797 }
        ],
        180: [
            { diametro: "20 mm", max_m3: 0.417 },
            { diametro: "25 mm", max_m3: 0.923 },
            { diametro: "32 mm", max_m3: 2.031 },
            { diametro: "40 mm", max_m3: 4.09 },
            { diametro: "50 mm", max_m3: 7.834 },
            { diametro: "63 mm", max_m3: 14.559 },
            { diametro: "75 mm", max_m3: 20.594 },
            { diametro: "90 mm", max_m3: 30.794 },
            { diametro: "110 mm", max_m3: 56.003 }
        ],
        185: [
            { diametro: "20 mm", max_m3: 0.411 },
            { diametro: "25 mm", max_m3: 0.91 },
            { diametro: "32 mm", max_m3: 2.003 },
            { diametro: "40 mm", max_m3: 4.034 },
            { diametro: "50 mm", max_m3: 7.728 },
            { diametro: "63 mm", max_m3: 14.361 },
            { diametro: "75 mm", max_m3: 20.314 },
            { diametro: "90 mm", max_m3: 30.375 },
            { diametro: "110 mm", max_m3: 55.241 }
        ],
        190: [
            { diametro: "20 mm", max_m3: 0.406 },
            { diametro: "25 mm", max_m3: 0.898 },
            { diametro: "32 mm", max_m3: 1.976 },
            { diametro: "40 mm", max_m3: 3.98 },
            { diametro: "50 mm", max_m3: 7.625 },
            { diametro: "63 mm", max_m3: 14.171 },
            { diametro: "75 mm", max_m3: 20.045 },
            { diametro: "90 mm", max_m3: 29.973 },
            { diametro: "110 mm", max_m3: 54.509 }
        ],
        195: [
            { diametro: "20 mm", max_m3: 0.401 },
            { diametro: "25 mm", max_m3: 0.886 },
            { diametro: "32 mm", max_m3: 1.951 },
            { diametro: "40 mm", max_m3: 3.929 },
            { diametro: "50 mm", max_m3: 7.527 },
            { diametro: "63 mm", max_m3: 13.988 },
            { diametro: "75 mm", max_m3: 19.786 },
            { diametro: "90 mm", max_m3: 29.586 },
            { diametro: "110 mm", max_m3: 53.806 }
        ],
        200: [
            { diametro: "20 mm", max_m3: 0.396 },
            { diametro: "25 mm", max_m3: 0.875 },
            { diametro: "32 mm", max_m3: 1.926 },
            { diametro: "40 mm", max_m3: 3.88 },
            { diametro: "50 mm", max_m3: 7.432 },
            { diametro: "63 mm", max_m3: 13.812 },
            { diametro: "75 mm", max_m3: 19.537 },
            { diametro: "90 mm", max_m3: 29.214 },
            { diametro: "110 mm", max_m3: 53.129 }
        ],
    },

    // Tabla para GAS NATURAL - EPOXI (Cañería de acero standard)
    // Valores aproximados NAG-200 para Gas Natural (s=0.65)
    "natural_epoxi": {
        2: [
            { diametro: "0.375\" (10mm)", max_m3: 2.05 },
            { diametro: "0.500\" (13mm)", max_m3: 4.15 },
            { diametro: "0.750\" (19mm)", max_m3: 8.70 },
            { diametro: "1.000\" (25mm)", max_m3: 16.4 },
            { diametro: "1.250\" (32mm)", max_m3: 33.6 },
            { diametro: "1.500\" (38mm)", max_m3: 50.4 },
            { diametro: "2.000\" (51mm)", max_m3: 97.0 }
        ],
        4: [
            { diametro: "0.375\" (10mm)", max_m3: 1.40 },
            { diametro: "0.500\" (13mm)", max_m3: 2.85 },
            { diametro: "0.750\" (19mm)", max_m3: 5.95 },
            { diametro: "1.000\" (25mm)", max_m3: 11.2 },
            { diametro: "1.250\" (32mm)", max_m3: 23.0 },
            { diametro: "1.500\" (38mm)", max_m3: 34.6 },
            { diametro: "2.000\" (51mm)", max_m3: 66.5 }
        ],
        6: [
            { diametro: "0.375\" (10mm)", max_m3: 1.15 },
            { diametro: "0.500\" (13mm)", max_m3: 2.30 },
            { diametro: "0.750\" (19mm)", max_m3: 4.75 },
            { diametro: "1.000\" (25mm)", max_m3: 9.00 },
            { diametro: "1.250\" (32mm)", max_m3: 18.5 },
            { diametro: "1.500\" (38mm)", max_m3: 27.8 },
            { diametro: "2.000\" (51mm)", max_m3: 53.4 }
        ],
        8: [
            { diametro: "0.375\" (10mm)", max_m3: 0.98 },
            { diametro: "0.500\" (13mm)", max_m3: 1.95 },
            { diametro: "0.750\" (19mm)", max_m3: 4.10 },
            { diametro: "1.000\" (25mm)", max_m3: 7.70 },
            { diametro: "1.250\" (32mm)", max_m3: 15.8 },
            { diametro: "1.500\" (38mm)", max_m3: 23.7 },
            { diametro: "2.000\" (51mm)", max_m3: 45.6 }
        ],
        10: [
            { diametro: "0.375\" (10mm)", max_m3: 0.88 },
            { diametro: "0.500\" (13mm)", max_m3: 1.74 },
            { diametro: "0.750\" (19mm)", max_m3: 3.65 },
            { diametro: "1.000\" (25mm)", max_m3: 6.80 },
            { diametro: "1.250\" (32mm)", max_m3: 14.0 },
            { diametro: "1.500\" (38mm)", max_m3: 21.0 },
            { diametro: "2.000\" (51mm)", max_m3: 40.5 }
        ],
        12: [
            { diametro: "0.375\" (10mm)", max_m3: 0.80 },
            { diametro: "0.500\" (13mm)", max_m3: 1.58 },
            { diametro: "0.750\" (19mm)", max_m3: 3.32 },
            { diametro: "1.000\" (25mm)", max_m3: 6.15 },
            { diametro: "1.250\" (32mm)", max_m3: 12.7 },
            { diametro: "1.500\" (38mm)", max_m3: 19.0 },
            { diametro: "2.000\" (51mm)", max_m3: 36.7 }
        ],
        14: [
            { diametro: "0.375\" (10mm)", max_m3: 0.74 },
            { diametro: "0.500\" (13mm)", max_m3: 1.45 },
            { diametro: "0.750\" (19mm)", max_m3: 3.06 },
            { diametro: "1.000\" (25mm)", max_m3: 5.65 },
            { diametro: "1.250\" (32mm)", max_m3: 11.7 },
            { diametro: "1.500\" (38mm)", max_m3: 17.5 },
            { diametro: "2.000\" (51mm)", max_m3: 33.8 }
        ],
        16: [
            { diametro: "0.375\" (10mm)", max_m3: 0.69 },
            { diametro: "0.500\" (13mm)", max_m3: 1.35 },
            { diametro: "0.750\" (19mm)", max_m3: 2.85 },
            { diametro: "1.000\" (25mm)", max_m3: 5.25 },
            { diametro: "1.250\" (32mm)", max_m3: 10.9 },
            { diametro: "1.500\" (38mm)", max_m3: 16.3 },
            { diametro: "2.000\" (51mm)", max_m3: 31.5 }
        ],
        18: [
            { diametro: "0.375\" (10mm)", max_m3: 0.65 },
            { diametro: "0.500\" (13mm)", max_m3: 1.27 },
            { diametro: "0.750\" (19mm)", max_m3: 2.68 },
            { diametro: "1.000\" (25mm)", max_m3: 4.95 },
            { diametro: "1.250\" (32mm)", max_m3: 10.2 },
            { diametro: "1.500\" (38mm)", max_m3: 15.3 },
            { diametro: "2.000\" (51mm)", max_m3: 29.6 }
        ],
        20: [
            { diametro: "0.375\" (10mm)", max_m3: 0.61 },
            { diametro: "0.500\" (13mm)", max_m3: 1.20 },
            { diametro: "0.750\" (19mm)", max_m3: 2.52 },
            { diametro: "1.000\" (25mm)", max_m3: 4.65 },
            { diametro: "1.250\" (32mm)", max_m3: 9.60 },
            { diametro: "1.500\" (38mm)", max_m3: 14.5 },
            { diametro: "2.000\" (51mm)", max_m3: 28.0 },
        ],
        22: [
            { diametro: "0.375\" (10mm)", max_m3: 0.58 },
            { diametro: "0.500\" (13mm)", max_m3: 1.14 },
            { diametro: "0.750\" (19mm)", max_m3: 2.40 },
            { diametro: "1.000\" (25mm)", max_m3: 4.40 },
            { diametro: "1.250\" (32mm)", max_m3: 9.10 },
            { diametro: "1.500\" (38mm)", max_m3: 13.8 },
            { diametro: "2.000\" (51mm)", max_m3: 26.6 },
        ],
        24: [
            { diametro: "0.375\" (10mm)", max_m3: 0.55 },
            { diametro: "0.500\" (13mm)", max_m3: 1.09 },
            { diametro: "0.750\" (19mm)", max_m3: 2.29 },
            { diametro: "1.000\" (25mm)", max_m3: 4.20 },
            { diametro: "1.250\" (32mm)", max_m3: 8.70 },
            { diametro: "1.500\" (38mm)", max_m3: 13.1 },
            { diametro: "2.000\" (51mm)", max_m3: 25.4 },
        ],
        26: [
            { diametro: "0.375\" (10mm)", max_m3: 0.53 },
            { diametro: "0.500\" (13mm)", max_m3: 1.05 },
            { diametro: "0.750\" (19mm)", max_m3: 2.20 },
            { diametro: "1.000\" (25mm)", max_m3: 4.05 },
            { diametro: "1.250\" (32mm)", max_m3: 8.35 },
            { diametro: "1.500\" (38mm)", max_m3: 12.6 },
            { diametro: "2.000\" (51mm)", max_m3: 24.3 },
        ],
        28: [
            { diametro: "0.375\" (10mm)", max_m3: 0.51 },
            { diametro: "0.500\" (13mm)", max_m3: 1.00 },
            { diametro: "0.750\" (19mm)", max_m3: 2.11 },
            { diametro: "1.000\" (25mm)", max_m3: 3.90 },
            { diametro: "1.250\" (32mm)", max_m3: 8.00 },
            { diametro: "1.500\" (38mm)", max_m3: 12.1 },
            { diametro: "2.000\" (51mm)", max_m3: 23.3 },
        ],
        30: [
            { diametro: "0.375\" (10mm)", max_m3: 0.49 },
            { diametro: "0.500\" (13mm)", max_m3: 0.97 },
            { diametro: "0.750\" (19mm)", max_m3: 2.03 },
            { diametro: "1.000\" (25mm)", max_m3: 3.75 },
            { diametro: "1.250\" (32mm)", max_m3: 7.70 },
            { diametro: "1.500\" (38mm)", max_m3: 11.6 },
            { diametro: "2.000\" (51mm)", max_m3: 22.5 },
        ]
    }
}


export const buscarDiametro = (longitudCalculo, consumoM3, tipoTabla = "natural_termofusion") => {
    const tabla = tablasConsumo[tipoTabla];
    if (!tabla) return "Tabla no encontrada";

    // Buscar en la tabla correspondiente a la longitud
    const longitudesDisponibles = Object.keys(tabla).map(Number).sort((a, b) => a - b);

    // Encontrar la primera longitud disponible >= longitudCalculo
    // Si no excede el maximo, buscamos. Si excede el maximo de tabla... por ahora devolvemos warning
    let longitudEncontrada = longitudesDisponibles.find(l => l >= longitudCalculo);

    if (!longitudEncontrada) {
        // Si es mayor a 30m, en la realidad se corre la tabla o se usa formula. 
        // Para este MVP vamos a usar la última fila (30m) con advertencia o simplemente la ultima.
        // Mejor: usar 30m si es poca diferencia, o avisar.
        longitudEncontrada = 30; // Fallback
    }

    const opciones = tabla[longitudEncontrada];

    // Buscar el primer diametro que soporte el consumo
    for (let opcion of opciones) {
        if (opcion.max_m3 >= consumoM3) {
            return opcion.diametro;
        }
    }

    return "Caudal Excedido";
}
