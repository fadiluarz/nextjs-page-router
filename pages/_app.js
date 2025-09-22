import Footer from "@/components/Footer";
import Header from "@/components/Header";
import MainHeader from "@/components/MainHeader";
import SecondaryHeader from '@/components/SecondaryHeader'
import ReduxProvider from "@/redux/ReduxProvider";
import "@/styles/globals.css";
import { ClerkProvider } from "@clerk/nextjs";

export default function App({ Component, pageProps }) {
  return (
    <>
      <ReduxProvider>
        <ClerkProvider>
          <Header />
          <MainHeader />
          <SecondaryHeader/>
          <Component {...pageProps} />
          <Footer />
        </ClerkProvider>
      </ReduxProvider>
    </>
  );
}
