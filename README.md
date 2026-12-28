# ArchitectUI Bootstrap 5 jQuery/HTML Theme FREE
## Made with love by DashboardPack.com

[![npm version](https://img.shields.io/badge/version-4.10.1-blue.svg)](https://github.com/DashboardPack/architectui-html-theme-free)
[![Dependencies](https://img.shields.io/badge/dependencies-up%20to%20date-brightgreen.svg)](package.json)
[![Security](https://img.shields.io/badge/runtime%20security-0%20vulnerabilities-brightgreen.svg)](package.json)
[![SASS](https://img.shields.io/badge/SASS-modernized-purple.svg)](src/assets/)

ArchitectUI is a **Modern Clean Responsive HTML Bootstrap 5 Admin UI Dashboard Template**. It is used by thousands of developers to build SaaS and various other admin panels for web apps. This version hosted on Github is for preview only. It has a limited functionality in comparison to [Pro version](https://dashboardpack.com/theme-details/architectui-dashboard-html-pro/?utm_source=github&utm_medium=readme&utm_campaign=architectui-html-upgrade&utm_content=intro-link) yet it comes with unlimited color schemes and flexibility unmatched to most other Premium admin dashboards.

## What's New in 4.10

- **Finished pages in the download**: unzip and open `architectui-html-free/index.html`. No Node.js and no web server needed to look at the template.
- **FullCalendar 7** in the calendar demo, in the colors of the theme.
- **Local carousel pictures**, and no more Google Maps script without a key on the dashboard page.
- **Repairs**: empty charts, blank icons, the user menu on phones, and keyboard use of the user menu and the carousels.
- **All dependencies updated**, `npm audit` reports 0 vulnerabilities.

See [Changelog.md](Changelog.md) for all releases.

## PRO Version Available [here](https://dashboardpack.com/theme-details/architectui-dashboard-html-pro/?utm_source=github&utm_medium=readme&utm_campaign=architectui-html-upgrade&utm_content=pro-banner) 🏆

## Preview

![ArchitectUI Bootstrap 5 Free](.github/preview.webp)

## 🚀 Quick Start

### Look at the pages
The [download](https://dashboardpack.com/theme-details/architectui-html-dashboard-free/) contains the finished pages. Unzip it and open `architectui-html-free/index.html` in your browser. To publish them, upload the contents of `architectui-html-free/` to any web host or subfolder.

A copy from GitHub has only the source files. Build it once (see below) to get this folder.

### Installation
To change the template you need Node.js 22.18 or newer. Node.js LTS is on https://nodejs.org/en/download/

Install the dependencies in the folder of the template:

```bash
npm ci
```

Then start the development server:

```bash
npm run start
```

After the command starts, Vite will serve the template at **http://localhost:8080**.

### Production Build
To create a production optimized build run the command below:

```bash
npm run build
```

This creates the production-ready `architectui-html-free` folder. The pages also open from disk, as long as the script is one file. If you split it, for example with a dynamic `import()`, the build prints a warning and the pages need a web server. To preview that build locally, run:

```bash
npm run preview
```

## 🎯 **Key Features**

### **Modern Technology Stack**
- **Bootstrap 5.3.9** - Latest version with all features
- **jQuery 4.1** - For the menu and the demo scripts
- **Chart.js 4.6** - Beautiful data visualizations
- **FullCalendar 7.2** - Month, week, day and list views
- **FontAwesome 7.3.1** - Latest icon library version
- **Sass 1.109** - Modern CSS preprocessing
- **Vite 8.4** - Modern build tooling

### **Components & Features**
- ✅ **Responsive Design** - Mobile-first approach
- ✅ **Real Google Maps** - 5 interactive locations, no API keys required
- ✅ **Chart Integration** - Beautiful data visualization with Chart.js
- ✅ **Calendar Component** - Full-featured event management
- ✅ **Form Elements** - Complete form components library
- ✅ **Navigation Systems** - Multiple menu styles
- ✅ **Card Components** - Flexible content containers
- ✅ **Button Variants** - Extensive button library
- ✅ **Icon Libraries** - FontAwesome 7, PE7
- ✅ **Animation Support** - Smooth transitions and effects

### **Developer Benefits**
- 🔒 **Security Focused** - Zero vulnerabilities
- 🚀 **Performance Optimized** - Fast loading times
- 🛠️ **Easy Customization** - Well-structured SASS files
- 📱 **Mobile Ready** - Responsive across all devices
- 🎨 **Theme Flexibility** - Multiple color schemes
- 🔧 **Modern Tooling** - Latest development tools

## 📁 **Project Structure**
```
architectui-html-theme-free/
├── src/
│   ├── assets/           # SASS, images, fonts
│   ├── DemoPages/        # HTML templates
│   ├── layout/           # Layout components
│   └── scripts-init/     # JavaScript modules
├── scripts/              # Page rendering utilities
├── architectui-html-free/ # Finished pages (in the download; created by npm run build)
├── package.json          # Dependencies and scripts
└── vite.config.mjs       # Build configuration
```

## 🔄 **Upgrade from v4.1.0**
This version includes breaking improvements. For existing projects:

1. **Backup your customizations**
2. **Update dependencies**: `npm install`
3. **Review SASS changes** if you've customized themes
4. **Test your maps** - new implementation may require updates

## **Version History**
- **v4.10.1** (2026-12-28) - The calendar opens on the current month
- **v4.10.0** (2026-12-24) - Finished pages in the download, FullCalendar 7, local carousel pictures, dependency refresh
- **v4.9.3** (2026-11-16) - Dependency refresh: Bootstrap 5.3.9, Chart.js 4.6, FullCalendar 6.1.22
- **v4.9.2** (2026-10-08) - Fixed collapsed desktop sidebar badge rendering
- **v4.9.1** (2026-10-08) - Modernized default theme surfaces, shadows, focus states, and navigation polish
- **v4.9.0** (2026-10-08) - Vite 8 migration, webpack toolchain removal, dependency cleanup
- **v4.8.0** (2026-08-03) - PostCSS security patch, webpack-dev-server 6, chart + dev-server bug fixes
- **v4.7.0** (2026-06-19) - Full dependency refresh, Babel 8 + sass-loader 17, latest webpack/eslint/sass toolchain
- **v4.6.0** (2026-05-13) - Full dependency refresh, latest webpack/eslint/sass toolchain
- **v4.5.0** (2026-01-29) - jQuery 4.0 upgrade, all dependencies updated
- **v4.4.0** (2025-11-17) - Real Google Maps integration, improved UX
- **v4.3.0** (2025-09-17) - FontAwesome 7 upgrade, complete dependency refresh
- **v4.2.0** (2025-06-20) - Complete modernization, SASS future-proofing
- **v4.0.0** (2023-10-17) - Dependency upgrades
- **v3.1.0** (2022-08-22) - Library updates
- **v3.0.0** (2022-04-05) - WebPack v5 migration
- **v2.0.0** (2021-09-07) - Bootstrap v5 migration

## 🤝 **Contributing**
We welcome contributions! Please feel free to submit issues and pull requests.

## 📄 **License**
Licensed under MIT. See [LICENSE](LICENSE) for details.

## 🔗 **Links**
- **Website**: [DashboardPack.com](https://dashboardpack.com)
- **Pro Version**: [ArchitectUI Pro](https://dashboardpack.com/theme-details/architectui-dashboard-html-pro/?utm_source=github&utm_medium=readme&utm_campaign=architectui-html-upgrade&utm_content=footer-link)
- **Documentation**: Available with Pro version
- **Support**: [Contact Support](https://dashboardpack.com/contact)
