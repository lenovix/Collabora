import type { AppProps } from "next/app";
import Head from "next/head";
import "../styles/globals.css";

function MyApp({ Component, pageProps }: AppProps) {
  return (
    <>
      <Head>
        {/* Fallback title */}
        <title>Collabora :: Document Explorer</title>
      </Head>
      <Component {...pageProps} />
    </>
  );
}

export default MyApp;
