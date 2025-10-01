import { useLocation } from "wouter";
import { QRCodeSVG } from "qrcode.react";
import { BookOpen, Heart, Printer } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Home() {
  const [location] = useLocation();
  
  // Parse wishlist_link from query parameters
  const searchParams = new URLSearchParams(window.location.search);
  const wishlistLink = searchParams.get("wishlist_link");
  
  // Default URL if no parameter provided
  const defaultUrl = "https://literati.com/a/wishlist-1";
  const finalUrl = wishlistLink || defaultUrl;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="bg-literati-light min-h-screen">
      {/* Print Button (Screen only) */}
      <div className="no-print fixed top-6 right-6 z-50">
        <Button
          onClick={handlePrint}
          className="bg-literati-purple hover:bg-purple-700 text-white font-semibold shadow-lg"
          data-testid="button-print"
        >
          <Printer className="h-5 w-5 mr-2" />
          Print Flyer
        </Button>
      </div>

      {/* Printable Flyer Container */}
      <div className="print-container bg-white relative">
        {/* Corner Decorations */}
        <div className="corner-decoration top-left no-print"></div>
        <div className="corner-decoration top-right no-print"></div>
        <div className="corner-decoration bottom-left no-print"></div>
        <div className="corner-decoration bottom-right no-print"></div>

        {/* Header Section */}
        <header className="text-center mb-12 print-header">
          {/* Literati Logo/Brand */}
          <div className="inline-flex items-center justify-center mb-6">
            <div className="w-16 h-16 bg-literati-purple rounded-full flex items-center justify-center shadow-lg">
              <BookOpen className="h-10 w-10 text-white" />
            </div>
          </div>

          <h1 className="text-4xl md:text-5xl font-extrabold text-literati-dark mb-3 leading-tight" data-testid="text-title">
            Literati <span className="text-literati-purple">Classroom</span>
          </h1>
          <div className="w-24 h-1 bg-literati-green mx-auto rounded-full"></div>
        </header>

        {/* Hero Text Section */}
        <section className="text-center mb-16 print-hero">
          <h2 className="text-3xl md:text-4xl font-bold text-literati-dark mb-4 px-4" data-testid="text-hero">
            Contribute to our classroom's wishlist!
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto px-4" data-testid="text-subtitle">
            Scan the QR code below or visit the URL to help support our students' reading journey
          </p>
        </section>

        {/* QR Code Section */}
        <section className="text-center mb-12 qr-container print-qr-section">
          {/* QR Code Container */}
          <div className="flex justify-center mb-8">
            <div className="qr-code-wrapper" data-testid="qr-code-container">
              <QRCodeSVG
                value={finalUrl}
                size={300}
                level="H"
                fgColor="#6B46C1"
                bgColor="#FFFFFF"
                data-testid="qr-code"
              />
            </div>
          </div>

          {/* Wishlist URL Display */}
          <div className="max-w-xl mx-auto">
            <p className="text-sm font-semibold text-literati-purple uppercase tracking-wider mb-2">
              Wishlist URL
            </p>
            <div className="bg-literati-light border-2 border-literati-purple rounded-lg p-4 inline-block">
              <p
                className="text-base md:text-lg font-mono text-literati-dark break-all"
                data-testid="text-wishlist-url"
              >
                {finalUrl}
              </p>
            </div>
          </div>
        </section>

        {/* Instructions Section */}
        <section className="border-t-2 border-literati-light pt-8 mt-12 print-instructions">
          <div className="text-center">
            <h3 className="text-xl font-bold text-literati-dark mb-4" data-testid="text-instructions-title">
              How to Contribute
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              {/* Step 1 */}
              <div className="flex flex-col items-center" data-testid="step-1">
                <div className="w-12 h-12 bg-literati-purple text-white rounded-full flex items-center justify-center font-bold text-xl mb-3">
                  1
                </div>
                <p className="text-sm text-gray-700 font-medium">
                  Scan the QR code with your smartphone camera
                </p>
              </div>

              {/* Step 2 */}
              <div className="flex flex-col items-center" data-testid="step-2">
                <div className="w-12 h-12 bg-literati-purple text-white rounded-full flex items-center justify-center font-bold text-xl mb-3">
                  2
                </div>
                <p className="text-sm text-gray-700 font-medium">
                  Browse our classroom's curated book wishlist
                </p>
              </div>

              {/* Step 3 */}
              <div className="flex flex-col items-center" data-testid="step-3">
                <div className="w-12 h-12 bg-literati-green text-white rounded-full flex items-center justify-center font-bold text-xl mb-3">
                  3
                </div>
                <p className="text-sm text-gray-700 font-medium">
                  Choose books to donate and support our readers
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="text-center mt-12 pt-6 border-t border-gray-200 print-footer">
          <p className="text-sm text-gray-500 mb-2" data-testid="text-footer">
            Thank you for supporting literacy in our classroom!
          </p>
          <div className="flex items-center justify-center gap-2 text-literati-purple">
            <Heart className="h-5 w-5 fill-current" />
            <span className="text-sm font-semibold">Powered by Literati</span>
          </div>
        </footer>
      </div>
    </div>
  );
}
