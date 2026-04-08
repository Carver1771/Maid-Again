import './globals.css';

export const metadata = {
  title: 'Maid Again - Bridesmaid Dress Marketplace',
  description: 'Buy and sell pre-loved bridesmaid dresses. Save money, reduce waste, look stunning.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
