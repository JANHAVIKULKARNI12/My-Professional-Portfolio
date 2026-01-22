// import "./globals.css";

// export const metadata = {
//   title: "Janhavi Kulkarni | AI Portfolio",
//   description: "Master of Science in Artificial Intelligence",
// };

// export default function RootLayout({
//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   return (
//     <html lang="en" className="scroll-smooth">
//       <body className="antialiased">
//         {/* This "children" part is what lets your Hero and Chatbot show up */}
//         {children}
//       </body>
//     </html>
//   );
// }

import "./globals.css"; // This connects your CSS to the website

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}