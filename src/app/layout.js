import "./globals.css";


export const metadata = {
  title: "Create Next App",
  description: "Created by Mohamed Ashraf",
};

export default function RootLayout({ children }) {
  
  return (
    <html lang="en" className="dark:bg-black dark:text-white">
      <body >
        {children}
      </body>
    </html>
  );
}
