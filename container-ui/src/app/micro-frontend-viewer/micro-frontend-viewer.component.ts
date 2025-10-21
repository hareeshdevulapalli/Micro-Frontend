import { Component } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-micro-frontend-viewer',
  standalone: false,
  template: `
    <div class="mfe-container">
      <div class="mfe-header">
        <h2>Micro Frontend 01</h2>
        <button class="btn-back" routerLink="/home">← Back to Home</button>
      </div>
      <div class="iframe-wrapper">
        <iframe 
          [src]="iframeUrl" 
          class="mfe-iframe"
          title="Micro Frontend 01">
        </iframe>
      </div>
    </div>
  `,
  styles: [`
    .mfe-container {
      height: 100vh;
      display: flex;
      flex-direction: column;
      background: #f5f5f5;
    }

    .mfe-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 1rem 2rem;
      background: #fff;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
      z-index: 10;
    }

    .mfe-header h2 {
      margin: 0;
      color: #333;
      font-size: 1.5rem;
    }

    .btn-back {
      padding: 0.5rem 1rem;
      background: #007bff;
      color: white;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      font-size: 1rem;
      text-decoration: none;
      transition: background 0.3s;
    }

    .btn-back:hover {
      background: #0056b3;
    }

    .iframe-wrapper {
      flex: 1;
      padding: 1rem;
      overflow: hidden;
    }

    .mfe-iframe {
      width: 100%;
      height: 100%;
      border: 1px solid #ddd;
      border-radius: 8px;
      background: white;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
    }
  `]
})
export class MicroFrontendViewerComponent {
  iframeUrl: SafeResourceUrl;

  constructor(private sanitizer: DomSanitizer) {
    // Point to the micro-frontend running on port 4201
    this.iframeUrl = this.sanitizer.bypassSecurityTrustResourceUrl('http://localhost:4201');
  }
}

