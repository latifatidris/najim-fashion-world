# Najim Fashion World

A mobile-first fashion design and tailoring website for Najim Fashion World in Jos, Nigeria.

## Project Structure

```text
najim-fashion-world/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
```

The project may also be used directly from the workspace root, where `index.html`, `css/`, `js/`, and `images/` are currently located.

## Technologies

- HTML5
- CSS3
- Vanilla JavaScript

No framework or build tool is required.

## Preview

1. Open the project folder in Visual Studio Code.
2. Install the Live Server extension if it is not already available.
3. Open `index.html`.
4. Select **Go Live** from the VS Code status bar.

You can also open `index.html` directly in a browser.

## Features

- Responsive desktop, tablet, and mobile navigation
- About, services, collections, gallery, pricing, FAQ, contact, and booking sections
- Collection category filters
- Gallery image viewer
- Appointment, quotation, and order request forms
- JavaScript form validation
- Keyboard focus states and semantic HTML
- Reduced-motion support
- Responsive layouts for screens from 320px upward

## Before Publishing

Replace the placeholder business details in `index.html`:

- Confirmed phone number
- Confirmed email address
- Social media URLs
- Google Maps embed location
- Real business products and prices
- Genuine customer testimonials
- Final Nigerian/African business photographs

Set the WhatsApp number in `js/script.js`:

```javascript
const WHATSAPP_NUMBER = "";
```

Enter the international number with digits only, for example `2348000000000`.

## Form Submission

Appointment, quote, and order forms currently provide frontend validation and confirmation messages only.

They do not send or store data. To make submissions reach the business, connect a backend or external form service and update the JavaScript submit handlers.

## Image Notes

Fashion images may be placeholders. Replace them with approved photographs owned or licensed by Najim Fashion World before public use.

## License

Update this section with the appropriate project or photography license before publishing.
