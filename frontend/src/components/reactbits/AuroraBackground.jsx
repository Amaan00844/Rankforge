/**
 * ReactBits-inspired AuroraBackground: smooth animated emerald & violet glow blobs + subtle grid.
 */
export function AuroraBackground() {
  return (
    <div
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
        zIndex: 0,
      }}
    >
      {/* Subtle architectural grid */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `
            linear-gradient(rgba(110,231,183,0.035) 1px, transparent 1px),
            linear-gradient(90deg, rgba(110,231,183,0.035) 1px, transparent 1px)
          `,
          backgroundSize: '56px 56px',
          maskImage: 'radial-gradient(ellipse 80% 70% at 50% 30%, black 40%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 80% 70% at 50% 30%, black 40%, transparent 100%)',
        }}
      />
      {/* Aurora blob 1 (emerald) */}
      <div
        style={{
          position: 'absolute',
          top: '-18%',
          left: '12%',
          width: 560,
          height: 560,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(110,231,183,0.18) 0%, rgba(52,211,153,0.04) 55%, transparent 75%)',
          filter: 'blur(48px)',
          animation: 'auroraFloat1 14s ease-in-out infinite',
        }}
      />
      {/* Aurora blob 2 (purple) */}
      <div
        style={{
          position: 'absolute',
          top: '-10%',
          right: '8%',
          width: 480,
          height: 480,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(167,139,250,0.15) 0%, rgba(167,139,250,0.03) 55%, transparent 75%)',
          filter: 'blur(52px)',
          animation: 'auroraFloat2 17s ease-in-out infinite',
        }}
      />
    </div>
  )
}
