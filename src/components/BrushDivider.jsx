import React from 'react';

export default function BrushDivider({
  topClass = 'teknas-paper-bg',
  fillColor = '#0B0B0B',
  flip = false,
}) {
  return (
    <div
      className={`relative z-20 w-full overflow-hidden leading-none select-none pointer-events-none ${topClass}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className={`block w-full h-16 sm:h-20 md:h-24 ${flip ? 'scale-y-[-1]' : ''}`}
      >
        {/* Smooth organic liquid paint drip silhouette */}
        <path
          d="M0,120 L0,46
             C42,46 58,22 86,22
             C114,22 122,64 156,64
             C188,64 198,14 232,14
             C268,14 274,78 310,78
             C344,78 354,32 392,32
             C428,32 436,54 472,54
             C506,54 516,10 554,10
             C592,10 600,86 638,86
             C672,86 680,38 716,38
             C752,38 762,68 796,68
             C828,68 836,16 874,16
             C914,16 920,92 958,92
             C994,92 1002,28 1040,28
             C1076,28 1086,58 1122,58
             C1156,58 1166,18 1204,18
             C1242,18 1250,76 1288,76
             C1322,76 1332,34 1368,34
             C1402,34 1416,52 1440,48
             L1440,120 Z"
          fill={fillColor}
        />

        {/* Subtle organic paint droplets */}
        <circle cx="232" cy="4" r="3.5" fill={fillColor} />
        <circle cx="554" cy="3" r="3" fill={fillColor} />
        <circle cx="874" cy="5" r="4" fill={fillColor} />
        <circle cx="1204" cy="6" r="3" fill={fillColor} />
      </svg>
    </div>
  );
}
