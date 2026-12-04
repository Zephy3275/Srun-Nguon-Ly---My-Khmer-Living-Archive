// LUXURY mode, on the login and sign-up pages: the night-gate painting (the
// still first frame of the gate clip) fills the window behind the form, with a
// navy shading so the form and heading stay readable, and a very slow zoom
// (30s in, 30s out; none under reduced motion). After a successful log in or
// sign up, GateIntro plays the gate clip starting from this same picture.
// It is a fixed layer behind the page (the night sky is hidden under it), and
// decoration only: no text, nothing to click. The looks are in globals.css.

export default function GateBackdrop() {
  return <div className="lux-gate-backdrop" aria-hidden="true" />;
}
