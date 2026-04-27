export const metadata = {
  title: "Newsroom Tools Page",
  description: "The tools our desk uses before a reader's photo runs.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ font: "16px/1.6 system-ui, sans-serif" }}>{children}</body>
    </html>
  );
}
