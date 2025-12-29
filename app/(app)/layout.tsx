import Header from '@/components/Header';
import ThemeProvider from '../theme-provider';
import Footer from '@/components/Footer';
import FloatingContact from '@/components/FloatingContact';

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ThemeProvider>
      <Header />
      <div className="min-h-[calc(100vh-568px)]">{children}</div>
      <FloatingContact />
      <Footer />
    </ThemeProvider>
  );
}


