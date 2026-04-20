# Volunteer ID Card Component

A professional, print-ready volunteer ID card component designed for CR80 dimensions (85.6mm × 54mm) with dual-sided layout.

## Features

### 🎯 **CR80 Standard Dimensions**
- **Width**: 85.6mm
- **Height**: 54mm
- **Perfect for**: Standard ID card printers and card holders

### 🔄 **Dual-Sided Design**
- **Front Side**: Volunteer personal information and photo
- **Back Side**: Organization details and verification QR code

### 📱 **Interactive Features**
- Switch between front and back views
- Download as PDF (both sides)
- Print directly with proper formatting
- QR code generation for verification

### 🎨 **Professional Design**
- Modern, clean interface
- NGO branding integration
- Responsive design for all devices
- Color-coded status indicators

## Components

### 1. `VolunteerIdCard.js`
Main component that renders the ID card with all functionality.

### 2. `VolunteerIdCardDemo.js`
Demo component showing how to use the ID card with sample data.

## Usage

### Basic Implementation

```jsx
import VolunteerIdCard from './VolunteerIdCard';

const MyComponent = () => {
  const [showIdCard, setShowIdCard] = useState(false);
  
  const volunteer = {
    _id: 'vol123',
    firstName: 'John',
    lastName: 'Doe',
    phone: '+91 98765 43210',
    city: 'Mumbai',
    state: 'Maharashtra',
    // ... other volunteer fields
  };
  
  const ngo = {
    _id: 'ngo123',
    name: 'Helping Hands Foundation',
    logo: 'path/to/logo.png',
    // ... other NGO fields
  };

  return (
    <div>
      <button onClick={() => setShowIdCard(true)}>
        View ID Card
      </button>
      
      {showIdCard && (
        <VolunteerIdCard
          volunteer={volunteer}
          ngo={ngo}
          onClose={() => setShowIdCard(false)}
        />
      )}
    </div>
  );
};
```

### Required Dependencies

```bash
npm install qrcode html2canvas jspdf
```

## Data Structure

### Volunteer Object (Required Fields)
```javascript
{
  _id: 'string',                    // Unique identifier
  firstName: 'string',              // First name
  lastName: 'string',               // Last name
  phone: 'string',                  // Phone number
  city: 'string',                   // City
  state: 'string',                  // State
  status: 'pending|active|inactive', // Volunteer status
  joinDate: 'Date',                 // Join date
  profilePicture: 'string',         // Profile image URL (optional)
  dateOfBirth: 'Date',             // Date of birth (optional)
  emergencyContact: {               // Emergency contact (optional)
    phone: 'string'
  }
}
```

### NGO Object (Required Fields)
```javascript
{
  _id: 'string',                    // Unique identifier
  name: 'string',                   // Organization name
  logo: 'string',                   // Logo URL (optional)
  address: 'string',                // Address
  city: 'string',                   // City
  state: 'string',                  // State
  pincode: 'string',                // Pincode
  contactPerson: {                  // Contact person details
    name: 'string',
    position: 'string',
    email: 'string',
    phone: 'string'
  },
  registrationNumber: 'string',     // Registration number (optional)
  website: 'string'                 // Website URL (optional)
}
```

## Front Side Layout

### Header Section
- NGO logo and name
- "VOLUNTEER ID" label

### Profile Section
- Circular profile picture (64x64px)
- Volunteer full name
- "VOLUNTEER" role label

### Details Block
- Phone number with phone icon
- City and state with location icon
- Expiry date (1 year from join date)
- Age (calculated from date of birth)

### Status Badge
- Color-coded status indicator
- Positioned at bottom-right

## Back Side Layout

### Header Section
- "ORGANIZATION DETAILS" label

### Organization Information
- NGO name and registration number
- Complete address
- Contact person details
- Website (if available)

### QR Code Section
- Verification QR code (80x80px)
- Links to `/verify/:volunteerId`
- Positioned at bottom-left

### Emergency Contact
- Emergency contact number
- Positioned at bottom-right

### Watermark
- NGO logo as subtle background
- 5% opacity for security

## Functions

### `renderIDCard(data)`
The component automatically renders when volunteer and NGO data are provided.

### `downloadAsPDF()`
- Generates PDF with both sides
- Landscape orientation (171.2mm × 54mm)
- High-quality output for printing

### `printIdCard()`
- Opens print dialog
- Optimized for CR80 dimensions
- Removes interactive elements

## Styling

### Color Scheme
- **Primary**: Blue gradient (#3B82F6 to #1D4ED8)
- **Secondary**: Gray gradient (#6B7280 to #374151)
- **Status Colors**:
  - Active: Green (#10B981)
  - Pending: Yellow (#F59E0B)
  - Inactive: Red (#EF4444)

### Typography
- **Headers**: Bold, 12px
- **Names**: Bold, 18px
- **Details**: Regular, 12px
- **Labels**: Medium, 10px

## Print Optimization

### CSS Print Media
```css
@media print {
  @page {
    size: 85.6mm 54mm;
    margin: 0;
  }
}
```

### PDF Generation
- High-resolution canvas (2x scale)
- Proper color management
- Optimized for ID card printers

## Browser Compatibility

- ✅ Chrome 60+
- ✅ Firefox 55+
- ✅ Safari 12+
- ✅ Edge 79+

## Performance

- Lazy QR code generation
- Optimized image loading
- Efficient PDF generation
- Minimal re-renders

## Security Features

- QR code verification system
- Watermark protection
- Professional appearance
- Tamper-evident design

## Customization

### Colors
Modify the gradient classes in the component:
```jsx
className="bg-gradient-to-r from-blue-600 to-blue-700"
```

### Dimensions
Adjust the card size by modifying:
```jsx
style={{
  width: '85.6mm',
  height: '54mm'
}}
```

### Layout
Customize the information placement by modifying the JSX structure.

## Troubleshooting

### Common Issues

1. **QR Code Not Generating**
   - Check if `volunteer._id` exists
   - Verify QRCode library is installed

2. **PDF Download Fails**
   - Ensure html2canvas and jsPDF are installed
   - Check browser console for errors

3. **Images Not Loading**
   - Verify image URLs are accessible
   - Check CORS settings for external images

4. **Print Layout Issues**
   - Use the "Print" button instead of browser print
   - Ensure proper page size settings

### Error Handling
The component includes comprehensive error handling for:
- Missing data
- Image loading failures
- PDF generation errors
- Print failures

## License

This component is part of the BloodHero project and follows the same licensing terms.





