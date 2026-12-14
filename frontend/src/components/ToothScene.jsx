const MODEL_ID = '530cba77805646b18e614877f02db4e6'

const EMBED_SRC =
  `https://sketchfab.com/models/${MODEL_ID}/embed` +
  '?autospin=0.2&autostart=1&preload=1&ui_theme=light&ui_infos=0&transparent=1'

/**
 * The real Sketchfab 3D viewer for the dental chair, framed so the
 * surrounding background matches the top of the home page.
 */
export default function ToothScene() {
  return (
    <div className="chair-viewer wow fadeIn">
      <div className="chair-viewer-frame">
        <iframe
          title="Dental chair - interactive 3D model"
          src={EMBED_SRC}
          loading="lazy"
          allow="autoplay; fullscreen; xr-spatial-tracking"
          allowFullScreen
        />
      </div>
    </div>
  )
}
