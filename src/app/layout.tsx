import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
 title: { default: "Mercure Homes | Luxury Interior Atelier Bengaluru", template: "%s | Mercure Homes" },
 description: "Mercure Homes is a luxury interior design atelier in Bengaluru and part of the SDP Group. Explore furniture, collections and bespoke interiors.",
};
export default function RootLayout({children}:{children:React.ReactNode}) {
 return <html lang="en-IN"><body>{children}</body></html>;
}
