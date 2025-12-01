import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Badge } from '../components/ui/badge';
import { PlayCircle, CheckCircle, Phone, Mail, ArrowLeft } from 'lucide-react';

const MaintenanceService = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = 'Αίτημα για Υπηρεσία Συντήρησης Σημάτων ΚΟΚ';
    const body = `Όνομα: ${formData.name}\nEmail: ${formData.email}\nΤηλέφωνο: ${formData.phone}\n\nΜήνυμα:\n${formData.message}`;
    window.location.href = `mailto:georgiosdrimalas@hotmail.gr?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-slate-200">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Button 
              onClick={() => navigate('/')} 
              variant="outline"
              className="gap-2"
            >
              <ArrowLeft className="h-4 w-4" />
              Αρχική
            </Button>
            <img 
              src="/optiki_logo.png" 
              alt="Optiki Logo" 
              className="h-12"
            />
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12">
        <div className="max-w-5xl mx-auto">
          
          {/* Hero Section */}
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-red-500 text-white px-4 py-2 text-sm">
              ΝΕΑ ΥΠΗΡΕΣΙΑ
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Πιστοποιημένες Μεμβράνες Anti-Graffiti
            </h1>
            <p className="text-xl text-slate-600 mb-2">
              Συντήρηση Σημάτων ΚΟΚ
            </p>
            <p className="text-lg text-slate-500">
              Επαγγελματική αποκατάσταση βανδαλισμένων σημάτων κυκλοφορίας
            </p>
          </div>

          {/* Video Section */}
          <Card className="mb-12 overflow-hidden shadow-2xl">
            <div className="relative bg-slate-900" style={{ paddingBottom: '56.25%' }}>
              {/* Video Placeholder - Replace this with actual video when ready */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <PlayCircle className="h-24 w-24 text-white mx-auto mb-4 opacity-70" />
                  <p className="text-white text-lg font-semibold">
                    Το βίντεο θα προστεθεί σύντομα
                  </p>
                  <p className="text-slate-300 text-sm mt-2">
                    16:9 Aspect Ratio • MP4 Format
                  </p>
                </div>
              </div>
              
              {/* When you have the video, replace the above div with: */}
              {/* <video 
                controls
                className="absolute inset-0 w-full h-full"
                poster="/video-thumbnail.jpg"
              >
                <source src="/maintenance-service-video.mp4" type="video/mp4" />
                Ο browser σας δεν υποστηρίζει video.
              </video> */}
            </div>
            
            {/* Video Caption */}
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-6 text-white">
              <h3 className="text-2xl font-bold mb-2">
                ΝΕΑ ΥΠΗΡΕΣΙΑ: ΠΙΣΤΟΠΟΙΗΜΕΝΕΣ ΜΕΜΒΡΑΝΕΣ ANTI-GRAFFITI
              </h3>
              <p className="text-blue-100 text-lg">
                ΣΥΝΤΗΡΗΣΗ ΣΗΜΑΤΩΝ ΚΟΚ
              </p>
            </div>
          </Card>

          {/* Features Grid */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <Card className="p-6 hover:shadow-xl transition-shadow">
              <div className="bg-green-100 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                <CheckCircle className="h-6 w-6 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">
                Πιστοποιημένες Μεμβράνες
              </h3>
              <p className="text-slate-600">
                Πιστοποιημένες από το Υπουργείο Μεταφορών - υλικά υψηλής ποιότητας
              </p>
            </Card>

            <Card className="p-6 hover:shadow-xl transition-shadow">
              <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                <CheckCircle className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">
                Anti-Graffiti Προστασία
              </h3>
              <p className="text-slate-600">
                Ειδική επίστρωση που προστατεύει από μελλοντικό βανδαλισμό
              </p>
            </Card>

            <Card className="p-6 hover:shadow-xl transition-shadow">
              <div className="bg-purple-100 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                <CheckCircle className="h-6 w-6 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">
                Πλήρης Τεκμηρίωση
              </h3>
              <p className="text-slate-600">
                Κάθε συντήρηση συνοδεύεται με αυτοκόλλητο πιστοποίησης και ημερομηνία
              </p>
            </Card>
          </div>

          {/* Process Section */}
          <Card className="p-8 mb-12 bg-white">
            <h2 className="text-3xl font-bold text-slate-900 mb-6 text-center">
              Πώς Λειτουργεί η Υπηρεσία
            </h2>
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
                  1
                </div>
                <div>
                  <h3 className="font-bold text-lg text-slate-900 mb-1">Εντοπισμός & Αφαίρεση</h3>
                  <p className="text-slate-600">Το κλιμάκιό μας εντοπίζει και αφαιρεί το βανδαλισμένο σήμα</p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
                  2
                </div>
                <div>
                  <h3 className="font-bold text-lg text-slate-900 mb-1">Αποκατάσταση</h3>
                  <p className="text-slate-600">Εφαρμογή νέας πιστοποιημένης μεμβράνης anti-graffiti</p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
                  3
                </div>
                <div>
                  <h3 className="font-bold text-lg text-slate-900 mb-1">Πιστοποίηση</h3>
                  <p className="text-slate-600">Τοποθέτηση αυτοκόλλητου Optiki με ημερομηνία αντικατάστασης</p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
                  4
                </div>
                <div>
                  <h3 className="font-bold text-lg text-slate-900 mb-1">Επανατοποθέτηση</h3>
                  <p className="text-slate-600">Ασφαλής επανατοποθέτηση του σήματος στη θέση του</p>
                </div>
              </div>
            </div>
          </Card>

          {/* Contact Form */}
          <Card className="p-8 bg-white shadow-2xl">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-slate-900 mb-2">
                Ενδιαφέρεστε για την Υπηρεσία;
              </h2>
              <p className="text-slate-600 text-lg">
                Επικοινωνήστε μαζί μας για προσφορά
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Ονοματεπώνυμο *
                  </label>
                  <Input
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Το όνομά σας"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Τηλέφωνο
                  </label>
                  <Input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="Το τηλέφωνό σας"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Email *
                </label>
                <Input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="email@example.com"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Μήνυμα *
                </label>
                <Textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Περιγράψτε τις ανάγκες σας..."
                  rows="5"
                  required
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold py-6 text-lg shadow-lg hover:shadow-xl transition-all duration-200"
              >
                <Mail className="mr-2 h-5 w-5" />
                Αποστολή Αιτήματος
              </Button>
            </form>

            <div className="mt-8 pt-8 border-t border-slate-200 text-center">
              <p className="text-slate-600 mb-4">Ή επικοινωνήστε απευθείας:</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a 
                  href="tel:6938750171"
                  className="flex items-center justify-center gap-2 text-blue-600 hover:text-blue-700 font-semibold"
                >
                  <Phone className="h-5 w-5" />
                  6938750171
                </a>
                <a 
                  href="mailto:georgiosdrimalas@hotmail.gr"
                  className="flex items-center justify-center gap-2 text-blue-600 hover:text-blue-700 font-semibold"
                >
                  <Mail className="h-5 w-5" />
                  georgiosdrimalas@hotmail.gr
                </a>
              </div>
            </div>
          </Card>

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

export default MaintenanceService;
