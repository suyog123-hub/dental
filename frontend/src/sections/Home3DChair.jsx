const MODEL_ID = '530cba77805646b18e614877f02db4e6'

const EMBED_SRC =
  `https://sketchfab.com/models/${MODEL_ID}/embed` +
  '?autospin=0.2&autostart=1&preload=1&ui_theme=dark&ui_infos=0'

/**
 * Interactive 3D dental chair (Sketchfab embed).
 * Rendered on the home page only.
 */
export default function Home3DChair() {
  return (
    <section aria-label="3D dental chair">
      <div className="container">
        <div className="row justify-content-center text-center mb-4">
          <div className="col-lg-8">
            <div className="subtitle s2 mb-3 wow fadeInUp">Interactive 3D</div>
            <h2 className="wow fadeInUp" data-wow-delay=".1s">
              Meet our dental chair <span className="id-color">up close</span>
            </h2>
            <p className="wow fadeInUp" data-wow-delay=".2s">
              Explore a real 3D model right in your browser - drag to orbit, scroll to zoom and
              get a feel for the space before you visit.
            </p>
          </div>
        </div>
        <div className="row">
          <div className="col-lg-12">
            <div className="clinic-3d-frame wow fadeInUp" data-wow-delay=".15s">
              <iframe
                title="Dental chair - interactive 3D model"
                src={EMBED_SRC}
                loading="lazy"
                allow="autoplay; fullscreen; xr-spatial-tracking"
                allowFullScreen
              />
            </div>
            <p className="clinic-3d-caption">
              3D model of a dental chair via Sketchfab
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
