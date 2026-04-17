import '../styles/globals.css';
import Navbar from '../components/Navbar';

export const metadata = {
  title: 'Laundry Order Management',
  description: 'Simple Admin Panel for Laundry Orders',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main className="container">
          {children}
        </main>
      </body>
    </html>
  );
}
