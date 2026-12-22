export default function MobileIcon({ size = 32}: { size?: number }){
    return(
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <rect x="6" y="2" width="12" height="20" rx="2" ry="2"/>
  <line x1="11" y1="18" x2="13" y2="18"/>
</svg>
    )
}