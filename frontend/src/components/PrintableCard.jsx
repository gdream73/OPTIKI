import React from 'react';
import { QRCodeCanvas } from 'qrcode.react';
import './PrintableCard.css';

const PrintableCard = ({ data }) => {
  return (
    <div className="printable-card" id="printable-card">
      {/* Dynamic Background */}
      <div className="print-dynamic-background"></div>
      
      {/* Decorative Patterns */}
      <div className="print-pattern-overlay">
        <div className="print-circle print-circle-1"></div>
        <div className="print-circle print-circle-2"></div>
        <div className="print-circle print-circle-3"></div>
      </div>
      
      {/* Content */}
      <div className="print-content">
        {/* Header */}
        <div className="print-header">
          <div className="print-logo-box">
            <div className="print-logo-text">optiki.eu</div>
          </div>
          <div className="print-tagline">{data.description}</div>
        </div>
        
        {/* Main Content */}
        <div className="print-main-content">
          {/* Contact Info */}
          <div className="print-contact-section">
            <div className="print-contact-title">📞 ΕΠΙΚΟΙΝΩΝΙΑ</div>
            
            <div className="print-contact-item">
              <div className="print-contact-icon">✉️</div>
              <div className="print-contact-text">
                <div className="print-contact-label">EMAIL</div>
                <div className="print-contact-value">{data.email}</div>
              </div>
            </div>
            
            <div className="print-contact-item">
              <div className="print-contact-icon">📱</div>
              <div className="print-contact-text">
                <div className="print-contact-label">ΤΗΛΕΦΩΝΟ</div>
                <div className="print-contact-value">{data.phone}</div>
              </div>
            </div>
            
            <div className="print-contact-item">
              <div className="print-contact-icon">🌐</div>
              <div className="print-contact-text">
                <div className="print-contact-label">WEBSITE</div>
                <div className="print-contact-value">{data.website}</div>
              </div>
            </div>
          </div>
          
          {/* QR Code */}
          <div className="print-qr-section">
            <div className="print-qr-box">
              <QRCodeCanvas 
                value={data.qrCodeUrl || `https://${data.website}`}
                size={180}
                level="H"
                includeMargin={false}
              />
            </div>
            <div className="print-qr-text">Σκανάρετε εδώ!</div>
            <div className="print-qr-subtext">
              Στοιχεία επικοινωνίας,<br />
              κατάλογο προϊόντων<br />
              & περισσότερα
            </div>
          </div>
        </div>
        
        {/* Footer */}
        <div className="print-footer">
          <div className="print-footer-text">🏛️ Κτηριακές & Αστικές Εφαρμογές • Μελέτη • Σχεδιασμός • Κατασκευή</div>
          <div className="print-footer-year">© 2025 Optiki.eu</div>
        </div>
      </div>
    </div>
  );
};

export default PrintableCard;
