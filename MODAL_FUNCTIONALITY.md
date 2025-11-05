# Modal Functionality Documentation

## Overview
The APOD (Astronomy Picture of the Day) gallery includes an interactive modal that displays detailed information when a user clicks on any gallery item.

## What the Modal Displays

When a user clicks on a gallery image, the modal opens and shows:

1. **Full-Size Image** - The high-resolution version of the APOD image (or embedded video if applicable)
2. **Title** - The official title of the astronomical image
3. **Date** - The date the image was featured as APOD
4. **Explanation** - The complete scientific explanation written by professional astronomers

## How It Works

### User Interaction Flow:
```
User clicks gallery item → openModal() function is called → Modal displays with all details
```

### Key JavaScript Functions:

#### `openModal(apod)`
- Called when a gallery item is clicked
- Receives the APOD data object as a parameter
- Populates the modal with:
  - Full-size image: `apod.hdurl || apod.url`
  - Title: `apod.title`
  - Date: `apod.date`
  - Explanation: `apod.explanation`
  - Copyright: `apod.copyright` (if available)

#### `closeModal()`
- Closes the modal
- Restores page scrolling

### Closing the Modal

Users can close the modal in three ways:
1. Click the X button in the top-right corner
2. Click outside the modal (on the dark overlay)
3. Press the Escape key on their keyboard

## Code Location

### HTML (index.html)
- Lines 387-410: Modal structure with all content containers

### JavaScript (js/script.js)
- Lines 301-383: Complete modal functionality
  - `openModal()`: Opens modal and populates content
  - `closeModal()`: Closes modal
  - Event listeners for closing methods

### CSS (style.css)
- Modal styling and animations

## Example APOD Data Structure

```javascript
{
  "date": "2024-11-04",
  "title": "NGC 604: Giant Stellar Nursery",
  "explanation": "Stars are forming in NGC 604, a giant...",
  "url": "https://apod.nasa.gov/apod/image/2411/NGC604_webb_960.jpg",
  "hdurl": "https://apod.nasa.gov/apod/image/2411/NGC604_webb_2048.jpg",
  "media_type": "image",
  "copyright": "NASA, ESA, CSA, STScI"
}
```

## Accessibility Features

- Keyboard navigation support (Escape key to close)
- ARIA labels for screen readers
- Focus management
- Prevents background scrolling when modal is open
