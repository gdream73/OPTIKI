import React, { useState } from 'react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Download, FileText, ArrowRight, Package } from 'lucide-react';
import BusinessCardPreview from '../components/BusinessCardPreview';
import { generatePDF } from '../utils/pdfGenerator';
import { useToast } from '../hooks/use-toast';
import { Toaster } from '../components/ui/toaster';

const BusinessCardGenerator = () => {
  const { toast } = useToast();
  const [isGenerating, setIsGenerating] = useState(false);

  const companyData = {
    name: 'Optiki.eu',
    description: 'Εφαρμογές Πληροφοριακών Πινακίδων',
    fullDescription: 'Μελέτη, Σχεδιασμός και Κατασκευή πληροφοριακών πινακίδων και επιγραφών κτιριακών εγκαταστάσεων και αστικών εφαρμογών.',
    email: 'georgiosdrimalas@hotmail.gr',
    phone: '6938750171',
    website: 'www.optiki.eu',
    qrCodeUrl: 'https://elegant-pdf-qr.preview.emergentagent.com/ΚΑΤΑΛΟΓΟΣ_OPTIKI_2025.pdf', // QR code κατεβάζει απευθείας το PDF!
    logo: '/optiki_logo.png'
  };

  const handleGeneratePDF = async () => {
    setIsGenerating(true);
    try {
      await generatePDF(companyData);
      toast({
        title: 'Επιτυχία!',
        description: 'Η ψηφιακή κάρτα δημιουργήθηκε επιτυχώς',
      });
    } catch (error) {
      console.error('Error generating PDF:', error);
      toast({
        title: 'Σφάλμα',
        description: 'Παρουσιάστηκε πρόβλημα κατά τη δημιουργία του PDF',
        variant: 'destructive',
      });
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100">
      <Toaster />
      
      {/* Page Header */}
      <div className="bg-white border-b border-slate-200">
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center space-x-3">
            <div className="bg-gradient-to-br from-blue-600 to-blue-700 p-3 rounded-lg shadow-md">
              <FileText className="h-7 w-7 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-slate-900">Ψηφιακή Επαγγελματική Κάρτα</h1>
              <p className="text-slate-600">Δημιουργία PDF με QR Code</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8 items-start">
            {/* Left Side - Preview */}
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-semibold text-slate-900 mb-2">Προεπισκόπηση</h2>
                <p className="text-slate-600 text-sm mb-6">
                  Δείτε πώς θα φαίνεται η επαγγελματική σας κάρτα
                </p>
              </div>
              <BusinessCardPreview data={companyData} />
            </div>

            {/* Right Side - Modern Action Cards */}
            <div className="space-y-6">
              {/* Business Card Download */}
              <Card className="group overflow-hidden border-2 border-blue-200 hover:border-blue-400 transition-all duration-300 hover:shadow-2xl">
                <div className="bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="bg-white/20 backdrop-blur-sm p-3 rounded-lg">
                      <FileText className="h-8 w-8 text-white" />
                    </div>
                    <Badge className="bg-white/90 text-blue-800 font-semibold">PDF</Badge>
                  </div>
                  <h3 className="text-white font-bold text-xl mb-2">Επαγγελματική Κάρτα</h3>
                  <p className="text-blue-100 text-sm">
                    Κάρτα με στοιχεία επικοινωνίας και QR code
                  </p>
                </div>
                <div className="p-6 bg-white">
                  <Button
                    onClick={handleGeneratePDF}
                    disabled={isGenerating}
                    className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold py-6 text-base shadow-lg transition-all duration-200 hover:shadow-xl group-hover:scale-105"
                  >
                    {isGenerating ? (
                      <>
                        <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent mr-3" />
                        Δημιουργία...
                      </>
                    ) : (
                      <>
                        <Download className="mr-2 h-5 w-5" />
                        Λήψη PDF
                      </>
                    )}
                  </Button>
                </div>
              </Card>

              {/* Catalog Download */}
              <Card className="group overflow-hidden border-2 border-green-200 hover:border-green-400 transition-all duration-300 hover:shadow-2xl">
                <div className="bg-gradient-to-br from-green-500 via-green-600 to-green-700 p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="bg-white/20 backdrop-blur-sm p-3 rounded-lg">
                      <Package className="h-8 w-8 text-white" />
                    </div>
                    <Badge className="bg-white/90 text-green-800 font-semibold">20.8 MB</Badge>
                  </div>
                  <h3 className="text-white font-bold text-xl mb-2">Κατάλογος Προϊόντων</h3>
                  <p className="text-green-100 text-sm">
                    Πλήρης κατάλογος πληροφοριακών πινακίδων
                  </p>
                </div>
                <div className="p-6 bg-white">
                  <Button
                    onClick={() => {
                      const link = document.createElement('a');
                      link.href = '/ΚΑΤΑΛΟΓΟΣ_OPTIKI_2025.pdf';
                      link.download = 'ΚΑΤΑΛΟΓΟΣ_OPTIKI_2025.pdf';
                      document.body.appendChild(link);
                      link.click();
                      document.body.removeChild(link);
                    }}
                    className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-semibold py-6 text-base shadow-lg hover:shadow-xl transition-all duration-200 group-hover:scale-105"
                  >
                    <Download className="mr-2 h-5 w-5" />
                    Λήψη Καταλόγου
                  </Button>
                </div>
              </Card>

              {/* Browse Products Link */}
              <Card className="group overflow-hidden border-2 border-slate-200 hover:border-blue-300 transition-all duration-300 hover:shadow-xl bg-gradient-to-br from-slate-50 to-blue-50">
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="bg-blue-100 p-3 rounded-lg group-hover:bg-blue-200 transition-colors">
                      <ArrowRight className="h-6 w-6 text-blue-600" />
                    </div>
                  </div>
                  <h3 className="text-slate-900 font-bold text-lg mb-2">Δείτε Online</h3>
                  <p className="text-slate-600 text-sm mb-4">
                    Περιηγηθείτε στον διαδικτυακό κατάλογο
                  </p>
                  <Button
                    onClick={() => window.location.href = '/products'}
                    variant="outline"
                    className="w-full border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white font-semibold transition-all"
                  >
                    Προβολή Προϊόντων
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 mt-20">
        <div className="container mx-auto px-4 py-6">
          <p className="text-center text-sm text-slate-600">
            © 2025 Optiki.eu - Εφαρμογές Πληροφοριακών Πινακίδων
          </p>
        </div>
      </footer>
    </div>
  );
};

export default BusinessCardGenerator;