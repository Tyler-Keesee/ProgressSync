# 🛠️ RescuePC Repairs - ProgressSync

## Windows 11: verified launch method, one command at a time

This repository's main UI is a **static website**. You do not need `pip install`, a virtual environment, or an npm build to serve it. Install Git and Python 3, then run:

```powershell
git clone https://github.com/Tyler-Keesee/ProgressSync.git
```

```powershell
Set-Location .\ProgressSync
```

```powershell
python -m http.server 8000
```

Open **http://localhost:8000/** in Edge or Chrome while the server runs; press **Ctrl+C** to stop it.

**Important:** The browser UI runs statically and stores data in localStorage; `main.py` is a separate standard-library terminal logger, not a web server. The optional `config/env.example` is currently empty and is not necessary to serve the static site.

**Scope of verification:** Serving files is not equivalent to testing every feature, external API, or storage operation. Open Developer Tools (F12) if a feature fails.

---


![RescuePC Logo](assets/logo.png)

**ProgressSync** is a streamlined web application designed to help computer repair technicians and IT professionals track daily progress on repair jobs, maintain detailed logs, and maintain records locally in a browser. Cross-device synchronization is not implemented.

![Version](https://img.shields.io/badge/version-1.2.0-blue)
![License](https://img.shields.io/badge/license-unspecified-lightgrey)

## 📋 Overview

ProgressSync provides an intuitive interface for documenting repair progress, tracking client devices, and managing your daily workflow. Whether you're a solo repair technician or part of a team, ProgressSync helps maintain organized records of all repair activities.

### Key Features

- **📝 Daily Progress Tracking**: Log your daily repair activities and progress updates
- **🔍 Searchable Records**: Quickly find previous repair notes and history
- **🌓 Dark/Light Mode**: Eye-friendly interface for day and night use
- **🏷️ Status Tracking**: Categorize repairs by status (In Progress, Completed, Waiting for Parts, etc.)
- **📊 Data Export**: Export your logs for reporting and backup
- **📱 Responsive Design**: Works on desktop and mobile devices
- **🔄 Git Integration**: Optional automatic commits via the existing `src/scripts/daily_commit.sh` or `src/scripts/daily_commit.bat` (enable deliberately and review the scripts before use).

## 🚀 Getting Started

### Prerequisites

- Modern web browser (Chrome, Firefox, Edge, Safari)
- Git (optional, for version control)
- Python 3.6+ (optional, for advanced features)

### Installation

1. **Clone the repository**

```bash
git clone https://github.com/Tyler-Keesee/ProgressSync.git
cd ProgressSync
```

2. **Configuration**

Copy the example environment file:

```bash
cp config/env.example config/.env
```

Edit the `.env` file to configure your preferences.

3. **Set up (Optional Python Features)**

If you want to use the Python-based features:

```bash
# Create a virtual environment
python -m venv venv

# Activate the environment
# On Windows
venv\Scripts\activate
# On macOS/Linux
source venv/bin/activate

# Run the optional Python command-line log utility (standard library only)
python main.py
```

4. **Open the application**

Open `index.html` in your web browser. The optional `main.py` is an interactive command-line logging tool, **not** a web server; it does not serve `http://localhost:8000`.

## 💻 Usage

### Adding a New Progress Entry

1. Navigate to the main page
2. Fill in the date field (defaults to today)
3. Enter your progress details in the text area
4. Select the appropriate status
5. Click "Save Entry"

### Finding Previous Entries

- Use the search bar to filter entries by keyword
- Use the filter buttons to show only entries with specific statuses
- Entries are displayed with the most recent at the top

### Data Export

Click the "Export Data" link in the footer to download a JSON file with all your progress entries.

### Dark Mode

Toggle between light and dark mode using the "Switch Theme" button in the header.

## 🔧 Customization

### Settings

The following settings are a historical configuration example, not an implemented settings interface. The current browser UI uses local storage and a fixed 20-entry page size:

```json
{
  "maxEntries": 50,
  "defaultView": "all",
  "autoCommit": false,
  "commitInterval": "daily"
}
```

### Styling

You can customize the appearance by modifying `style.css`. The stylesheet uses CSS variables that can be easily changed to match your preferred color scheme.

## 📁 Directory Structure

```
RescuePC-ProgressSync/
├── assets/                  # Static assets
│   ├── screenshots/         # Application screenshots
│   ├── logo.png             # Application logo
│   └── ...                  # Other assets
├── config/                  # Configuration files
│   ├── env.example          # Environment template
│   └── settings.json        # Application settings
├── docs/                    # Documentation
│   ├── README.md            # General documentation
│   ├── roadmap.md           # Future development plans
│   └── setup.md             # Detailed setup instructions
├── logs/                    # Log files directory
├── src/                     # Source code
│   ├── functions/           # JavaScript functions
│   ├── scripts/             # Shell/utility scripts
│   │   └── daily_commit.sh  # Automatic git commit script
│   └── ui/                  # UI components
├── index.html               # Main HTML file
├── style.css                # Main stylesheet
├── main.js                  # Main JavaScript file
├── main.py                  # Separate command-line logger
├── logs.json                # Data storage file
└── README.md                # This file
```

## 🛡️ Data Security

ProgressSync stores all data locally in your browser's localStorage by default. For additional security and backup:

- Use the Export Data feature regularly
- Do not automatically commit private repair logs or exported data. Git does not synchronize browser local storage.
- Do not store sensitive client information in the application

## 🔄 Git Integration

The `src/scripts/daily_commit.sh` script can be set up to automatically commit your changes:

1. Make the script executable:
   ```bash
   chmod +x src/scripts/daily_commit.sh
   ```

2. Set up a cron job (Linux/macOS) or Task Scheduler (Windows) to run the script daily.

3. The browser does not read this setting; the scripts must be reviewed and invoked separately. Never commit customer or sensitive data.

## 🐛 Troubleshooting

### Common Issues

- **Data not saving**: Make sure localStorage is enabled in your browser
- **Script errors**: Check the browser console for specific error messages
- **Style issues**: Try clearing your browser cache or using a different browser

### Getting Help

If you encounter any issues:

1. Check the [documentation](docs/README.md)
2. Open an issue on the GitHub repository
3. Contact support at support@rescuepc-repairs.com

## 🤝 Contributing

Contributions are welcome! Please see [CONTRIBUTING.md](assets/CONTRIBUTING.md) for guidelines.

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit your changes: `git commit -m 'Add some feature'`
4. Push to the branch: `git push origin feature-name`
5. Submit a pull request

## 📜 License

The existing [`assets/LICENSE.md`](assets/LICENSE.md) file is empty, so it does not grant any license. Add an appropriate full license text before describing this repository as MIT-licensed.

## 🙏 Acknowledgments

- Icons provided by [Feather Icons](https://feathericons.com/)
- Font: [Inter](https://fonts.google.com/specimen/Inter) by Google Fonts
- Special thanks to the RescuePC Repairs team for feedback and testing

---

Made with ❤️ by [RescuePC Repairs](https://www.rescuepcrepairs.com/)
