import React, { useState } from 'react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Download, FileText, ArrowRight } from 'lucide-react';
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

            {/* Right Side - Info & Actions */}
            <div className="space-y-6">
              <Card className="p-8 shadow-lg border-slate-200">
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900 mb-4">Περιεχόμενα Κάρτας</h3>
                    <div className="space-y-4">
                      <div className="flex items-start space-x-3">
                        <div className="bg-blue-100 p-2 rounded-lg mt-0.5">
                          <div className="h-4 w-4 bg-blue-600 rounded-full" />
                        </div>
                        <div>
                          <p className="font-medium text-slate-900">Λογότυπο & Επωνυμία</p>
                          <p className="text-sm text-slate-600">Optiki.eu με το επίσημο λογότυπο</p>
                        </div>
                      </div>

                      <div className="flex items-start space-x-3">
                        <div className="bg-blue-100 p-2 rounded-lg mt-0.5">
                          <div className="h-4 w-4 bg-blue-600 rounded-full" />
                        </div>
                        <div>
                          <p className="font-medium text-slate-900">Στοιχεία Επικοινωνίας</p>
                          <p className="text-sm text-slate-600">
                            Email, τηλέφωνο και website
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start space-x-3">
                        <div className="bg-blue-100 p-2 rounded-lg mt-0.5">
                          <div className="h-4 w-4 bg-blue-600 rounded-full" />
                        </div>
                        <div>
                          <p className="font-medium text-slate-900">Περιγραφή Υπηρεσιών</p>
                          <p className="text-sm text-slate-600">
                            Εφαρμογές Πληροφοριακών Πινακίδων
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start space-x-3">
                        <div className="bg-gradient-to-br from-blue-600 to-purple-600 p-2 rounded-lg mt-0.5">
                          <div className="h-4 w-4 bg-white rounded-sm" />
                        </div>
                        <div>
                          <p className="font-medium text-slate-900">QR Code</p>
                          <p className="text-sm text-slate-600">
                            Απευθείας σύνδεση στο www.optiki.eu
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="pt-6 border-t border-slate-200">
                    <Button
                      onClick={handleGeneratePDF}
                      disabled={isGenerating}
                      className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-medium py-6 text-base shadow-lg transition-all duration-200 hover:shadow-xl"
                    >
                      {isGenerating ? (
                        <>
                          <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent mr-3" />
                          Δημιουργία PDF...
                        </>
                      ) : (
                        <>
                          <Download className="mr-2 h-5 w-5" />
                          Λήψη PDF
                        </>
                      )}
                    </Button>
                    <p className="text-xs text-slate-500 mt-3 text-center">
                      Κατάλληλο για εκτύπωση και ψηφιακή χρήση
                    </p>
                  </div>
                </div>
              </Card>

              {/* Features */}
              <Card className="p-6 bg-gradient-to-br from-blue-50 to-slate-50 border-blue-100">
                <h4 className="font-semibold text-slate-900 mb-3">Χαρακτηριστικά</h4>
                <ul className="space-y-2 text-sm text-slate-700">
                  <li className="flex items-center">
                    <span className="text-blue-600 mr-2">✓</span>
                    Καθαρό επαγγελματικό design
                  </li>
                  <li className="flex items-center">
                    <span className="text-blue-600 mr-2">✓</span>
                    Υψηλής ποιότητας QR Code
                  </li>
                  <li className="flex items-center">
                    <span className="text-blue-600 mr-2">✓</span>
                    Συμβατό για εκτύπωση
                  </li>
                  <li className="flex items-center">
                    <span className="text-blue-600 mr-2">✓</span>
                    Έτοιμο για ψηφιακή χρήση
                  </li>
                </ul>
              </Card>

              {/* Products Link */}
              <Card className="p-6 bg-gradient-to-br from-slate-900 to-blue-900 text-white border-none">
                <h4 className="font-semibold mb-3">Δείτε τα Προϊόντα μας</h4>
                <p className="text-sm text-slate-200 mb-4">
                  Εξερευνήστε τη μεγάλη γκάμα πληροφοριακών πινακίδων και λύσεων σήμανσης
                </p>
                <div className="space-y-3">
                  <Button
                    onClick={() => window.location.href = '/products'}
                    className="w-full bg-white text-slate-900 hover:bg-slate-100"
                  >
                    Προβολή Καταλόγου
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                  
                  <div className="pt-3 border-t border-white/20">
                    <Button
                      onClick={() => {
                        const link = document.createElement('a');
                        link.href = '/ΚΑΤΑΛΟΓΟΣ_OPTIKI_2025.pdf';
                        link.download = 'ΚΑΤΑΛΟΓΟΣ_OPTIKI_2025.pdf';
                        document.body.appendChild(link);
                        link.click();
                        document.body.removeChild(link);
                      }}
                      className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white shadow-lg hover:shadow-xl transition-all duration-200 font-semibold"
                    >
                      <Download className="mr-2 h-5 w-5 animate-bounce" />
                      Λήψη PDF Καταλόγου
                    </Button>
                    <p className="text-xs text-green-200 mt-2 text-center flex items-center justify-center">
                      <span className="inline-block w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></span>
                      Κατεβάστε τον πλήρη κατάλογο προϊόντων (20.8 MB)
                    </p>
                  </div>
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