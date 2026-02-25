import { Component } from '@angular/core';
import { RouterOutlet, Router, NavigationEnd } from '@angular/router';
import { NavbarComponent } from './navbar/navbar.component';
import { ClubRegistrationService } from './services';
import { filter } from 'rxjs/operators';
import { CommonModule } from '@angular/common';
import { NotificationComponent } from './shared/components/notification/notification.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent, CommonModule, NotificationComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'school-platform-frontend';
  showNavbar = true;

  constructor(
    private clubRegistrationService: ClubRegistrationService,
    private router: Router
  ) {
    // Listen to route changes to toggle navbar
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe((event: any) => {
      const url = event.urlAfterRedirects || event.url;
      // Hide navbar on backoffice, admin-clubs, and frontoffice routes
      this.showNavbar = !url.includes('/backoffice') && !url.includes('/admin-clubs') && !url.includes('/frontoffice');
    });
  }
}
