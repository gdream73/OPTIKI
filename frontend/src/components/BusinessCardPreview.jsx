import React, { useRef } from 'react';
import { Card } from './ui/card';
import { QRCodeCanvas } from 'qrcode.react';
import { Phone, Globe } from 'lucide-react';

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
          
          {/* QR Code - Top Right, Small */}
          <div className="absolute top-4 right-4 z-20 bg-white rounded-lg p-2 shadow-lg">
            <QRCodeCanvas 
              value={data.qrCodeUrl}
              size={80}
              level="M"
              includeMargin={false}
            />
          </div>
          
          <div className="relative z-10">
            {/* Logo */}
            <div className="bg-white rounded-lg p-4 inline-block shadow-lg mb-4">
              <img 
                src="/optiki_logo.png" 
                alt="Optiki" 
                className="h-16 w-auto"
              />
            </div>
            
            <h1 className="text-white text-2xl font-bold mb-1 drop-shadow-lg">
              ΔΡΙΜΑΛΑΣ ΗΛ. ΓΕΩΡΓΙΟΣ
            </h1>
            
            <p className="text-blue-100 text-base font-medium drop-shadow-md">
              Εφαρμογές Πληροφοριακών Πινακίδων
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
            </div>

            {/* Right side - Empty for balance */}
            <div></div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default BusinessCardPreview;
