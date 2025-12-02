import React, { useRef } from 'react';
import { Card } from './ui/card';
import { QRCodeCanvas } from 'qrcode.react';
import { Mail, Phone, Globe } from 'lucide-react';

const BusinessCardPreview = ({ data }) => {
  const cardRef = useRef(null);

  return (
    <div className="space-y-4">
      <Card 
        ref={cardRef}
        id="business-card"
        className="overflow-hidden shadow-2xl border-2 border-slate-200 bg-white"
      >
        {/* Header with gradient and background image */}
        <div 
          className="relative p-8 pb-12"
          style={{
            backgroundImage: 'linear-gradient(135deg, rgba(37, 99, 235, 0.92) 0%, rgba(29, 78, 216, 0.92) 50%, rgba(30, 64, 175, 0.92) 100%), url(https://customer-assets.emergentagent.com/job_optiki-card/artifacts/q66bukq7_%CE%95%CE%98%CE%9D%CE%99%CE%9A%CE%9F%CE%A3%20%CE%9A%CE%97%CE%A0%CE%9F%CE%A3.png)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundBlendMode: 'overlay'
          }}
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500 rounded-full opacity-10 -mr-32 -mt-32" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-blue-900 rounded-full opacity-10 -ml-24 -mb-24" />
          
          <div className="relative z-10">
            {/* Logo */}
            <div className="bg-white rounded-lg p-4 inline-block shadow-lg mb-4">
              <img 
                src={data.logo || '/optiki_logo.png'} 
                alt="Optiki Logo" 
                className="h-12 w-auto"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'block';
                }}
              />
              <div className="text-blue-600 font-bold text-2xl px-2" style={{ display: 'none' }}>
                optiki
              </div>
            </div>
            
            <p className="text-blue-100 text-xl font-semibold">
              {data.description}
            </p>
          </div>
        </div>

        {/* Content */}
        <div className="p-8">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Left side - Contact Info */}
            <div className="space-y-6">
              <div>
                <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4">
                  Στοιχεία Επικοινωνίας
                </h3>
                <div className="space-y-3">
                  <div className="flex items-start space-x-3">
                    <Phone className="h-5 w-5 text-blue-600 mt-0.5" />
                    <div>
                      <p className="text-xs text-slate-500">Τηλέφωνο</p>
                      <p className="text-sm font-medium text-slate-900">{data.phone}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <Globe className="h-5 w-5 text-blue-600 mt-0.5" />
                    <div>
                      <p className="text-xs text-slate-500">Website</p>
                      <p className="text-sm font-medium text-slate-900">{data.website}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200">
                <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-3">
                  Υπηρεσίες
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {data.fullDescription}
                </p>
              </div>
            </div>

            {/* Right side - QR Code */}
            <div className="flex flex-col items-center justify-center">
              <div className="bg-white p-6 rounded-xl shadow-lg border-2 border-slate-100">
                <QRCodeCanvas 
                  value={data.qrCodeUrl || `https://${data.website}`}
                  size={180}
                  level="H"
                  includeMargin={true}
                  style={{ height: 'auto', maxWidth: '100%', width: '100%' }}
                />
              </div>
              <p className="text-xs text-slate-500 mt-4 text-center font-semibold">
                Σαρώστε για στοιχεία επικοινωνίας,<br />κατάλογο προϊόντων & περισσότερα
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-slate-50 px-8 py-4 border-t border-slate-200">
          <p className="text-xs text-slate-600 text-center">
            Κτηριακές & Αστικές Εφαρμογές Πληροφοριακών Πινακίδων
          </p>
        </div>
      </Card>
    </div>
  );
};

export default BusinessCardPreview;