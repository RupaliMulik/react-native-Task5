import React from 'react';
import { StyleSheet } from 'react-native';
import Svg, { Defs, Rect, RadialGradient, Stop } from 'react-native-svg';

const GymBackground = () => {
  return (
    <Svg
      width="100%"
      height="100%"
      style={StyleSheet.absoluteFill}
      viewBox="0 0 390 500"
      preserveAspectRatio="xMidYMid slice"
    >
      <Defs>
        {/* Right-side glow */}
        <RadialGradient
          id="glow"
          cx="20%"
          cy="2%"
          r="70%"
        >
          <Stop offset="0%" stopColor="#DFFF8C" stopOpacity="0.35" />
          <Stop offset="40%" stopColor="#9BCB4A" stopOpacity="0.22" />
          <Stop offset="65%" stopColor="#4E6B1F" stopOpacity="0.12" />
          <Stop offset="100%" stopColor="#000000" stopOpacity="0" />
        </RadialGradient>

        {/* Edge darkening */}
        <RadialGradient
          id="vignette"
          cx="50%"
          cy="5%"
          r="35%"
        >
          <Stop offset="60%" stopColor="#000" stopOpacity="0" />
          <Stop offset="100%" stopColor="#000" stopOpacity="0.45" />
        </RadialGradient>
      </Defs>

      <Rect width="100%" height="100%" fill="#000" />
      <Rect width="100%" height="100%" fill="url(#glow)" />
      <Rect width="100%" height="100%" fill="url(#vignette)" />
    </Svg>
  );
};

export default GymBackground;