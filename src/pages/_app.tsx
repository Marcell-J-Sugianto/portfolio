import type { AppProps } from "next/app";
import Head from "next/head";

import { ThemeProvider, useTheme } from "@/theme/ThemeContext";
import "@/styles/globals.css";

function ThemeFavicon() {
  const { theme } = useTheme();

  return (
    <Head>
      <link key="favicon" rel="icon" type="image/svg+xml" href={`/favicon-${theme}.svg`} />
    </Head>
  );
}

export default function App({ Component, pageProps }: AppProps) {
  return (
    <ThemeProvider>
      <ThemeFavicon />
      <Component {...pageProps} />
    </ThemeProvider>
  );
}
