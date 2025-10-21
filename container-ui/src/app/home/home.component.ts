import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  standalone: false,
  template: `
    <div class="home-container">
      <h1>Welcome to Container UI</h1>
      <p class="subtitle">Micro Frontend Container Application</p>
      
      <div class="card-container">
        <div class="card">
          <div class="card-icon">🏠</div>
          <h2>Container Home</h2>
          <p>You are currently viewing the container application home page.</p>
        </div>
        
        <div class="card clickable" routerLink="/mfe01">
          <div class="card-icon">🚀</div>
          <h2>Micro Frontend 01</h2>
          <p>Click here to load Micro Frontend 01 application in an iframe.</p>
          <button class="btn-primary">Load MFE01 →</button>
        </div>
      </div>

      <div class="info-section">
        <h3>About This Container</h3>
        <ul>
          <li>Container UI runs on <strong>port 4200</strong></li>
          <li>Micro Frontend 01 runs on <strong>port 4201</strong></li>
          <li>Both applications are built with <strong>Angular 17</strong></li>
          <li>All components use <strong>non-standalone</strong> (module-based) architecture</li>
        </ul>
      </div>
    </div>
  `,
  styles: [`
    .home-container {
      padding: 2rem;
      max-width: 1200px;
      margin: 0 auto;
      text-align: center;
    }

    h1 {
      font-size: 2.5rem;
      color: #333;
      margin-bottom: 0.5rem;
    }

    .subtitle {
      font-size: 1.2rem;
      color: #666;
      margin-bottom: 3rem;
    }

    .card-container {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 2rem;
      margin: 3rem 0;
    }

    .card {
      background: white;
      border-radius: 12px;
      padding: 2rem;
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
      transition: transform 0.3s, box-shadow 0.3s;
    }

    .card.clickable {
      cursor: pointer;
    }

    .card.clickable:hover {
      transform: translateY(-5px);
      box-shadow: 0 8px 12px rgba(0, 0, 0, 0.15);
    }

    .card-icon {
      font-size: 3rem;
      margin-bottom: 1rem;
    }

    .card h2 {
      font-size: 1.5rem;
      color: #333;
      margin-bottom: 1rem;
    }

    .card p {
      color: #666;
      line-height: 1.6;
      margin-bottom: 1.5rem;
    }

    .btn-primary {
      padding: 0.75rem 1.5rem;
      background: #007bff;
      color: white;
      border: none;
      border-radius: 6px;
      font-size: 1rem;
      cursor: pointer;
      transition: background 0.3s;
    }

    .btn-primary:hover {
      background: #0056b3;
    }

    .info-section {
      margin-top: 4rem;
      padding: 2rem;
      background: #f8f9fa;
      border-radius: 12px;
      text-align: left;
    }

    .info-section h3 {
      font-size: 1.5rem;
      color: #333;
      margin-bottom: 1rem;
    }

    .info-section ul {
      list-style: none;
      padding: 0;
    }

    .info-section li {
      padding: 0.75rem 0;
      color: #555;
      border-bottom: 1px solid #e0e0e0;
    }

    .info-section li:last-child {
      border-bottom: none;
    }

    .info-section strong {
      color: #007bff;
    }
  `]
})
export class HomeComponent {
}
