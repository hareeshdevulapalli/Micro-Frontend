import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  standalone: false,
  template: `
    <div class="home-container">
      <h1>Welcome to Container UI</h1>
      <p>This is the home page of the micro frontend container.</p>
      <nav>
        <a routerLink="/mfe01" class="nav-link">Go to MFE01 (Remote)</a>
        <a routerLink="/mfe01/dashboard" class="nav-link">Go to MFE01 Dashboard</a>
        <a routerLink="/mfe01/home" class="nav-link">Go to MFE01 Home</a>
      </nav>
    </div>
  `,
  styles: [`
    .home-container {
      padding: 2rem;
      text-align: center;
    }
    
    .nav-link {
      display: inline-block;
      padding: 10px 20px;
      background: #007bff;
      color: white;
      text-decoration: none;
      border-radius: 4px;
      margin-top: 1rem;
    }
    
    .nav-link:hover {
      background: #0056b3;
    }
  `]
})
export class HomeComponent {
}
