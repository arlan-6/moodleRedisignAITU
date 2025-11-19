# AITU LMS+ Redesign [WIP]

A modern, clean, and unified UI redesign for the Astana IT University LMS, built as a Chrome Extension.

## 🚀 Features

- **Modern UI**: A complete visual overhaul with a "Indigo/Slate" color palette, soft shadows, and rounded corners.
- **Unified Design**: Consistent styling across the Dashboard, Navigation, and Right Sidebar.
- **Clean Navigation**: Removed clutter from the tree view and added modern hover effects.
- **Enhanced Dashboard**:
    - **Timeline**: Improved card styling and "No activities" state.
    - **Calendar**: Modern grid with a highlighted "Today" indicator.
- **Dark Mode Ready**: Built with CSS variables for easy future theming.
- **Toggle Switch**: Enable or disable the redesign instantly via the extension popup.

## 📂 Project Structure

```
moodleRedesignAITU/
├── assets/              # Icons and static assets
│   └── icon.ico
├── lms/                 # Reference HTML/CSS from the original site
├── content.js           # Logic for injecting styles and handling toggle
├── manifest.json        # Chrome Extension manifest
├── popup.html           # Extension popup UI (Settings)
├── popup.js             # Logic for the popup
├── style.css            # Main stylesheet for the redesign
└── README.md            # Project documentation
```

## 🛠️ Installation

1.  **Clone or Download** this repository.
2.  Open Chrome and go to `chrome://extensions/`.
3.  Enable **Developer mode** (top right).
4.  Click **Load unpacked**.
5.  Select the `moodleRedesignAITU` folder.
6.  Go to [lms.astanait.edu.kz](https://lms.astanait.edu.kz/) and enjoy the new look!

## ⚙️ Usage

- **Toggle Theme**: Click the extension icon in the toolbar and use the switch to turn the redesign on/off.
- **Updates**: If you make changes to the code, click the "Reload" icon on the extension card in `chrome://extensions/` and refresh the LMS page.

## 🎨 Credits

Designed and developed by **arlan-6**.
