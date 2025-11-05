# 🎥 Video Handling Guide - NASA Space Explorer

## Overview

The NASA APOD API sometimes returns **video entries** (usually YouTube or Vimeo links) instead of images. Our application automatically detects and handles both types of media seamlessly.

---

## 🔍 How Video Detection Works

### Step 1: API Response

The NASA APOD API includes a `media_type` field for each entry:

```json
{
  "date": "2024-01-15",
  "title": "Example Video Title",
  "media_type": "video",  // ← This tells us it's a video!
  "url": "https://www.youtube.com/watch?v=abc123",
  "explanation": "Description of the video..."
}
```

### Step 2: Detection in Code

We check the `media_type` field in JavaScript:

```javascript
const isVideo = apod.media_type === 'video';
```

If `isVideo` is `true`, we create an **iframe** (embedded video).  
If `isVideo` is `false`, we create an **img** element (regular image).

---

## 🎬 Video Embedding Process

### 1. URL Conversion

YouTube and Vimeo links need to be converted to **embed format** to work in iframes:

| Platform | Original URL | Embed URL |
|----------|-------------|-----------|
| YouTube | `youtube.com/watch?v=abc123` | `youtube.com/embed/abc123` |
| Vimeo | `vimeo.com/123456789` | `player.vimeo.com/video/123456789` |

### 2. Helper Functions

**`getEmbedUrl(url)`** - Converts URLs to embed format:

```javascript
function getEmbedUrl(url) {
    // Handle YouTube URLs
    if (url.includes('youtube.com') || url.includes('youtu.be')) {
        const videoId = extractYouTubeID(url);
        return `https://www.youtube.com/embed/${videoId}`;
    }
    // Handle Vimeo URLs
    if (url.includes('vimeo.com')) {
        const videoId = url.split('/').pop();
        return `https://player.vimeo.com/video/${videoId}`;
    }
    return url;
}
```

**`extractYouTubeID(url)`** - Extracts video ID from YouTube URLs:

```javascript
function extractYouTubeID(url) {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? match[2] : null;
}
```

---

## 🖼️ Gallery Display

### Visual Indicators

Videos in the gallery have a **red badge** with a play icon to distinguish them from images:

```html
<div class="video-badge">
    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
        <polygon points="5 3 19 12 5 21 5 3"></polygon>
    </svg>
    VIDEO
