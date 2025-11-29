import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';

export const generatePDF = async (companyData) => {
  try {
    // Load the logo first with better error handling
    let logoDataUrl = '';
    
    console.log('Starting logo load...');
    try {
      const response = await fetch('/optiki_logo.png');
      if (!response.ok) {
        throw new Error('Logo fetch failed');
      }
      const blob = await response.blob();
      
      // Convert blob to base64
      logoDataUrl = await new Promise((resolve) => {
        const reader = new FileReader();
        reader.onloadend = () => {
          console.log('Logo loaded successfully, size:', reader.result.length);
          resolve(reader.result);
        };
        reader.onerror = () => {
          console.error('FileReader error');
          resolve('');
        };
        reader.readAsDataURL(blob);
      });
    } catch (error) {
      console.error('Failed to load logo:', error);
    }
    
    console.log('Logo data URL exists:', !!logoDataUrl);

    // Create a temporary container for the PDF content
    const container = document.createElement('div');
    container.style.position = 'absolute';
    container.style.left = '-9999px';
    container.style.width = '210mm'; // A4 width
    container.style.padding = '15mm';
    container.style.background = 'white';
    document.body.appendChild(container);

    // Create the content with better design
    container.innerHTML = `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;">
        <!-- Elegant Header with gradient and decorative elements -->
        <div style="background: linear-gradient(135deg, #1e40af 0%, #2563eb 50%, #3b82f6 100%); padding: 45px 40px; border-radius: 16px; margin-bottom: 35px; position: relative; overflow: hidden; box-shadow: 0 10px 30px rgba(37, 99, 235, 0.3);">
          <!-- Decorative circles -->
          <div style="position: absolute; top: -50px; right: -50px; width: 200px; height: 200px; background: rgba(255, 255, 255, 0.08); border-radius: 50%;"></div>
          <div style="position: absolute; bottom: -30px; left: -30px; width: 150px; height: 150px; background: rgba(255, 255, 255, 0.06); border-radius: 50%;"></div>
          
          <div style="position: relative; z-index: 10;">
            <!-- Logo Container -->
            <div style="background: white; padding: 18px 28px; display: inline-block; border-radius: 12px; margin-bottom: 25px; box-shadow: 0 8px 16px rgba(0,0,0,0.15);">
              <div id="logo-container" style="min-height: 60px; display: flex; align-items: center; justify-content: center;">
                ${logoDataUrl ? `<img src="${logoDataUrl}" style="height: 50px; width: auto; display: block;" alt="Optiki Logo" />` : '<div style="color: #2563eb; font-weight: 900; font-size: 38px; font-family: Arial, sans-serif; letter-spacing: -1px;">optiki.eu</div>'}
              </div>
            </div>
            <p style="color: #dbeafe; font-size: 24px; margin: 0; font-weight: 600; letter-spacing: 0.5px;">${companyData.description}</p>
          </div>
        </div>

        <!-- Content Grid with modern design -->
        <div style="display: grid; grid-template-columns: 1.2fr 0.8fr; gap: 45px; margin-bottom: 35px;">
          <!-- Left Column - Contact Info with cards -->
          <div>
            <div style="background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%); padding: 25px; border-radius: 12px; border-left: 4px solid #2563eb; margin-bottom: 25px;">
              <h3 style="color: #1e40af; font-size: 15px; font-weight: 700; text-transform: uppercase; letter-spacing: 1.2px; margin: 0 0 20px 0;">📞 Στοιχεία Επικοινωνίας</h3>
              
              <div style="margin-bottom: 18px; padding: 12px; background: white; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.05);">
                <div style="display: flex; align-items: center;">
                  <div style="background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%); padding: 10px; border-radius: 8px; margin-right: 14px; min-width: 40px; text-align: center;">
                    <span style="color: white; font-size: 20px;">✉</span>
                  </div>
                  <div>
                    <p style="color: #64748b; font-size: 11px; margin: 0 0 3px 0; text-transform: uppercase; letter-spacing: 0.5px;">Email</p>
                    <p style="color: #0f172a; font-size: 16px; font-weight: 600; margin: 0;">${companyData.email}</p>
                  </div>
                </div>
              </div>

              <div style="margin-bottom: 18px; padding: 12px; background: white; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.05);">
                <div style="display: flex; align-items: center;">
                  <div style="background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%); padding: 10px; border-radius: 8px; margin-right: 14px; min-width: 40px; text-align: center;">
                    <span style="color: white; font-size: 20px;">☎</span>
                  </div>
                  <div>
                    <p style="color: #64748b; font-size: 11px; margin: 0 0 3px 0; text-transform: uppercase; letter-spacing: 0.5px;">Τηλέφωνο</p>
                    <p style="color: #0f172a; font-size: 16px; font-weight: 600; margin: 0;">${companyData.phone}</p>
                  </div>
                </div>
              </div>

              <div style="padding: 12px; background: white; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.05);">
                <div style="display: flex; align-items: center;">
                  <div style="background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%); padding: 10px; border-radius: 8px; margin-right: 14px; min-width: 40px; text-align: center;">
                    <span style="color: white; font-size: 20px;">🌐</span>
                  </div>
                  <div>
                    <p style="color: #64748b; font-size: 11px; margin: 0 0 3px 0; text-transform: uppercase; letter-spacing: 0.5px;">Website</p>
                    <p style="color: #0f172a; font-size: 16px; font-weight: 600; margin: 0;">${companyData.website}</p>
                  </div>
                </div>
              </div>
            </div>

            <div style="background: linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%); padding: 25px; border-radius: 12px; border-left: 4px solid #10b981;">
              <h3 style="color: #0f766e; font-size: 15px; font-weight: 700; text-transform: uppercase; letter-spacing: 1.2px; margin: 0 0 15px 0;">🏢 Υπηρεσίες</h3>
              <p style="color: #1e293b; font-size: 15px; line-height: 1.8; margin: 0; font-weight: 400;">${companyData.fullDescription}</p>
            </div>
          </div>

          <!-- Right Column - QR Code with elegant design -->
          <div style="display: flex; flex-direction: column; align-items: center; justify-content: center;">
            <div style="background: linear-gradient(135deg, #ffffff 0%, #f8fafc 100%); padding: 30px; border-radius: 16px; box-shadow: 0 10px 30px rgba(0,0,0,0.12); border: 3px solid #e0e7ff;">
              <div id="qr-code-container" style="background: white; padding: 15px; border-radius: 12px;">
                <div id="qr-placeholder" style="width: 200px; height: 200px; background: white;"></div>
              </div>
            </div>
            <div style="margin-top: 20px; text-align: center; background: linear-gradient(135deg, #10b981 0%, #059669 100%); padding: 12px 20px; border-radius: 8px; box-shadow: 0 4px 12px rgba(16, 185, 129, 0.3);">
              <p style="color: white; font-size: 14px; margin: 0; line-height: 1.6; font-weight: 700;">
                📥 Σαρώστε για να δείτε<br />την ψηφιακή μας κάρτα
              </p>
            </div>
            <p style="color: #64748b; font-size: 11px; margin-top: 12px; text-align: center; line-height: 1.4;">
              Πλήρης κατάλογος προϊόντων<br />σε ψηφιακή μορφή
            </p>
          </div>
        </div>

        <!-- Elegant Footer with branding -->
        <div style="background: linear-gradient(135deg, #1e40af 0%, #2563eb 100%); padding: 25px; border-radius: 12px; text-align: center; margin-top: 20px; box-shadow: 0 4px 12px rgba(37, 99, 235, 0.2);">
          <p style="color: #dbeafe; font-size: 13px; margin: 0 0 8px 0; font-weight: 500; letter-spacing: 0.5px;">🏛️ Κτηριακές & Αστικές Εφαρμογές Πληροφοριακών Πινακίδων</p>
          <p style="color: #93c5fd; font-size: 11px; margin: 0;">© 2025 Optiki.eu - Μελέτη, Σχεδιασμός & Κατασκευή</p>
        </div>
      </div>
    `;

    // Generate QR code using dynamic import
    const QRCode = await import('qrcode');
    const qrCodeUrl = companyData.qrCodeUrl || `https://${companyData.website}`;
    const qrDataUrl = await QRCode.default.toDataURL(qrCodeUrl, {
      width: 200,
      margin: 2,
      color: {
        dark: '#000000',
        light: '#FFFFFF'
      }
    });

    // Insert QR code
    const qrPlaceholder = container.querySelector('#qr-placeholder');
    const qrImg = document.createElement('img');
    qrImg.src = qrDataUrl;
    qrImg.style.width = '200px';
    qrImg.style.height = '200px';
    qrPlaceholder.innerHTML = '';
    qrPlaceholder.appendChild(qrImg);

    // Wait for images to load (increased timeout for logo)
    console.log('Waiting for images to load...');
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Convert to canvas with onclone callback to ensure images are loaded
    const canvas = await html2canvas(container, {
      scale: 2,
      useCORS: true,
      allowTaint: true,
      backgroundColor: '#ffffff',
      logging: true,
      onclone: (clonedDoc) => {
        console.log('Cloned document for rendering');
        
        // Find logo container in cloned document
        const logoContainer = clonedDoc.querySelector('#logo-container');
        if (logoContainer) {
          const img = logoContainer.querySelector('img');
          if (img && img.src) {
            console.log('Logo image found in cloned doc, src length:', img.src.length);
            // Force the image to be visible
            img.style.display = 'block';
            img.style.opacity = '1';
          } else {
            console.log('Logo image not found in cloned doc, using text fallback');
            // If image failed, ensure text fallback is visible
            logoContainer.innerHTML = '<div style="color: #2563eb; font-weight: 900; font-size: 38px; font-family: Arial, sans-serif; letter-spacing: -1px;">optiki.eu</div>';
          }
        }
        
        // Ensure QR code is visible
        const qrContainer = clonedDoc.querySelector('#qr-placeholder');
        if (qrContainer) {
          const qrImg = qrContainer.querySelector('img');
          if (qrImg) {
            console.log('QR code found in cloned doc');
            qrImg.style.display = 'block';
          }
        }
      }
    });

    // Create PDF
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4'
    });

    const imgWidth = 210; // A4 width in mm
    const imgHeight = (canvas.height * imgWidth) / canvas.width;
    
    pdf.addImage(
      canvas.toDataURL('image/png'),
      'PNG',
      0,
      0,
      imgWidth,
      imgHeight,
      undefined,
      'FAST'
    );

    // Save PDF
    pdf.save(`Optiki_Business_Card_${new Date().getTime()}.pdf`);

    // Cleanup
    document.body.removeChild(container);

    return true;
  } catch (error) {
    console.error('Error generating PDF:', error);
    throw error;
  }
};