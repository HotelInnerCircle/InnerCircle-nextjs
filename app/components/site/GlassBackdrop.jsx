/** Fixed dark backdrop with three slow colour glows; glass surfaces blur what is behind them. */
export default function GlassBackdrop() {
  return (
    <div aria-hidden="true" className="glass-backdrop">
      <i />
      <i />
      <i />
    </div>
  );
}
