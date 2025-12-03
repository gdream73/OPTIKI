import React from 'react';
import { QRCodeCanvas } from 'qrcode.react';

const SimplePrintCard = ({ data }) => {
  return (
    <div id="simple-print-card" style={{
      display: 'none',
      width: '210mm',
      height: '280mm',
      maxHeight: '280mm',
      background: '#ffffff',
      padding: '0',
      boxSizing: 'border-box',
      position: 'relative',
      fontFamily: "'Poppins', Arial, sans-serif",
      overflow: 'hidden'
    }}>
      {/* Background Image - Grayscale */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        backgroundImage: 'url(https://customer-assets.emergentagent.com/job_optiki-mgmt/artifacts/laaerlhy_1234.jpg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        filter: 'grayscale(100%) brightness(1.1)',
        opacity: '0.15',
        zIndex: 0
      }}></div>
      
      {/* Content Overlay */}
      <div style={{
        position: 'relative',
        zIndex: 1,
        padding: '30px',
        height: '100%',
        display: 'flex',
        flexDirection: 'column'
      }}>
        {/* Logo & Header */}
        <div style={{
          textAlign: 'center',
          marginBottom: '35px',
          background: 'rgba(255, 255, 255, 0.95)',
          padding: '25px',
          borderRadius: '15px',
          boxShadow: '0 10px 30px rgba(0,0,0,0.15)'
        }}>
          <img 
            src="/optiki_logo.png" 
            alt="Optiki Logo" 
            style={{
              width: '220px',
              height: 'auto',
              display: 'block',
              margin: '0 auto 15px auto'
            }}
          />
          <div style={{
            color: '#0f766e',
            fontSize: '20px',
            fontWeight: '700',
            marginTop: '10px'
          }}>
            {data.description}
          </div>
        </div>

      {/* Content */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '20px',
        marginTop: '30px'
      }}>
        {/* Contact */}
        <div style={{
          background: 'rgba(255,255,255,0.95)',
          padding: '20px',
          borderRadius: '12px',
          boxShadow: '0 8px 20px rgba(0,0,0,0.15)'
        }}>
          <h3 style={{
            color: '#1e40af',
            fontSize: '16px',
            marginBottom: '15px',
            fontWeight: '700'
          }}>
            📞 ΕΠΙΚΟΙΝΩΝΙΑ
          </h3>
          <div style={{ marginBottom: '12px' }}>
            <div style={{ fontSize: '10px', color: '#64748b', marginBottom: '2px' }}>EMAIL</div>
            <div style={{ fontSize: '12px', fontWeight: '700', color: '#0f172a' }}>{data.email}</div>
          </div>
          <div style={{ marginBottom: '12px' }}>
            <div style={{ fontSize: '10px', color: '#64748b', marginBottom: '2px' }}>ΤΗΛΕΦΩΝΟ</div>
            <div style={{ fontSize: '12px', fontWeight: '700', color: '#0f172a' }}>{data.phone}</div>
          </div>
          <div>
            <div style={{ fontSize: '10px', color: '#64748b', marginBottom: '2px' }}>WEBSITE</div>
            <div style={{ fontSize: '12px', fontWeight: '700', color: '#0f172a' }}>{data.website}</div>
          </div>
        </div>

        {/* QR */}
        <div style={{
          background: 'rgba(255,255,255,0.95)',
          padding: '20px',
          borderRadius: '12px',
          textAlign: 'center',
          boxShadow: '0 8px 20px rgba(0,0,0,0.15)'
        }}>
          <div style={{
            background: 'white',
            padding: '15px',
            borderRadius: '10px',
            display: 'inline-block',
            marginBottom: '10px'
          }}>
            <QRCodeCanvas 
              value={data.qrCodeUrl}
              size={120}
              level="H"
            />
          </div>
          <div style={{
            color: '#1e40af',
            fontSize: '14px',
            fontWeight: '700',
            marginTop: '8px'
          }}>
            Σκανάρετε εδώ!
          </div>
          <div style={{
            color: '#64748b',
            fontSize: '11px',
            marginTop: '6px',
            lineHeight: '1.4'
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
        padding: '15px',
        borderRadius: '12px',
        textAlign: 'center',
        marginTop: '25px',
        boxShadow: '0 8px 20px rgba(0,0,0,0.15)'
      }}>
        <div style={{
          color: '#1e40af',
          fontSize: '12px',
          fontWeight: '600'
        }}>
          🏛️ Κτηριακές & Αστικές Εφαρμογές • Μελέτη • Σχεδιασμός • Κατασκευή
        </div>
        <div style={{
          color: '#64748b',
          fontSize: '10px',
          marginTop: '4px'
        }}>
          © 2025 Optiki.eu
        </div>
      </div>
    </div>
  );
};

export default SimplePrintCard;
