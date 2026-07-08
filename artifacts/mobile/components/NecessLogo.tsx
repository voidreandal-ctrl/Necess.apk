import React from 'react';
import Svg, { G, Path } from 'react-native-svg';

interface NecessLogoProps {
  width?: number;
  height?: number;
  color?: string;
}

export function NecessLogo({
  width = 220,
  height = 170,
  color = '#5F7161',
}: NecessLogoProps) {
  return (
    <Svg
      width={width}
      height={height}
      viewBox="0 0 480.000000 370.000000"
      preserveAspectRatio="xMidYMid meet"
    >
      <G
        transform="translate(0.000000,370.000000) scale(0.100000,-0.100000)"
        fill={color}
        stroke="none"
      >
        <Path d="M1159 3167 c-18 -12 -44 -38 -56 -56 l-23 -34 0 -1266 0 -1266 25
-37 c43 -63 90 -78 248 -78 l136 0 3 623 c3 615 3 622 25 662 36 68 80 99 203
140 l65 22 3 66 3 67 -29 0 c-37 0 -42 12 -42 101 0 115 -14 109 235 109 255
0 245 5 245 -121 0 -81 -5 -89 -51 -89 -18 0 -20 -6 -17 -66 l3 -66 89 -33
c96 -37 143 -73 179 -140 21 -38 22 -53 25 -363 l2 -322 198 -237 c205 -246
245 -283 350 -324 53 -22 74 -23 332 -27 186 -2 287 0 313 8 52 15 104 64 117
108 6 24 10 465 10 1273 l0 1236 -23 44 c-15 27 -38 52 -63 66 -36 21 -52 23
-192 23 -138 0 -161 -3 -229 -25 -142 -48 -254 -143 -322 -274 -70 -136 -71
-149 -71 -674 0 -376 -3 -467 -13 -467 -18 0 -65 51 -213 235 -371 461 -806
988 -864 1045 -120 120 -228 160 -436 160 -120 0 -134 -2 -165 -23z" />
      </G>
    </Svg>
  );
}
