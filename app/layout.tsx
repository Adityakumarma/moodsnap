import "./globals.css";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-100">
        
        <div className="p-6 max-w-4xl mx-auto">{children}</div>
      </body>
    </html>
  );
}