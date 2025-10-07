import './globals.css';

export const metadata = {
  title: 'GRIM - Goods Receiving and Indent Management',
  description: 'Goods Receiving and Indent Management System',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
