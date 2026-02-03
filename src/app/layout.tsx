import type { Metadata } from "next";
import { Auth0Provider } from "@auth0/nextjs-auth0/client";
import Dashboard from "@/app/Dashboard/page"
import "./globals.css";
import Login from "@/app/Login/page"
//import LoginPage from "./login/page";

export const metadata: Metadata = {
  title: "Auth0 Next.js App",
  description: "Next.js app with Auth0 authentication",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="">
      <body>
        <Auth0Provider>
         
          {children}
        </Auth0Provider>
      </body>
    </html>
  );
}
