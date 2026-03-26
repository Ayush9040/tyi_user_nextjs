"use client";

import { Toaster } from "react-hot-toast";

export const ToasterProvider = () => {
  return (
    <Toaster
      position="top-right"
      gutter={100} // Add gap from top to avoid header overlap
      toastOptions={{
        duration: 2000,
        style: {
          zIndex: 999999, // Ensure it's above everything
        }
      }}
      containerStyle={{
        zIndex: 999999,
        top: 100, // Explicit offset below sticky header
      }}
    />
  );
};

