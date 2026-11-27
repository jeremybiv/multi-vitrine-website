export const metadata = { title: "Sites vitrine artisans" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body style={{ margin: 0, fontFamily: "Arial, Helvetica, sans-serif", color: "#14211C" }}>{children}</body>
    </html>
  );
}
