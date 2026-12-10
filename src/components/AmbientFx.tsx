import "./AmbientFx.css";

/**
 * Site-wide decorative layer: drifting glossy charcoal & silver-grey blur blobs.
 * Purely visual: it is aria-hidden and pointer-events
 * are disabled so it never blocks clicks, text selection, or form inputs.
 * Sits above page content but below the sticky header (z 50) and cart drawer (z 90+).
 */
export function AmbientFx() {
  return (
    <div className="ambient-fx" aria-hidden="true">
      <span className="ambient-fx__blob ambient-fx__blob--a" />
      <span className="ambient-fx__blob ambient-fx__blob--b" />
      <span className="ambient-fx__blob ambient-fx__blob--c" />
    </div>
  );
}
