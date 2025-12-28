import Header from '@/components/Header';
import ThemeProvider from '../theme-provider';
import Footer from '@/components/Footer';

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ThemeProvider>
        <Header />
        <div className="min-h-[calc(100vh-367px)]">{children}</div>
        <Footer />
    </ThemeProvider>
  );
}


