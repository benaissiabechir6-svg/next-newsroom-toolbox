import FaceSeekWidget from "../components/FaceSeekWidget";

const REF = process.env.NEXT_PUBLIC_FACESEEK_REF || "YOURCODE";

export default function Page() {
  return (
    <main style={{ maxWidth: 720, margin: "2rem auto", padding: "0 1rem" }}>
      <h1>Our verification toolbox</h1>
      <p>The tools our desk uses before a reader's photo runs.</p>
      <FaceSeekWidget kind="face" refCode={REF} />
      <p><small>Never name a person from a match alone.</small></p>
    </main>
  );
}
