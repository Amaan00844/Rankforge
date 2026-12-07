/**
 * ReactBits-inspired ShinyText: sweeping metallic highlight across text.
 */
export function ShinyText({ text, speed = 4, style = {} }) {
  return (
    <span
      style={{
        display: 'inline-block',
        backgroundImage: 'linear-gradient(120deg, rgba(110,231,183,0.75) 35%, #ffffff 50%, rgba(110,231,183,0.75) 65%)',
        backgroundSize: '220% 100%',
        WebkitBackgroundClip: 'text',
        backgroundClip: 'text',
        color: 'transparent',
        animation: `shimmer ${speed}s linear infinite`,
        ...style,
      }}
    >
      {text}
    </span>
  )
}
