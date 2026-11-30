import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { NavigationEnd, Router, RouterModule } from '@angular/router';
import { filter, Subscription } from 'rxjs';
import { SidebarService } from '../../services/sidebar.service';

type NavItem = { name: string; path: string };

@Component({
  selector: 'app-sidebar',
  imports: [CommonModule, RouterModule],
  templateUrl: './app-sidebar.component.html',
})
export class AppSidebarComponent {
  private router: Router;
  private routeSubscription?: Subscription;

  private readonly tousLesItems: NavItem[] = [
    { name: 'Accueil', path: '/' },
    { name: 'Optimisation', path: '/optimisation' },
    { name: 'Formules', path: '/formules' },
    { name: 'Profils nutritionnels', path: '/profils' },
    { name: 'Matières premières', path: '/matieres-premieres' },
    { name: 'Utilisateurs', path: '/utilisateurs' },
  ];

  readonly isExpanded$;
  readonly isMobileOpen$;
  readonly isHovered$;

  constructor(public sidebarService: SidebarService, router: Router) {
    this.router = router;
    this.isExpanded$ = sidebarService.isExpanded$;
    this.isMobileOpen$ = sidebarService.isMobileOpen$;
    this.isHovered$ = sidebarService.isHovered$;
  }

  get navItems(): NavItem[] {
    return this.tousLesItems;
  }

  ngOnInit() {
    this.routeSubscription = this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe(() => this.fermerMobile());
  }

  ngOnDestroy() {
    this.routeSubscription?.unsubscribe();
  }

  isActive(path: string): boolean {
    return this.router.url.split('?')[0] === path;
  }

  onSidebarMouseEnter() {
    this.isExpanded$.subscribe(expanded => {
      if (!expanded) this.sidebarService.setHovered(true);
    }).unsubscribe();
  }

  fermerMobile() {
    this.sidebarService.setMobileOpen(false);
  }
}
