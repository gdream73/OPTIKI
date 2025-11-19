import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';

export const generatePDF = async (companyData) => {
  try {
    // Create a temporary container for the PDF content
    const container = document.createElement('div');
    container.style.position = 'absolute';
    container.style.left = '-9999px';
    container.style.width = '210mm'; // A4 width
    container.style.padding = '20mm';
    container.style.background = 'white';
    document.body.appendChild(container);

    // Create the content
    container.innerHTML = `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;">
        <!-- Header with gradient -->
        <div style="background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 50%, #1e40af 100%); padding: 40px; border-radius: 12px; margin-bottom: 30px; position: relative; overflow: hidden;">
          <div style="position: relative; z-index: 10;">
            <div style="background: white; padding: 20px; display: inline-block; border-radius: 8px; margin-bottom: 20px; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
              <div style="color: #2563eb; font-weight: bold; font-size: 32px; font-family: Arial, sans-serif;">Optiki</div>
            </div>
            <h1 style="color: white; font-size: 42px; font-weight: bold; margin: 0 0 10px 0;">${companyData.name}</h1>
            <p style="color: #bfdbfe; font-size: 22px; margin: 0; font-weight: 500;">${companyData.description}</p>
          </div>
        </div>

        <!-- Content Grid -->
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 40px; margin-bottom: 30px;">
          <!-- Left Column - Contact Info -->
          <div>
            <h3 style="color: #64748b; font-size: 14px; font-weight: 600; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 20px;">Στοιχεία Επικοινωνίας</h3>
            
            <div style="margin-bottom: 20px;">
              <div style="display: flex; align-items: flex-start; margin-bottom: 15px;">
                <div style="background: #eff6ff; padding: 8px; border-radius: 6px; margin-right: 12px;">
                  <span style="color: #2563eb; font-size: 18px;">✉</span>
                </div>
                <div>
                  <p style="color: #64748b; font-size: 12px; margin: 0 0 4px 0;">Email</p>
                  <p style="color: #0f172a; font-size: 15px; font-weight: 500; margin: 0;">${companyData.email}</p>
                </div>
              </div>

              <div style="display: flex; align-items: flex-start; margin-bottom: 15px;">
                <div style="background: #eff6ff; padding: 8px; border-radius: 6px; margin-right: 12px;">
                  <span style="color: #2563eb; font-size: 18px;">☎</span>
                </div>
                <div>
                  <p style="color: #64748b; font-size: 12px; margin: 0 0 4px 0;">Τηλέφωνο</p>
                  <p style="color: #0f172a; font-size: 15px; font-weight: 500; margin: 0;">${companyData.phone}</p>
                </div>
              </div>

              <div style="display: flex; align-items: flex-start;">
                <div style="background: #eff6ff; padding: 8px; border-radius: 6px; margin-right: 12px;">
                  <span style="color: #2563eb; font-size: 18px;">🌐</span>
                </div>
                <div>
                  <p style="color: #64748b; font-size: 12px; margin: 0 0 4px 0;">Website</p>
                  <p style="color: #0f172a; font-size: 15px; font-weight: 500; margin: 0;">${companyData.website}</p>
                </div>
              </div>
            </div>

            <div style="padding-top: 20px; border-top: 2px solid #e2e8f0; margin-top: 20px;">
              <h3 style="color: #64748b; font-size: 14px; font-weight: 600; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 15px;">Υπηρεσίες</h3>
              <p style="color: #334155; font-size: 14px; line-height: 1.6; margin: 0;">${companyData.fullDescription}</p>
            </div>
          </div>

          <!-- Right Column - QR Code -->
          <div style="display: flex; flex-direction: column; align-items: center; justify-content: center;">
            <div id="qr-code-container" style="background: white; padding: 25px; border-radius: 12px; box-shadow: 0 4px 6px rgba(0,0,0,0.1); border: 2px solid #f1f5f9;">
              <div id="qr-placeholder" style="width: 200px; height: 200px; background: white;"></div>
            </div>
            <p style="color: #1e40af; font-size: 13px; margin-top: 15px; text-align: center; line-height: 1.5; font-weight: 600;">
              Σαρώστε για να δείτε<br />τον κατάλογο προϊόντων
            </p>
          </div>
        </div>

        <!-- Footer -->
        <div style="background: #f8fafc; padding: 20px; border-radius: 8px; border-top: 2px solid #e2e8f0; text-align: center;">
          <p style="color: #64748b; font-size: 12px; margin: 0;">Κτηριακές & Αστικές Εφαρμογές Πληροφοριακών Πινακίδων</p>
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

    // Wait for images to load
    await new Promise(resolve => setTimeout(resolve, 500));

    // Convert to canvas
    const canvas = await html2canvas(container, {
      scale: 2,
      useCORS: true,
      backgroundColor: '#ffffff',
      logging: false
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