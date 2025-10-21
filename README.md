# Micro Frontend Project - Angular 17

This project demonstrates a micro frontend architecture using Angular 17 with iframe-based integration.

## 🏗️ Architecture

- **Container UI** (Port 4200): Main container application that hosts micro frontends
- **Micro Frontend 01** (Port 4201): Independent micro frontend application loaded via iframe

## ✨ Features

- ✅ Angular 17 (downgraded from Angular 19)
- ✅ Non-standalone (module-based) components
- ✅ Iframe-based micro frontend integration
- ✅ Independent development and deployment
- ✅ No federation complexity
- ✅ Syncfusion components integrated in MFE01

## 🚀 Getting Started

### Prerequisites

- Node.js (LTS version recommended, avoid odd-numbered versions for production)
- npm

### Installation

Install dependencies for both projects:

```bash
# Install Container UI dependencies
cd container-ui
npm install

# Install Micro Frontend 01 dependencies
cd ../micro-frontend-01
npm install
```

### Development

You need to run both applications simultaneously:

#### Terminal 1: Start Micro Frontend 01
```bash
cd micro-frontend-01
npm start
```
The micro frontend will be available at: http://localhost:4201

#### Terminal 2: Start Container UI
```bash
cd container-ui
npm start
```
The container will be available at: http://localhost:4200

### Building for Production

Build both applications:

```bash
# Build Micro Frontend 01
cd micro-frontend-01
npm run build

# Build Container UI
cd container-ui
npm run build
```

Build artifacts will be in the respective `dist/` folders.

## 📁 Project Structure

```
MFE/
├── container-ui/           # Container application (Port 4200)
│   ├── src/
│   │   ├── app/
│   │   │   ├── home/                    # Home module
│   │   │   ├── micro-frontend-viewer/   # Iframe viewer component
│   │   │   ├── app.component.ts
│   │   │   ├── app.module.ts
│   │   │   └── app.routes.ts
│   │   ├── main.ts
│   │   └── index.html
│   ├── angular.json
│   └── package.json
│
└── micro-frontend-01/      # Micro Frontend 01 (Port 4201)
    ├── src/
    │   ├── app/
    │   │   ├── components/              # Various components
    │   │   ├── core/services/           # Services
    │   │   ├── shared/models/           # Models
    │   │   ├── app.component.ts
    │   │   ├── app.module.ts
    │   │   └── app.routes.ts
    │   ├── main.ts
    │   └── index.html
    ├── angular.json
    └── package.json
```

## 🔧 Configuration

### Ports

- **Container UI**: 4200 (default)
- **Micro Frontend 01**: 4201

To change ports, update the `serve` options in `angular.json`:

```json
"serve": {
  "options": {
    "port": YOUR_PORT_NUMBER
  }
}
```

### Iframe Integration

The container loads the micro frontend using an iframe at:
```
http://localhost:4201
```

For production, update the URL in:
`container-ui/src/app/micro-frontend-viewer/micro-frontend-viewer.component.ts`

```typescript
this.iframeUrl = this.sanitizer.bypassSecurityTrustResourceUrl('YOUR_PRODUCTION_URL');
```

## 📝 Key Changes from Previous Setup

1. **Removed Native Federation**: Simplified architecture without federation complexity
2. **Downgraded to Angular 17**: From Angular 19 to Angular 17.3.0
3. **Non-Standalone Components**: All components converted to module-based architecture
4. **Iframe Integration**: Simple iframe-based micro frontend loading
5. **Standard Angular Build**: Using `@angular-devkit/build-angular:browser`

## 🎯 Usage

1. Start both applications (micro frontend first, then container)
2. Navigate to http://localhost:4200
3. Click "Load MFE01" button on the home page
4. The micro frontend will load in an iframe
5. Use the "Back to Home" button to return to the container home

## 🛠️ Technologies

- **Angular**: 17.3.0
- **TypeScript**: 5.4.0
- **RxJS**: 7.8.0
- **Zone.js**: 0.14.0
- **Syncfusion**: 20.2.10 (in MFE01)
- **Angular Material**: 17.3.0
- **NgRx**: 17.0.0

## 📦 Dependencies

### Container UI
- Core Angular packages
- Router module for navigation
- Animations module

### Micro Frontend 01
- Core Angular packages
- Syncfusion components (dropdowns, inputs, rich text editor)
- Angular Material & CDK
- NgRx state management
- Moment.js, Lodash, jQuery

## 🐛 Troubleshooting

### CORS Issues
If you encounter CORS issues when loading the iframe:
1. Make sure both apps are running on localhost
2. For production, configure proper CORS headers on the micro frontend server

### Port Already in Use
If ports 4200 or 4201 are already in use:
1. Stop the process using the port
2. Or change the port in `angular.json`

### Build Errors
If you encounter build errors:
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

## 📄 License

This project is for demonstration purposes.

## 🤝 Contributing

This is a demonstration project. Feel free to fork and modify as needed.

