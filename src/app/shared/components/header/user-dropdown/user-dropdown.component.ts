import { Component } from '@angular/core';

@Component({
  selector: 'app-user-dropdown',
  standalone: true,
  templateUrl: './user-dropdown.component.html',
})
export class UserDropdownComponent {
  initiales(): string {
    return 'U';
  }
}
