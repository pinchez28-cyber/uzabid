import React from 'react';

// Simple local CartProvider to avoid missing module error.
const CartContext = React.createContext<any>(null);

function CartProvider({ children }: { children: React.ReactNode }) {
  const value = {};
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          {children}
        </CartProvider>
      </body>
    </html>
  );
}
