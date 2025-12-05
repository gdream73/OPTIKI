import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Download, FileText, Globe, Mail, Printer } from 'lucide-react';
import BusinessCardPreview from '../components/BusinessCardPreview';
import SimplePrintCard from '../components/SimplePrintCard';
import { generatePDF } from '../utils/pdfGenerator';
import { useToast } from '../hooks/use-toast';
import { Toaster } from '../components/ui/toaster';
import IntroAnimation from '../components/IntroAnimation';
import ProjectsCarousel from '../components/ProjectsCarousel';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';

const BusinessCardGenerator = () => {
  const { toast } = useToast();
  const navigate = useNavigate();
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
    qrCodeUrl: 'https://scan-n-share.emergent.host/',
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

  const handleDownloadQR = () => {
    // Get QR code canvas
    const canvas = document.querySelector('canvas');
    if (canvas) {
      // Convert to image
      const url = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.download = 'Optiki_QR_Code.png';
      link.href = url;
      link.click();
      
      toast({
        title: 'Επιτυχία!',
        description: 'Το QR code κατέβηκε επιτυχώς',
      });
    }
  };

  const handleEmailQR = () => {
    const canvas = document.querySelector('canvas');
    if (canvas) {
      const qrDataUrl = canvas.toDataURL('image/png');
      const subject = 'QR Code - Optiki.eu';
      const body = `Σκανάρετε το QR code για να δείτε την ψηφιακή μας κάρτα!\n\nOptiki.eu - Εφαρμογές Πληροφοριακών Πινακίδων\n\n${companyData.qrCodeUrl}`;
      
      window.location.href = `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    }
  };

  const handlePrintToPDF = () => {
    window.print();
  };

  return (
    <div className="min-h-screen relative">
      {/* Background Image */}
      <div 
        className="fixed inset-0 z-0"
        style={{
          backgroundImage: 'url(https://customer-assets.emergentagent.com/job_optiki-card/artifacts/q66bukq7_%CE%95%CE%98%CE%9D%CE%99%CE%9A%CE%9F%CE%A3%20%CE%9A%CE%97%CE%A0%CE%9F%CE%A3.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
          opacity: '0.15'
        }}
      />
      {/* Overlay */}
      <div className="fixed inset-0 z-0 bg-gradient-to-br from-white/95 via-blue-50/90 to-slate-100/95" />
      
      <div className="relative z-10">
      <Toaster />
      
      {/* Simple Print Card for printing */}
      <SimplePrintCard data={companyData} />
      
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
          
          {/* Services Section */}
          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 border-2 border-cyan-100 mb-12">
            <div className="max-w-5xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-teal-900 mb-3 text-center" style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}>
                Ολοκληρωμένες Λύσεις Πληροφοριακών Πινακίδων – Optiki
              </h2>
              
              <div className="h-1 w-24 bg-gradient-to-r from-teal-600 to-cyan-600 mx-auto mb-10 rounded-full"></div>

              <div className="space-y-6">
                {/* Service 1 */}
                <div className="bg-gradient-to-br from-teal-50 to-cyan-50 p-6 rounded-xl border-2 border-teal-200 hover:shadow-lg transition-all duration-300">
                  <div className="flex gap-4 items-start">
                    <div className="flex-shrink-0 text-4xl">🛣️</div>
                    <div className="flex-1">
                      <h3 className="font-bold text-xl text-teal-900 mb-3" style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}>
                        Πινακίδες & Σήμανση Πόλης
                      </h3>
                      <ul className="space-y-2 text-slate-700" style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}>
                        <li className="flex items-start gap-2">
                          <span className="text-teal-600 mt-1">•</span>
                          <span>Νέες ή αντικατάσταση παλιών</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-teal-600 mt-1">•</span>
                          <span>Δρόμοι, πλατείες, σχολεία, πάρκα</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Service 2 */}
                <div className="bg-gradient-to-br from-emerald-50 to-green-50 p-6 rounded-xl border-2 border-emerald-200 hover:shadow-lg transition-all duration-300">
                  <div className="flex gap-4 items-start">
                    <div className="flex-shrink-0 text-4xl">✅</div>
                    <div className="flex-1">
                      <h3 className="font-bold text-xl text-emerald-900 mb-3" style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}>
                        Πιστοποιημένες Πινακίδες ΚΟΚ
                      </h3>
                      <ul className="space-y-2 text-slate-700" style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}>
                        <li className="flex items-start gap-2">
                          <span className="text-emerald-600 mt-1">•</span>
                          <span>Επίσημη έγκριση</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-emerald-600 mt-1">•</span>
                          <span>Ανθεκτικές & ασφαλείς</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Service 3 */}
                <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-6 rounded-xl border-2 border-blue-200 hover:shadow-lg transition-all duration-300">
                  <div className="flex gap-4 items-start">
                    <div className="flex-shrink-0 text-4xl">🛡️</div>
                    <div className="flex-1">
                      <h3 className="font-bold text-xl text-blue-900 mb-3" style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}>
                        Ειδικές Μεμβράνες Επαναφοράς
                      </h3>
                      <ul className="space-y-2 text-slate-700" style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}>
                        <li className="flex items-start gap-2">
                          <span className="text-blue-600 mt-1">•</span>
                          <span>Ανακαίνιση βανδαλισμένων / ξεθωριασμένων πινακίδων</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-blue-600 mt-1">•</span>
                          <span>Εξοικονόμηση κόστους</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Service 4 */}
                <div className="bg-gradient-to-br from-amber-50 to-orange-50 p-6 rounded-xl border-2 border-amber-200 hover:shadow-lg transition-all duration-300">
                  <div className="flex gap-4 items-start">
                    <div className="flex-shrink-0 text-4xl">🏛️</div>
                    <div className="flex-1">
                      <h3 className="font-bold text-xl text-amber-900 mb-3" style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}>
                        Επιγραφές Κτιρίων & Υπηρεσιών
                      </h3>
                      <ul className="space-y-2 text-slate-700" style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}>
                        <li className="flex items-start gap-2">
                          <span className="text-amber-600 mt-1">•</span>
                          <span>Σχολεία, ΚΕΠ, παιδικοί σταθμοί, δημοτικά κτίρια</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-amber-600 mt-1">•</span>
                          <span>Καθαρή, μοντέρνα εικόνα</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Service 5 */}
                <div className="bg-gradient-to-br from-purple-50 to-indigo-50 p-6 rounded-xl border-2 border-purple-200 hover:shadow-lg transition-all duration-300">
                  <div className="flex gap-4 items-start">
                    <div className="flex-shrink-0 text-4xl">📋</div>
                    <div className="flex-1">
                      <h3 className="font-bold text-xl text-purple-900 mb-3" style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}>
                        Μελέτη & Προτάσεις για Δημόσιους Φορείς και Ιδρύματα
                      </h3>
                      <ul className="space-y-2 text-slate-700" style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}>
                        <li className="flex items-start gap-2">
                          <span className="text-purple-600 mt-1">•</span>
                          <span>Καταγραφή αναγκών σε Δήμους, Νοσοκομεία, Σχολεία, Εκπαιδευτικά Ιδρύματα και άλλους δημόσιους χώρους</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-purple-600 mt-1">•</span>
                          <span>Προτάσεις λύσεων προσαρμοσμένες στις ιδιαίτερες απαιτήσεις κάθε φορέα</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-purple-600 mt-1">•</span>
                          <span>Παράδοση έτοιμων φακέλων με δείγματα και μελέτες</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-purple-600 mt-1">•</span>
                          <span>Υποστήριξη στην υλοποίηση και εφαρμογή, ώστε να εξοικονομείται χρόνος και πόροι</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Projects Carousel Section */}
          <div className="mb-16">
            <ProjectsCarousel />
          </div>

          <div className="max-w-4xl mx-auto">
            {/* Business Card Preview with Actions */}
            <div className="space-y-6 mb-16">
              <BusinessCardPreview data={companyData} />
              
              {/* Action Buttons */}
              <div className="space-y-4">
                <div className="flex justify-center">
                  <Button
                    onClick={handlePrintToPDF}
                    disabled={isGenerating}
                    className="bg-gradient-to-r from-teal-600 to-cyan-700 hover:from-cyan-500 hover:to-teal-600 text-white font-semibold px-8 py-4 text-base shadow-md hover:shadow-xl transition-all duration-300 rounded-lg border-2 border-cyan-600"
                  >
                    {isGenerating ? (
                      <>
                        <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent mr-3" />
                        Εκτύπωση...
                      </>
                    ) : (
                      <>
                        <Printer className="mr-2 h-5 w-5" />
                        Εκτύπωση
                      </>
                    )}
                  </Button>
                </div>

                {/* QR Code Actions */}
                <div className="flex justify-center">
                  <Button
                    onClick={handleDownloadQR}
                    className="bg-gradient-to-r from-teal-600 to-cyan-700 hover:from-cyan-500 hover:to-teal-600 text-white font-semibold px-8 py-4 text-base shadow-md hover:shadow-xl transition-all duration-300 rounded-lg border-2 border-cyan-600"
                  >
                    <Download className="mr-2 h-5 w-5" />
                    Κατέβασμα QR Code
                  </Button>
                </div>
              </div>
            </div>

            {/* Catalog Section - PETROL COLORS */}
            <div className="mb-20">
              <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-slate-900 mb-4">
                Ο Κατάλογός μας
              </h2>
              <p className="text-xl text-slate-600 mb-6">
                Εξερευνήστε online ή κατεβάστε τον πλήρη κατάλογο προϊόντων
              </p>
              
              {/* Eco-friendly Message - Greek Olive Theme */}
              <div className="max-w-3xl mx-auto bg-white border border-slate-200 rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow duration-300">
                <div className="flex items-start gap-5">
                  <div className="flex-shrink-0 mt-1">
                    <div className="w-12 h-12 rounded-full bg-green-50 flex items-center justify-center">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                  </div>
                  <div className="flex-1">
                    <p className="text-slate-700 text-base leading-relaxed">
                      Ο κατάλογος διατίθεται <span className="font-semibold text-slate-900">μόνο σε ηλεκτρονική μορφή</span>. 
                      Το κόστος εκτύπωσης διατέθηκε σε φιλανθρωπικό σκοπό, 
                      προστατεύοντας συγχρόνως και το περιβάλλον.
                    </p>
                    <div className="mt-4 inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-amber-50 to-green-50 rounded-full border border-amber-200/50">
                      <span className="text-sm font-medium" style={{ color: '#6B7F39' }}>Μαζί για έναν καλύτερο κόσμο</span>
                    </div>
                  </div>
                </div>
              </div>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
              {/* View Online */}
              <Card className="group overflow-hidden border-2 border-teal-200 hover:border-teal-400 transition-all duration-300 hover:shadow-2xl">
                <div className="bg-gradient-to-br from-teal-600 via-cyan-700 to-teal-800 p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="bg-white/20 backdrop-blur-sm p-3 rounded-lg">
                      <FileText className="h-8 w-8 text-white" />
                    </div>
                    <Badge className="bg-white/90 text-teal-800 font-semibold">PDF Online</Badge>
                  </div>
                  <h3 className="text-white font-bold text-xl mb-2">Δείτε τον Κατάλογο μας</h3>
                  <p className="text-cyan-100 text-sm">
                    Ανοίξτε τον κατάλογο στον browser
                  </p>
                </div>
                <div className="p-6 bg-white">
                  <Button
                    onClick={() => window.open('/ΚΑΤΑΛΟΓΟΣ_OPTIKI_2025.pdf', '_blank')}
                    className="w-full bg-gradient-to-r from-teal-600 to-cyan-700 hover:from-teal-700 hover:to-cyan-800 text-white font-semibold py-6 text-base shadow-lg transition-all duration-200 hover:shadow-xl group-hover:scale-105"
                  >
                    <FileText className="mr-2 h-5 w-5" />
                    Άνοιγμα PDF
                  </Button>
                </div>
              </Card>

              {/* Download PDF */}
              <Card className="group overflow-hidden border-2 border-teal-200 hover:border-teal-400 transition-all duration-300 hover:shadow-2xl">
                <div className="bg-gradient-to-br from-teal-500 via-teal-600 to-cyan-700 p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="bg-white/20 backdrop-blur-sm p-3 rounded-lg">
                      <Download className="h-8 w-8 text-white" />
                    </div>
                    <Badge className="bg-white/90 text-teal-800 font-semibold">20.8 MB</Badge>
                  </div>
                  <h3 className="text-white font-bold text-xl mb-2">Κατεβάστε τον Κατάλογο</h3>
                  <p className="text-cyan-100 text-sm">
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
                    className="w-full bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-cyan-700 text-white font-semibold py-6 text-base shadow-lg hover:shadow-xl transition-all duration-200 group-hover:scale-105"
                  >
                    <Download className="mr-2 h-5 w-5 animate-bounce" />
                    Κατέβασμα
                  </Button>
                </div>
              </Card>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Contact Section */}
      <section className="py-20 bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="container mx-auto px-4">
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
                  className="w-full bg-gradient-to-r from-teal-600 to-cyan-700 hover:from-teal-700 hover:to-cyan-800 text-white font-semibold py-4 text-lg shadow-lg hover:shadow-xl transition-all duration-200"
                >
                  <Mail className="mr-2 h-5 w-5" />
                  Αποστολή Μηνύματος
                </Button>

                <p className="text-center text-sm text-slate-500">
                  Ή καλέστε μας στο:{' '}
                  <a
                    href="tel:6938750171"
                    className="text-blue-600 hover:text-blue-700 font-semibold"
                  >
                    6938750171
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
    </div>
  );
};

export default BusinessCardGenerator;