export const metadata = { title: "HELIOGRID — Presale" };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, background: "#050915" }}>{children}</body>
    </html>
  );
}
