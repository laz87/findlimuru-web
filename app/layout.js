// app/layout.js
// This wraps EVERY page — fonts, global styles, phone shell
import './globals.css';

export const metadata = {
  title: 'FindLimuru – Apartments & Events in Limuru, Kenya',
  description: 'Find apartments and events in Limuru, Kiambu County, Kenya.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Sora:wght@600;700;800&family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        {/* Grey background like the original design */}
        <div style={{ background: '#c8c8c8', minHeight: '100vh', display: 'flex', justifyContent: 'center' }}>
          {/* Phone shell — max 480px wide */}
          <div style={{
            width: '100%',
            maxWidth: 480,
            minHeight: '100vh',
            background: '#f5f5f5',
            display: 'flex',
            flexDirection: 'column',
            boxShadow: '0 0 50px rgba(0,0,0,0.25)',
          }}>
            {children}
          </div>
        </div>
      </body>
    </html>
  );
}