</div>
```

### CSS Styling

```css
/* Video iframe fits seamlessly in the gallery */
.apod-item-image iframe {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

/* Video badge positioned at top-right corner */
.video-badge {
    position: absolute;
    top: 8px;
    right: 8px;
    background: var(--nasa-red); /* NASA red #FC3D21 */
    color: white;
    padding: 4px 8px;
    border-radius: 4px;
    font-size: 10px;
}
```

### Gallery Item Creation

In `createAPODItem()` function:

```javascript
if (isVideo) {
    // Create iframe with embed URL
    const embedUrl = getEmbedUrl(apod.url);
    mediaHTML = `
        <div class="apod-item-image">
            <iframe src="${embedUrl}" 
                    frameborder="0" 
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                    allowfullscreen
                    loading="lazy"></iframe>
            <div class="video-badge">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                    <polygon points="5 3 19 12 5 21 5 3"></polygon>
                </svg>
                VIDEO
            </div>
        </div>
    `;
} else {
    // Create regular image element
    mediaHTML = `
        <div class="apod-item-image">
            <img src="${apod.url}" alt="${apod.title}" loading="lazy">
        </div>
    `;
}
```

---

## 🔍 Modal Display

### Full-Screen Video Experience

When a user clicks on a video in the gallery, the modal opens with a **16:9 aspect ratio iframe**:

```javascript
if (isVideo) {
    const embedUrl = getEmbedUrl(apod.url);
    modalMedia.innerHTML = `
        <iframe src="${embedUrl}" 
                frameborder="0" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowfullscreen
                style="width: 100%; aspect-ratio: 16/9;"></iframe>
    `;
} else {
    // Use HD image if available
    modalMedia.innerHTML = `<img src="${apod.hdurl || apod.url}" alt="${apod.title}">`;
}
```

### Modal Features for Videos

- **Full-width display** with proper aspect ratio (16:9)
- **Fullscreen capability** via iframe's `allowfullscreen` attribute
- **Autoplay permissions** included in `allow` attribute
- **Title, date, and explanation** displayed below the video (same as images)

---

## 🎯 Complete Flow

### User Journey: Gallery to Modal

```
1. User loads page
   ↓
2. App fetches 9 days of APOD data
   ↓
3. For each entry:
   - If media_type = 'video' → Create iframe with video badge
   - If media_type = 'image' → Create img element
   ↓
4. Display all 9 items in gallery
   ↓
5. User clicks on an item
   ↓
6. Modal opens with:
   - If video → Full-size embedded iframe (16:9)
   - If image → HD image (hdurl or url)
   - Plus: title, date, explanation
```

### Code Flow Diagram

```
fetchAPODData()
    ↓
displayAPODGallery(data)
    ↓
createAPODItem(apod) ← Called 9 times (once per APOD)
    ↓
    Check: apod.media_type === 'video'
    ↓
    ├─ YES → getEmbedUrl(apod.url)
    │           ↓
    │       extractYouTubeID() or handle Vimeo
    │           ↓
    │       Create <iframe> with embedUrl
    │       Add video badge
    │
    └─ NO → Create <img> with apod.url
    
    ↓
User clicks item
    ↓
openModal(apod)
    ↓
    Check: apod.media_type === 'video'
    ↓
    ├─ YES → Create modal iframe with 16:9 aspect ratio
    └─ NO → Create modal img with hdurl or url
```

---

## 📝 Example API Response

### Video Entry
```json
{
  "date": "2024-01-10",
  "explanation": "This video shows an amazing cosmic phenomenon...",
  "media_type": "video",
  "service_version": "v1",
  "title": "Amazing Space Video",
  "url": "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
}
```

### Image Entry
```json
{
  "date": "2024-01-11",
  "explanation": "This image captures the beauty of the universe...",
  "hdurl": "https://apod.nasa.gov/apod/image/2401/example_hd.jpg",
  "media_type": "image",
  "service_version": "v1",
  "title": "Beautiful Galaxy",
  "url": "https://apod.nasa.gov/apod/image/2401/example.jpg"
}
```

---

## 🛠️ Supported Video Platforms

| Platform | Detection | Conversion |
|----------|-----------|------------|
| YouTube | `url.includes('youtube.com')` or `url.includes('youtu.be')` | Extract video ID → `youtube.com/embed/{id}` |
| Vimeo | `url.includes('vimeo.com')` | Extract video ID → `player.vimeo.com/video/{id}` |
| Other | Returns original URL | May or may not work depending on platform |

---

## ✅ Testing Video Handling

### How to Verify It Works

1. **Check the API data** - Look at the CDN JSON file and find entries with `"media_type": "video"`
2. **View the gallery** - Videos should have a red "VIDEO" badge in the top-right corner
3. **Click a video** - Modal should open with an embedded, playable video
4. **Responsive design** - Videos should maintain 16:9 aspect ratio on all screen sizes

### Common Video Dates in APOD

Some dates that typically have video content:
- Look for entries with `media_type: "video"` in the data.json file
- Videos are less common than images but appear regularly

---

## 🎨 Design Considerations

### Why This Approach?

1. **Seamless Integration** - Videos look like part of the gallery, not separate elements
2. **Clear Indicators** - Red badge makes it obvious which items are videos
3. **Consistent Experience** - Modal works the same way for videos and images
4. **NASA Branding** - Red badge uses NASA's official red color (#FC3D21)
5. **Performance** - Videos use `loading="lazy"` to load only when needed

### Accessibility

- **Keyboard navigation** - Modal can be closed with Escape key (works for videos too)
- **Alt text** - Images have descriptive alt attributes
- **Semantic HTML** - Proper iframe attributes for screen readers

---

## 🚀 Summary

**Video handling in NASA Space Explorer is fully automatic and seamless:**

✅ **Detects** video entries using `media_type === 'video'`  
✅ **Converts** YouTube/Vimeo URLs to embed format  
✅ **Displays** videos with a red badge indicator in the gallery  
✅ **Embeds** videos in the modal with 16:9 aspect ratio  
✅ **Maintains** consistent design with NASA branding  

**No extra work needed - just load the page and enjoy both images AND videos!** 🎬🖼️
