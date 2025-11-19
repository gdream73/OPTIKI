import React, { useState, useEffect } from 'react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { ChevronLeft, ChevronRight, ArrowRight, Package, Building, MapPin, Bus, FileText, Download } from 'lucide-react';
import { Badge } from '../components/ui/badge';

const ProductsShowcase = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showAllProducts, setShowAllProducts] = useState(false);

  // Featured Products για το slider
  const featuredProducts = [
    {
      id: 1,
      title: 'Μεταλλικές Πινακίδες Ονοματοθεσίας Οδών',
      description: 'Κλασική αισθητική με σύγχρονη ανθεκτικότητα. Υψηλής ποιότητας υλικά με δυνατότητα QR code.',
      category: 'Κτηριακή Σήμανση',
      image: 'https://images.unsplash.com/photo-1611095564732-9c2e8e4b6c2c?w=800&h=600&fit=crop',
      featured: true
    },
    {
      id: 2,
      title: 'Γραφικά Οδοστρώματος',
      description: 'Καινοτόμες και οπτικά εντυπωσιακές λύσεις που μεταμορφώνουν την εμφάνιση του οδοστρώματος.',
      category: 'Ειδικές Κατασκευές',
      image: 'https://images.unsplash.com/photo-1569437061241-a848be43cc82?w=800&h=600&fit=crop',
      featured: true
    },
    {
      id: 3,
      title: 'Ειδικές Κατασκευές για Πάρκα & Πλατείες',
      description: 'Ενσωμάτωση στο φυσικό ή αστικό περιβάλλον με προσαρμοσμένα σχέδια.',
      category: 'Ειδικές Κατασκευές',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop',
      featured: true
    },
    {
      id: 4,
      title: 'Σήμανση Κτηριακών Εγκαταστάσεων',
      description: 'Καθαρότητα, λειτουργικότητα και αισθητική για εύκολη πλοήγηση σε πολύπλοκα κτίρια.',
      category: 'Κτηριακή Σήμανση',
      image: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=800&h=600&fit=crop',
      featured: true
    },
    {
      id: 5,
      title: 'Σήμανση Μέσων Μαζικής Μεταφοράς',
      description: 'Σύγχρονες πινακίδες με QR codes που βελτιώνουν την εμπειρία των πολιτών.',
      category: 'Οδική Σήμανση',
      image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=800&h=600&fit=crop',
      featured: true
    }
  ];

  // Categories
  const categories = [
    {
      id: 'road',
      name: 'Οδική Σήμανση',
      icon: MapPin,
      description: 'Πινακίδες για ασφαλή και οργανωμένη κυκλοφορία',
      count: 50,
      color: 'from-blue-500 to-blue-600'
    },
    {
      id: 'building',
      name: 'Κτηριακή Σήμανση',
      icon: Building,
      description: 'Καθοδήγηση και οργάνωση εντός κτιρίων',
      count: 35,
      color: 'from-purple-500 to-purple-600'
    },
    {
      id: 'special',
      name: 'Ειδικές Κατασκευές',
      icon: Package,
      description: 'Μοναδικές λύσεις για κάθε ανάγκη',
      count: 25,
      color: 'from-green-500 to-green-600'
    },
    {
      id: 'transport',
      name: 'Μέσα Μεταφοράς',
      icon: Bus,
      description: 'Σήμανση για λεωφορεία, ταξί και σταθμούς',
      count: 20,
      color: 'from-orange-500 to-orange-600'
    },
    {
      id: 'signs',
      name: 'Πινακίδες & Επιγραφές',
      icon: FileText,
      description: 'Επαγγελματικές επιγραφές για κάθε χώρο',
      count: 40,
      color: 'from-red-500 to-red-600'
    }
  ];

  // All Products
  const allProducts = [
    // Οδική Σήμανση
    {
      id: 11,
      title: 'Πινακίδες STOP',
      category: 'road',
      categoryName: 'Οδική Σήμανση',
      description: 'Ρυθμιστικές πινακίδες υψηλής ποιότητας',
      specs: 'Αντανακλαστικότητα τύπου I, II, III',
      image: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=400&h=300&fit=crop'
    },
    {
      id: 12,
      title: 'Πινακίδες Κατεύθυνσης',
      category: 'road',
      categoryName: 'Οδική Σήμανση',
      description: 'Για πόλεις, οικισμούς και αξιοθέατα',
      specs: 'Προσαρμόσιμες διαστάσεις',
      image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400&h=300&fit=crop'
    },
    {
      id: 21,
      title: 'Πινακίδες Ορίων Ταχύτητας',
      category: 'road',
      categoryName: 'Οδική Σήμανση',
      description: 'Ρυθμιστικές πινακίδες 30, 50, 80 km/h',
      specs: 'Διαστάσεις 45cm, 60cm, 90cm',
      image: 'https://images.unsplash.com/photo-1502444330042-d1a1ddf9bb5b?w=400&h=300&fit=crop'
    },
    {
      id: 22,
      title: 'Πινακίδες Αναγγελίας Κινδύνου',
      category: 'road',
      categoryName: 'Οδική Σήμανση',
      description: 'Προειδοποίηση για επικίνδυνες στροφές, πεζούς',
      specs: 'Τριγωνικές με αντανακλαστικό',
      image: 'https://images.unsplash.com/photo-1569163139394-de4798aa62b6?w=400&h=300&fit=crop'
    },
    {
      id: 23,
      title: 'Πινακίδες Πληροφοριακές',
      category: 'road',
      categoryName: 'Οδική Σήμανση',
      description: 'Για αεροδρόμια, νοσοκομεία, χώρους στάθμευσης',
      specs: 'Μπλε φόντο με λευκά γράμματα',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400&h=300&fit=crop'
    },
    // Κτηριακή Σήμανση
    {
      id: 13,
      title: 'Αριθμοθεσία Δωματίων',
      category: 'building',
      categoryName: 'Κτηριακή Σήμανση',
      description: 'Σήμανση για ξενοδοχεία και γραφεία',
      specs: 'Braille & αντανακλαστικό',
      image: 'https://images.unsplash.com/photo-1582719471137-c3967ffb1c42?w=400&h=300&fit=crop'
    },
    {
      id: 14,
      title: 'Πινακίδες WC',
      category: 'building',
      categoryName: 'Κτηριακή Σήμανση',
      description: 'Σαφείς και λειτουργικές πινακίδες',
      specs: 'Αλουμίνιο & plexi glass',
      image: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=400&h=300&fit=crop'
    },
    {
      id: 31,
      title: 'Πινακίδες Κατεύθυνσης Εσωτερικών Χώρων',
      category: 'building',
      categoryName: 'Κτηριακή Σήμανση',
      description: 'Για νοσοκομεία, πανεπιστήμια, δημόσια κτίρια',
      specs: 'Modular σύστημα',
      image: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=400&h=300&fit=crop'
    },
    {
      id: 32,
      title: 'Πινακίδες Ασφαλείας',
      category: 'building',
      categoryName: 'Κτηριακή Σήμανση',
      description: 'Έξοδοι κινδύνου, πυροσβεστήρες',
      specs: 'Φωσφορούχα υλικά',
      image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=400&h=300&fit=crop'
    },
    // Ειδικές Κατασκευές
    {
      id: 16,
      title: 'Πινακίδες Πάρκων',
      category: 'special',
      categoryName: 'Ειδικές Κατασκευές',
      description: 'Ξύλινες κατασκευές για φυσικούς χώρους',
      specs: 'Οικολογικά υλικά',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop'
    },
    {
      id: 41,
      title: 'Γραφικά Οδοστρώματος',
      category: 'special',
      categoryName: 'Ειδικές Κατασκευές',
      description: 'Θέσεις στάθμευσης, ποδηλατόδρομοι',
      specs: 'Ανθεκτικά χρώματα',
      image: 'https://images.unsplash.com/photo-1569437061241-a848be43cc82?w=400&h=300&fit=crop'
    },
    {
      id: 42,
      title: 'Πινακίδες Τουριστικών Αξιοθέατων',
      category: 'special',
      categoryName: 'Ειδικές Κατασκευές',
      description: 'Με QR codes για ιστορικές πληροφορίες',
      specs: 'Προσαρμοσμένο design',
      image: 'https://images.unsplash.com/photo-1529260830199-42c24126f198?w=400&h=300&fit=crop'
    },
    // Μέσα Μεταφοράς
    {
      id: 15,
      title: 'Στάσεις Λεωφορείων',
      category: 'transport',
      categoryName: 'Μέσα Μεταφοράς',
      description: 'Πινακίδες με δρομολόγια και QR codes',
      specs: 'Φωτοβολταϊκή επιλογή',
      image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=400&h=300&fit=crop'
    },
    {
      id: 51,
      title: 'Στάσεις Ταξί',
      category: 'transport',
      categoryName: 'Μέσα Μεταφοράς',
      description: 'Σαφής σήμανση για taxi stands',
      specs: 'Φωτιζόμενες επιλογές',
      image: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=400&h=300&fit=crop'
    },
    // Πινακίδες & Επιγραφές
    {
      id: 61,
      title: 'Επιγραφές Δήμων',
      category: 'signs',
      categoryName: 'Πινακίδες & Επιγραφές',
      description: 'Για δημαρχεία και δημόσιες υπηρεσίες',
      specs: 'Κομψό και επίσημο design',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400&h=300&fit=crop'
    },
    {
      id: 62,
      title: 'Επιγραφές Σχολείων',
      category: 'signs',
      categoryName: 'Πινακίδες & Επιγραφές',
      description: 'Για δημοτικά, νηπιαγωγεία, γυμνάσια',
      specs: 'Χρωματιστές και ελκυστικές',
      image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=300&fit=crop'
    },
    {
      id: 63,
      title: 'Επιγραφές Μουσείων',
      category: 'signs',
      categoryName: 'Πινακίδες & Επιγραφές',
      description: 'Για πολιτιστικούς χώρους και μνημεία',
      specs: 'Κλασικό ή σύγχρονο στυλ',
      image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&h=300&fit=crop'
    }
  ];

  // Popular Products (subset)
  const popularProducts = allProducts.slice(0, 6);

  // Auto-advance slider
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % featuredProducts.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [featuredProducts.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % featuredProducts.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + featuredProducts.length) % featuredProducts.length);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100">
      {/* Hero Slider - Featured Products */}
      <section className="relative h-[600px] overflow-hidden bg-slate-900">
        <div className="absolute inset-0">
          {featuredProducts.map((product, index) => (
            <div
              key={product.id}
              className={`absolute inset-0 transition-opacity duration-1000 ${
                index === currentSlide ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <img
                src={product.image}
                alt={product.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-900/70 to-transparent" />
            </div>
          ))}
        </div>

        <div className="relative container mx-auto px-4 h-full flex items-center">
          <div className="max-w-2xl text-white">
            <Badge className="mb-4 bg-blue-600 text-white">
              {featuredProducts[currentSlide].category}
            </Badge>
            <h1 className="text-5xl font-bold mb-6 leading-tight">
              {featuredProducts[currentSlide].title}
            </h1>
            <p className="text-xl text-slate-200 mb-8 leading-relaxed">
              {featuredProducts[currentSlide].description}
            </p>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 text-lg">
              Μάθετε Περισσότερα
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* Slider Controls */}
        <div className="absolute bottom-8 right-8 flex space-x-3">
          <Button
            onClick={prevSlide}
            variant="outline"
            size="icon"
            className="bg-white/20 backdrop-blur-sm border-white/30 text-white hover:bg-white/30"
          >
            <ChevronLeft className="h-5 w-5" />
          </Button>
          <Button
            onClick={nextSlide}
            variant="outline"
            size="icon"
            className="bg-white/20 backdrop-blur-sm border-white/30 text-white hover:bg-white/30"
          >
            <ChevronRight className="h-5 w-5" />
          </Button>
        </div>

        {/* Slider Indicators */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2">
          {featuredProducts.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === currentSlide ? 'w-8 bg-white' : 'w-2 bg-white/50'
              }`}
            />
          ))}
        </div>
      </section>

      {/* Categories Gallery */}
      <section className="py-20 container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">
            Κατηγορίες Προϊόντων
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Εξερευνήστε τη μεγάλη γκάμα λύσεων σήμανσης που προσφέρουμε
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category) => {
            const Icon = category.icon;
            const isSelected = selectedCategory === category.id;
            return (
              <Card
                key={category.id}
                onClick={() => {
                  setSelectedCategory(category.id);
                  setShowAllProducts(true);
                  // Scroll to products section
                  setTimeout(() => {
                    document.getElementById('products-grid')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }, 100);
                }}
                className={`group cursor-pointer overflow-hidden border-2 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 ${
                  isSelected ? 'border-blue-500 shadow-xl' : 'border-slate-200 hover:border-blue-400'
                }`}
              >
                <div className={`h-2 bg-gradient-to-r ${category.color}`} />
                <div className="p-8">
                  <div className={`inline-flex p-4 rounded-xl bg-gradient-to-br ${category.color} mb-6 group-hover:scale-110 transition-transform duration-300 ${
                    isSelected ? 'scale-110' : ''
                  }`}>
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-3">
                    {category.name}
                  </h3>
                  <p className="text-slate-600 mb-4 leading-relaxed">
                    {category.description}
                  </p>
                  <div className="flex items-center justify-between pt-4 border-t border-slate-200">
                    <span className="text-sm text-slate-500">
                      {allProducts.filter(p => p.category === category.id).length} προϊόντα
                    </span>
                    <ArrowRight className="h-5 w-5 text-blue-600 group-hover:translate-x-2 transition-transform duration-300" />
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Filtered Products Grid */}
      {showAllProducts && (
        <section id="products-grid" className="py-20 bg-slate-50">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between mb-12">
              <div>
                <h2 className="text-4xl font-bold text-slate-900 mb-2">
                  {selectedCategory === 'all' 
                    ? 'Όλα τα Προϊόντα' 
                    : categories.find(c => c.id === selectedCategory)?.name}
                </h2>
                <p className="text-slate-600">
                  {allProducts.filter(p => selectedCategory === 'all' || p.category === selectedCategory).length} προϊόντα διαθέσιμα
                </p>
              </div>
              <Button
                variant="outline"
                onClick={() => {
                  setSelectedCategory('all');
                  setShowAllProducts(false);
                }}
                className="border-slate-300"
              >
                Επιστροφή
              </Button>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {allProducts
                .filter(product => selectedCategory === 'all' || product.category === selectedCategory)
                .map((product) => (
                  <Card
                    key={product.id}
                    className="overflow-hidden border border-slate-200 hover:shadow-xl transition-all duration-300 group"
                  >
                    <div className="h-48 overflow-hidden bg-slate-100">
                      <img
                        src={product.image}
                        alt={product.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-5">
                      <Badge className="mb-3 bg-slate-100 text-slate-700 text-xs">
                        {product.categoryName}
                      </Badge>
                      <h3 className="text-lg font-bold text-slate-900 mb-2">
                        {product.title}
                      </h3>
                      <p className="text-slate-600 mb-3 text-sm leading-relaxed line-clamp-2">
                        {product.description}
                      </p>
                      <div className="pt-3 border-t border-slate-200">
                        <p className="text-xs text-slate-500 mb-3">
                          <span className="font-semibold">Προδιαγραφές:</span> {product.specs}
                        </p>
                        <Button
                          variant="outline"
                          size="sm"
                          className="w-full border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white"
                        >
                          Ζητήστε Προσφορά
                        </Button>
                      </div>
                    </div>
                  </Card>
                ))}
            </div>
          </div>
        </section>
      )}

      {/* Popular Products Showcase */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-blue-100 text-blue-700">Δημοφιλή Προϊόντα</Badge>
            <h2 className="text-4xl font-bold text-slate-900 mb-4">
              Τα Πιο Αναζητούμενα Προϊόντα
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Ανακαλύψτε τις πιο δημοφιλείς λύσεις σήμανσης από τους πελάτες μας
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {popularProducts.map((product) => (
              <Card
                key={product.id}
                className="overflow-hidden border border-slate-200 hover:shadow-xl transition-all duration-300 group"
              >
                <div className="h-48 bg-gradient-to-br from-blue-50 to-slate-100 flex items-center justify-center group-hover:from-blue-100 group-hover:to-slate-200 transition-colors duration-300">
                  <Package className="h-20 w-20 text-blue-600 opacity-20" />
                </div>
                <div className="p-6">
                  <Badge className="mb-3 bg-slate-100 text-slate-700">
                    {product.category}
                  </Badge>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">
                    {product.title}
                  </h3>
                  <p className="text-slate-600 mb-4 text-sm leading-relaxed">
                    {product.description}
                  </p>
                  <div className="pt-4 border-t border-slate-200">
                    <p className="text-xs text-slate-500 mb-3">
                      <span className="font-semibold">Προδιαγραφές:</span> {product.specs}
                    </p>
                    <Button
                      variant="outline"
                      className="w-full border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white"
                    >
                      Ζητήστε Προσφορά
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Χρειάζεστε Προσαρμοσμένη Λύση;
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Επικοινωνήστε μαζί μας για να δημιουργήσουμε την ιδανική λύση σήμανσης για το έργο σας
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              className="bg-white text-blue-600 hover:bg-blue-50 px-8 py-6 text-lg shadow-xl"
              onClick={() => window.location.href = 'mailto:georgiosdrimalas@hotmail.gr'}
            >
              Επικοινωνήστε Μαζί Μας
            </Button>
            <div className="text-center">
              <Button
                className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white px-8 py-6 text-lg shadow-2xl hover:shadow-green-500/50 transition-all duration-300 font-semibold"
                onClick={() => {
                  const link = document.createElement('a');
                  link.href = '/ΚΑΤΑΛΟΓΟΣ_OPTIKI_2025.pdf';
                  link.download = 'ΚΑΤΑΛΟΓΟΣ_OPTIKI_2025.pdf';
                  document.body.appendChild(link);
                  link.click();
                  document.body.removeChild(link);
                }}
              >
                <Download className="mr-2 h-6 w-6 animate-bounce" />
                Κατεβάστε Κατάλογο
              </Button>
              <p className="text-sm text-blue-100 mt-3 flex items-center justify-center">
                <span className="inline-block w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></span>
                Πλήρης κατάλογος προϊόντων σε PDF (20.8 MB)
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProductsShowcase;