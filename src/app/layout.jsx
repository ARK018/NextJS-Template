import "../styles.css";
import { ClientLayout } from "#/components/ClientLayout";

export const metadata = {
  title: "Cyra Labs",
  description: "Cyra Labs Platform",
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-surface-1 text-ink-1 font-sans antialiased overflow-x-hidden wrap-anywhere">
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
