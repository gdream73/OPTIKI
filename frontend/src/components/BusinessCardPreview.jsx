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
        {/* Header with petrol gradient */}
        <div 
          className="relative p-8 pb-12 bg-gradient-to-br from-teal-600 via-cyan-700 to-teal-800"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500 rounded-full opacity-10 -mr-32 -mt-32" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-teal-900 rounded-full opacity-10 -ml-24 -mb-24" />
          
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
            <h1 className="text-white text-3xl font-bold mb-2 drop-shadow-lg">
              ΔΡΙΜΑΛΑΣ ΗΛ. ΓΕΩΡΓΙΟΣ
            </h1>
            
            <p className="text-cyan-100 text-lg font-semibold drop-shadow-md">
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
                    <Phone className="h-5 w-5 text-teal-600 mt-0.5" />
                    <div>
                      <p className="text-xs text-slate-500">Τηλέφωνο</p>
                      <p className="text-sm font-medium text-slate-900">{data.phone}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <Globe className="h-5 w-5 text-teal-600 mt-0.5" />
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
