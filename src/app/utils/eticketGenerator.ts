import { Booking } from '../context/AppContext';

export const generateETicketPDF = async (booking: Booking) => {
  try {
    // @ts-ignore - jsPDF may not have complete types
    const { jsPDF } = await import('jspdf') as any;
    
    const doc: any = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
    });

    // Set document properties
    doc.setProperties({
      title: `SwiftRide E-Ticket - ${booking.id}`,
      subject: 'Bus Booking E-Ticket',
      author: 'SwiftRide',
    });

    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();
    let yPosition = 15;

    // Header Background Color (Blue gradient effect with colored rectangle)
    doc.setFillColor(30, 144, 255); // Dodger Blue
    doc.rect(0, 0, pageWidth, 35, 'F');

    // Logo and Company Name
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(24);
    doc.setFont('helvetica', 'bold');
    doc.text('SwiftRide', 15, yPosition + 12);
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text('E-TICKET', 15, yPosition + 20);

    // Right side header info
    doc.setFontSize(9);
    doc.setFont('helvetica', 'bold');
    doc.text(`Booking ID: ${booking.id}`, pageWidth - 15, yPosition + 12, { align: 'right' });
    doc.setFont('helvetica', 'normal');
    doc.text(`Status: ${booking.status.toUpperCase()}`, pageWidth - 15, yPosition + 18, { align: 'right' });

    yPosition += 40;

    // Main Content - Set text color back to black
    doc.setTextColor(0, 0, 0);

    // Journey Details Section
    doc.setFillColor(240, 248, 255); // Alice Blue background
    doc.rect(10, yPosition - 5, pageWidth - 20, 50, 'F');

    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.text('JOURNEY DETAILS', 15, yPosition);

    yPosition += 8;
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');

    // Route and Time
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(16);
    doc.text(booking.from, 15, yPosition);
    doc.setFontSize(10);
    doc.text('FROM', 15, yPosition + 6);

    doc.setFontSize(10);
    doc.text('→', pageWidth / 2 - 5, yPosition + 2);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(16);
    doc.text(booking.to, pageWidth / 2 + 5, yPosition);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    doc.text('TO', pageWidth / 2 + 5, yPosition + 6);

    yPosition += 18;

    // Date and Time Details
    doc.setFont('helvetica', 'bold');
    doc.text('Date:', 15, yPosition);
    doc.setFont('helvetica', 'normal');
    doc.text(booking.departureDate, 45, yPosition);

    doc.setFont('helvetica', 'bold');
    doc.text('Departure:', pageWidth / 2, yPosition);
    doc.setFont('helvetica', 'normal');
    doc.text(booking.departureTime, pageWidth / 2 + 30, yPosition);

    yPosition += 8;

    doc.setFont('helvetica', 'bold');
    doc.text('Bus Operator:', 15, yPosition);
    doc.setFont('helvetica', 'normal');
    doc.text(booking.busOperator, 45, yPosition);

    doc.setFont('helvetica', 'bold');
    doc.text('Arrival:', pageWidth / 2, yPosition);
    doc.setFont('helvetica', 'normal');
    doc.text(booking.arrivalTime, pageWidth / 2 + 30, yPosition);

    yPosition += 15;

    // Passenger Details Section
    doc.setFillColor(240, 248, 255); // Alice Blue background
    doc.rect(10, yPosition - 5, pageWidth - 20, 35, 'F');

    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.text('PASSENGER DETAILS', 15, yPosition);

    yPosition += 8;
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');

    doc.setFont('helvetica', 'bold');
    doc.text('Name:', 15, yPosition);
    doc.setFont('helvetica', 'normal');
    doc.text(booking.passengerName, 45, yPosition);

    doc.setFont('helvetica', 'bold');
    doc.text('Email:', pageWidth / 2, yPosition);
    doc.setFont('helvetica', 'normal');
    doc.text(booking.passengerEmail, pageWidth / 2 + 20, yPosition);

    yPosition += 8;

    doc.setFont('helvetica', 'bold');
    doc.text('Phone:', 15, yPosition);
    doc.setFont('helvetica', 'normal');
    doc.text(booking.passengerPhone, 45, yPosition);

    yPosition += 15;

    // Seats and Fare Section
    doc.setFillColor(240, 248, 255); // Alice Blue background
    doc.rect(10, yPosition - 5, pageWidth - 20, 35, 'F');

    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.text('BOOKING INFORMATION', 15, yPosition);

    yPosition += 8;
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');

    doc.setFont('helvetica', 'bold');
    doc.text('Seat Numbers:', 15, yPosition);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(30, 144, 255); // Blue color for seats
    doc.text(booking.seats.join(', '), 45, yPosition);
    doc.setTextColor(0, 0, 0); // Back to black

    doc.setFont('helvetica', 'bold');
    doc.text('Total Fare:', pageWidth / 2, yPosition);
    doc.setFont('helvetica', 'normal');
    doc.text(`₹${booking.totalFare}`, pageWidth / 2 + 20, yPosition);

    yPosition += 8;

    doc.setFont('helvetica', 'bold');
    doc.text('Number of Seats:', 15, yPosition);
    doc.setFont('helvetica', 'normal');
    doc.text(booking.seats.length.toString(), 45, yPosition);

    doc.setFont('helvetica', 'bold');
    doc.text('Booked On:', pageWidth / 2, yPosition);
    doc.setFont('helvetica', 'normal');
    doc.text(new Date(booking.bookingDate).toLocaleDateString(), pageWidth / 2 + 20, yPosition);

    yPosition += 20;

    // Important Notice Section
    doc.setFillColor(255, 250, 205); // Light yellow background
    doc.rect(10, yPosition - 5, pageWidth - 20, 30, 'F');

    doc.setFontSize(9);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(180, 82, 45); // Brown color for emphasis
    doc.text('IMPORTANT INFORMATION', 15, yPosition);

    yPosition += 6;
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(0, 0, 0);
    doc.setFontSize(8);

    const importantText = [
      '• Please reach the boarding point 15 minutes before departure',
      '• Carry a valid ID proof along with this ticket',
      '• Keep this ticket safe and present it to the conductor',
      '• Cancellation charges apply per travel policy',
    ];

    importantText.forEach((text, index) => {
      doc.text(text, 15, yPosition + index * 5);
    });

    yPosition += 25;

    // Footer Section with Booking ID as reference
    doc.setFillColor(200, 220, 255); // Light blue
    doc.rect(0, pageHeight - 25, pageWidth, 25, 'F');

    doc.setTextColor(30, 50, 100); // Dark blue
    doc.setFontSize(9);
    doc.setFont('helvetica', 'bold');
    doc.text('Ticket Reference: ' + booking.id, pageWidth / 2, pageHeight - 15, { align: 'center' });

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.text(
      'This is a valid e-ticket. Please carry this document during travel.',
      pageWidth / 2,
      pageHeight - 10,
      { align: 'center' }
    );

    doc.setFont('helvetica', 'italic');
    doc.setFontSize(7);
    doc.text(
      `Generated on ${new Date().toLocaleDateString()} at ${new Date().toLocaleTimeString()}`,
      pageWidth / 2,
      pageHeight - 5,
      { align: 'center' }
    );

    // Save the PDF
    doc.save(`SwiftRide-Ticket-${booking.id}.pdf`);
    return true;
  } catch (error) {
    console.error('Error generating PDF:', error);
    return false;
  }
};
