# Research Portfolio Website

A modern, clean research portfolio website built with pure HTML, CSS, and JavaScript.

## Features

- **Fixed Header**: Site name stays visible while scrolling
- **Left-Aligned Layout**: All content is left-aligned for easy reading
- **Project List**: Displays 10 projects initially
- **Load More Button**: Load additional projects without page navigation
- **Individual Project Pages**: Click on any project title to view full details
- **Responsive Design**: Works on desktop and mobile devices
- **Footer**: Shows last update date and copyright information

## Project Structure

```
├── index.html           # Main page with projects list
├── project.html         # Project detail page
├── styles.css           # All styles
├── script.js            # All JavaScript logic
└── README.md            # This file
```

## How to Use

1. Simply open `index.html` in your browser (no server required)
2. Or use a local server:
```bash
# Using Python
python -m http.server 8000

# Using Node.js (if you have http-server installed)
http-server
```

3. Open [http://localhost:8000](http://localhost:8000) in your browser

## Customization

### Adding Projects

Edit the `projectsData` array in [script.js](script.js) to add your own projects. Each project should have:
```javascript
{
    id: number,
    title: "Project Title",
    description: "Short description",
    content: "Full content with details"
}
```

### Changing Site Name

Edit the site name "정책을 위한 디자인" in both [index.html](index.html) and [project.html](project.html).

### Styling

Modify colors, fonts, and layout directly in [styles.css](styles.css).

### Items Per Page

Change the `ITEMS_PER_PAGE` constant in [script.js](script.js) to adjust how many projects load initially and with each "Load More" click.

## Technologies Used

- HTML5
- CSS3
- Vanilla JavaScript (ES6+)

## License

All rights reserved
