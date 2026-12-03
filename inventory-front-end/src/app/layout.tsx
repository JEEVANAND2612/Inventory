// import { Providers } from "@/components/provider";
import Script from "next/script";
// import ReduxProvider from "@/redux/ReduxProvider";

// export default function RootLayout({
//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   return (
//     <html lang="en" suppressHydrationWarning>
      <head>
        {process.env.NODE_ENV === "development" && (
          <Script
            src="//unpkg.com/react-grab/dist/index.global.js"
            crossOrigin="anonymous"
            strategy="beforeInteractive"
            data-options={JSON.stringify(
              { activationKey: "Meta+g" }
            )}
          />
        )}
      </head>
//       <body suppressHydrationWarning>
//         <Providers>
//           <ReduxProvider>
//             {children}
//           </ReduxProvider>
//         </Providers>
//       </body>
//     </html>
//   );
// }

import { Providers } from "@/components/provider";
import ReduxProvider from "@/redux/ReduxProvider";
import ComponentInspector from "@/components/dev/ComponentInspector";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <Providers>
          <ReduxProvider>
            {children}
          </ReduxProvider>
        </Providers>

        {process.env.NODE_ENV === "development" && (
          <ComponentInspector />
        )}
      </body>
    </html>
  );
}
