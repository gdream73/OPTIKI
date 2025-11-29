import React, { useState, useEffect } from 'react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Download, FileText, Globe, Mail, Printer } from 'lucide-react';
import BusinessCardPreview from '../components/BusinessCardPreview';
import { generatePDF } from '../utils/pdfGenerator';
import { useToast } from '../hooks/use-toast';
import { Toaster } from '../components/ui/toaster';
import IntroAnimation from '../components/IntroAnimation';

const BusinessCardGenerator = () => {
  const { toast } = useToast();
  const [isGenerating, setIsGenerating] = useState(false);
  const [showIntro, setShowIntro] = useState(true);

  // Check if user has seen intro before
  useEffect(() => {
    const hasSeenIntro = sessionStorage.getItem('hasSeenIntro');
    if (hasSeenIntro) {
      setShowIntro(false);
    }
  }, []);

  const companyData = {
    name: 'Optiki.eu',
    description: 'Εφαρμογές Πληροφοριακών Πινακίδων',
    fullDescription: 'Μελέτη, Σχεδιασμός και Κατασκευή πληροφοριακών πινακίδων και επιγραφών κτιριακών εγκαταστάσεων και αστικών εφαρμογών.',
    email: 'georgiosdrimalas@hotmail.gr',
    phone: '6938750171',
    website: 'www.optiki.eu',
    qrCodeUrl: 'https://scan-n-share.preview.emergentagent.com/', // QR code οδηγεί στην επαγγελματική κάρτα!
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
      
      {/* Intro Animation */}
      {showIntro && (
        <IntroAnimation
          onComplete={() => {
            setShowIntro(false);
            sessionStorage.setItem('hasSeenIntro', 'true');
          }}
        />
      )}

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-4xl mx-auto">
            {/* Business Card Preview with Actions */}
            <div className="space-y-6">
              <BusinessCardPreview data={companyData} />
              
              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  onClick={handleGeneratePDF}
                  disabled={isGenerating}
                  className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold px-8 py-6 text-lg shadow-lg hover:shadow-xl transition-all duration-200"
                >
                  {isGenerating ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent mr-3" />
                      Δημιουργία PDF...
                    </>
                  ) : (
                    <>
                      <Download className="mr-2 h-6 w-6" />
                      Λήψη PDF
                    </>
                  )}
                </Button>
                
                <Button
                  onClick={() => window.print()}
                  variant="outline"
                  className="border-2 border-slate-300 text-slate-700 hover:bg-slate-50 font-semibold px-8 py-6 text-lg transition-all duration-200"
                >
                  <Printer className="mr-2 h-6 w-6" />
                  Εκτύπωση
                </Button>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Catalog & Contact Section */}
      <section className="py-20 bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="container mx-auto px-4">
          {/* Catalog Actions */}
          <div className="max-w-4xl mx-auto mb-20">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-slate-900 mb-4">
                Ο Κατάλογός μας
              </h2>
              <p className="text-xl text-slate-600 mb-6">
                Εξερευνήστε online ή κατεβάστε τον πλήρη κατάλογο προϊόντων
              </p>
              
              {/* Eco-friendly Message */}
              <div className="max-w-3xl mx-auto bg-gradient-to-r from-green-50 via-emerald-50 to-green-50 border-2 border-green-200 rounded-xl p-6 shadow-lg">
                <div className="flex items-center justify-center gap-4 mb-3">
                  <div className="bg-green-500 rounded-full p-3 shadow-lg">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-green-800">🌱 Οικολογική Επιλογή</h3>
                </div>
                <p className="text-green-900 text-base leading-relaxed font-medium">
                  Ο κατάλογος διατίθεται <span className="font-bold">μόνο σε ηλεκτρονική μορφή</span>. 
                  Το κόστος εκτύπωσης διατέθηκε σε <span className="font-bold text-green-700">φιλανθρωπικό σκοπό</span>, 
                  προστατεύοντας συγχρόνως και το <span className="font-bold text-green-700">περιβάλλον</span>.
                </p>
                <div className="mt-4 flex items-center justify-center gap-3 text-green-700">
                  <span className="text-2xl">🌍</span>
                  <span className="text-sm font-semibold">Μαζί για έναν καλύτερο κόσμο</span>
                  <span className="text-2xl">💚</span>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {/* View Online */}
              <Card className="group overflow-hidden border-2 border-blue-200 hover:border-blue-400 transition-all duration-300 hover:shadow-2xl">
                <div className="bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="bg-white/20 backdrop-blur-sm p-3 rounded-lg">
                      <FileText className="h-8 w-8 text-white" />
                    </div>
                    <Badge className="bg-white/90 text-blue-800 font-semibold">PDF Online</Badge>
                  </div>
                  <h3 className="text-white font-bold text-xl mb-2">Δείτε τον Κατάλογο μας</h3>
                  <p className="text-blue-100 text-sm">
                    Ανοίξτε τον κατάλογο στον browser
                  </p>
                </div>
                <div className="p-6 bg-white">
                  <Button
                    onClick={() => window.open('/ΚΑΤΑΛΟΓΟΣ_OPTIKI_2025.pdf', '_blank')}
                    className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold py-6 text-base shadow-lg transition-all duration-200 hover:shadow-xl group-hover:scale-105"
                  >
                    <FileText className="mr-2 h-5 w-5" />
                    Άνοιγμα PDF
                  </Button>
                </div>
              </Card>

              {/* Download PDF */}
              <Card className="group overflow-hidden border-2 border-green-200 hover:border-green-400 transition-all duration-300 hover:shadow-2xl">
                <div className="bg-gradient-to-br from-green-500 via-green-600 to-green-700 p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="bg-white/20 backdrop-blur-sm p-3 rounded-lg">
                      <Download className="h-8 w-8 text-white" />
                    </div>
                    <Badge className="bg-white/90 text-green-800 font-semibold">20.8 MB</Badge>
                  </div>
                  <h3 className="text-white font-bold text-xl mb-2">Κατεβάστε τον Κατάλογο</h3>
                  <p className="text-green-100 text-sm">
                    Αποθηκεύστε τον κατάλογο στη συσκευή σας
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
                    <Download className="mr-2 h-5 w-5 animate-bounce" />
                    Κατέβασμα
                  </Button>
                </div>
              </Card>
            </div>
          </div>

          {/* Contact Form */}
          <div className="max-w-2xl mx-auto">
            <Card className="p-8 shadow-2xl border-2 border-slate-200">
              <div className="text-center mb-8">
                <div className="inline-flex p-4 bg-blue-100 rounded-full mb-4">
                  <Mail className="h-8 w-8 text-blue-600" />
                </div>
                <h2 className="text-3xl font-bold text-slate-900 mb-2">
                  Επικοινωνήστε μαζί μας
                </h2>
                <p className="text-slate-600">
                  Στείλτε μας το μήνυμά σας και θα επικοινωνήσουμε το συντομότερο
                </p>
              </div>

              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Ονοματεπώνυμο *
                    </label>
                    <input
                      type="text"
                      required
                      className="w-full px-4 py-3 border-2 border-slate-200 rounded-lg focus:border-blue-500 focus:outline-none transition-colors"
                      placeholder="Το όνομά σας"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Τηλέφωνο
                    </label>
                    <input
                      type="tel"
                      className="w-full px-4 py-3 border-2 border-slate-200 rounded-lg focus:border-blue-500 focus:outline-none transition-colors"
                      placeholder="Το τηλέφωνό σας"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    required
                    className="w-full px-4 py-3 border-2 border-slate-200 rounded-lg focus:border-blue-500 focus:outline-none transition-colors"
                    placeholder="email@example.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Μήνυμα *
                  </label>
                  <textarea
                    required
                    rows="5"
                    className="w-full px-4 py-3 border-2 border-slate-200 rounded-lg focus:border-blue-500 focus:outline-none transition-colors resize-none"
                    placeholder="Πείτε μας πώς μπορούμε να σας βοηθήσουμε..."
                  ></textarea>
                </div>

                <Button
                  type="submit"
                  onClick={(e) => {
                    e.preventDefault();
                    window.location.href = 'mailto:georgiosdrimalas@hotmail.gr';
                  }}
                  className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold py-4 text-lg shadow-lg hover:shadow-xl transition-all duration-200"
                >
                  <Mail className="mr-2 h-5 w-5" />
                  Αποστολή Μηνύματος
                </Button>

                <p className="text-center text-sm text-slate-500">
                  Ή στείλτε μας email στο:{' '}
                  <a
                    href="mailto:georgiosdrimalas@hotmail.gr"
                    className="text-blue-600 hover:text-blue-700 font-semibold"
                  >
                    georgiosdrimalas@hotmail.gr
                  </a>
                </p>
              </form>
            </Card>
          </div>
        </div>
      </section>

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