import React from 'react';
import { QRCodeCanvas } from 'qrcode.react';

const SimplePrintCard = ({ data }) => {
  return (
    <div id="simple-print-card" style={{
      display: 'none',
      width: '210mm',
      height: '280mm',
      maxHeight: '280mm',
      background: 'linear-gradient(135deg, #1e3a8a 0%, #3b82f6 50%, #60a5fa 100%)',
      padding: '20px',
      boxSizing: 'border-box',
      position: 'relative',
      fontFamily: 'Arial, sans-serif',
      overflow: 'hidden'
    }}>
      {/* Logo */}
      <div style={{
        textAlign: 'center',
        marginBottom: '40px'
      }}>
        <div style={{
          background: 'white',
          display: 'inline-block',
          padding: '20px 35px',
          borderRadius: '15px',
          boxShadow: '0 10px 30px rgba(0,0,0,0.2)'
        }}>
          <div style={{
            color: '#1e40af',
            fontSize: '48px',
            fontWeight: '900',
            fontFamily: 'Georgia, serif'
          }}>
            optiki.eu
          </div>
        </div>
        <div style={{
          color: 'white',
          fontSize: '22px',
          marginTop: '15px',
          fontWeight: '600'
        }}>
          {data.description}
        </div>
      </div>

      {/* Content */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '30px',
        marginTop: '50px'
      }}>
        {/* Contact */}
        <div style={{
          background: 'rgba(255,255,255,0.95)',
          padding: '30px',
          borderRadius: '15px',
          boxShadow: '0 10px 25px rgba(0,0,0,0.15)'
        }}>
          <h3 style={{
            color: '#1e40af',
            fontSize: '20px',
            marginBottom: '20px',
            fontWeight: '700'
          }}>
            📞 ΕΠΙΚΟΙΝΩΝΙΑ
          </h3>
          <div style={{ marginBottom: '15px' }}>
            <div style={{ fontSize: '11px', color: '#64748b', marginBottom: '3px' }}>EMAIL</div>
            <div style={{ fontSize: '14px', fontWeight: '700', color: '#0f172a' }}>{data.email}</div>
          </div>
          <div style={{ marginBottom: '15px' }}>
            <div style={{ fontSize: '11px', color: '#64748b', marginBottom: '3px' }}>ΤΗΛΕΦΩΝΟ</div>
            <div style={{ fontSize: '14px', fontWeight: '700', color: '#0f172a' }}>{data.phone}</div>
          </div>
          <div>
            <div style={{ fontSize: '11px', color: '#64748b', marginBottom: '3px' }}>WEBSITE</div>
            <div style={{ fontSize: '14px', fontWeight: '700', color: '#0f172a' }}>{data.website}</div>
          </div>
        </div>

        {/* QR */}
        <div style={{
          background: 'rgba(255,255,255,0.95)',
          padding: '30px',
          borderRadius: '15px',
          textAlign: 'center',
          boxShadow: '0 10px 25px rgba(0,0,0,0.15)'
        }}>
          <div style={{
            background: 'white',
            padding: '20px',
            borderRadius: '12px',
            display: 'inline-block',
            marginBottom: '15px'
          }}>
            <QRCodeCanvas 
              value={data.qrCodeUrl}
              size={140}
              level="H"
            />
          </div>
          <div style={{
            color: '#1e40af',
            fontSize: '16px',
            fontWeight: '700',
            marginTop: '10px'
          }}>
            Σκανάρετε εδώ!
          </div>
          <div style={{
            color: '#64748b',
            fontSize: '12px',
            marginTop: '8px',
            lineHeight: '1.5'
          }}>
            Στοιχεία επικοινωνίας,<br/>
            κατάλογο προϊόντων<br/>
            & περισσότερα
          </div>
        </div>
      </div>

      {/* Footer */}
      <div style={{
        background: 'rgba(255,255,255,0.95)',
        padding: '20px',
        borderRadius: '15px',
        textAlign: 'center',
        marginTop: '40px',
        boxShadow: '0 10px 25px rgba(0,0,0,0.15)'
      }}>
        <div style={{
          color: '#1e40af',
          fontSize: '14px',
          fontWeight: '600'
        }}>
          🏛️ Κτηριακές & Αστικές Εφαρμογές • Μελέτη • Σχεδιασμός • Κατασκευή
        </div>
        <div style={{
          color: '#64748b',
          fontSize: '11px',
          marginTop: '5px'
        }}>
          © 2025 Optiki.eu
        </div>
      </div>
    </div>
  );
};

export default SimplePrintCard;
