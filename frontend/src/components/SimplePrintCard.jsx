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
          gap: '25px',
          flex: 1
        }}>
          {/* Contact Info */}
          <div style={{
            background: 'rgba(255,255,255,0.95)',
            padding: '30px',
            borderRadius: '15px',
            boxShadow: '0 10px 30px rgba(0,0,0,0.15)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center'
          }}>
            <h3 style={{
              color: '#0f766e',
              fontSize: '22px',
              marginBottom: '25px',
              fontWeight: '700',
              borderBottom: '3px solid #0891b2',
              paddingBottom: '10px'
            }}>
              📞 ΕΠΙΚΟΙΝΩΝΙΑ
            </h3>
            <div style={{ marginBottom: '20px' }}>
              <div style={{ fontSize: '12px', color: '#64748b', marginBottom: '5px', fontWeight: '600' }}>ΤΗΛΕΦΩΝΟ</div>
              <div style={{ fontSize: '18px', fontWeight: '700', color: '#0f766e' }}>{data.phone}</div>
            </div>
            <div>
              <div style={{ fontSize: '12px', color: '#64748b', marginBottom: '5px', fontWeight: '600' }}>WEBSITE</div>
              <div style={{ fontSize: '18px', fontWeight: '700', color: '#0f766e' }}>{data.website}</div>
            </div>
          </div>

          {/* QR Code */}
          <div style={{
            background: 'rgba(255,255,255,0.95)',
            padding: '30px',
            borderRadius: '15px',
            textAlign: 'center',
            boxShadow: '0 10px 30px rgba(0,0,0,0.15)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center'
          }}>
            <div style={{
              background: 'white',
              padding: '20px',
              borderRadius: '15px',
              display: 'inline-block',
              marginBottom: '15px',
              boxShadow: '0 5px 15px rgba(0,0,0,0.1)'
            }}>
              <QRCodeCanvas 
                value={data.qrCodeUrl}
                size={150}
                level="H"
              />
            </div>
            <div style={{
              color: '#0f766e',
              fontSize: '18px',
              fontWeight: '700',
              marginTop: '10px'
            }}>
              Σκανάρετε εδώ!
            </div>
            <div style={{
              color: '#64748b',
              fontSize: '13px',
              marginTop: '8px',
              lineHeight: '1.5'
            }}>
              Ψηφιακή κάρτα,<br/>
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
          marginTop: '25px',
          boxShadow: '0 10px 30px rgba(0,0,0,0.15)'
        }}>
          <div style={{
            color: '#0f766e',
            fontSize: '14px',
            fontWeight: '700'
          }}>
            🏛️ Κτηριακές & Αστικές Εφαρμογές • Μελέτη • Σχεδιασμός • Κατασκευή
          </div>
          <div style={{
            color: '#64748b',
            fontSize: '12px',
            marginTop: '6px',
            fontWeight: '600'
          }}>
            © 2025 Optiki.eu
          </div>
        </div>
      </div>
    </div>
  );
};

export default SimplePrintCard;
