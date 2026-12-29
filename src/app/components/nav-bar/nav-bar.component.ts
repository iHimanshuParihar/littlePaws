import { AfterViewInit, Component, HostListener, NgZone, OnInit } from '@angular/core';
import { AuthService } from 'src/app/shared/auth.service';
import { MatDialog } from '@angular/material/dialog';
import { NotificationComponent } from '../all-pets/child/notification/notification.component';
import { DatabaseService } from 'src/app/shared/database.service';

@Component({
  selector: 'app-nav-bar',
  templateUrl: './nav-bar.component.html',
  styleUrls: ['./nav-bar.component.scss'],
})
export class NavBarComponent implements OnInit, AfterViewInit {
  numberOfNotification: string = '';
  isScrolled: boolean = false;
  isUserLoggedIn: boolean = Boolean(
    localStorage.getItem('token') && localStorage.getItem('isEmailVerified')
  );
  opened = false;
  email: string = localStorage.getItem('email') || '';

  constructor(
    private userauth: AuthService,
    private dialog: MatDialog,
    private database: DatabaseService,
    private ngZone: NgZone
  ) {}

  get hasUnread(): boolean {
    return Boolean(this.numberOfNotification && this.numberOfNotification !== '0');
  }

  get userInitial(): string {
    if (!this.email || this.email === 'undefined' || this.email === 'null') {
      return 'P';
    }
    return this.email.charAt(0).toUpperCase();
  }

  get displayName(): string {
    if (!this.email || this.email === 'undefined' || this.email === 'null') {
      return 'Account';
    }
    const local = this.email.split('@')[0] || '';
    const clean = local.split(/[._+-]/)[0] || local;
    const formatted = clean
      ? clean.charAt(0).toUpperCase() + clean.slice(1)
      : 'Account';
    return formatted.length > 14 ? formatted.slice(0, 13) + '…' : formatted;
  }

  @HostListener('window:scroll')
  onWindowScroll() {
    this.isScrolled = window.scrollY > 10;
  }

  ngAfterViewInit(): void {}

  ngOnInit(): void {
    this.database.fetchInterestedUsers();
    localStorage.setItem('notificationsSeen', 'false');
    this.database.getEmail();
    this.database.currentUserEmail.subscribe((value) => {
      this.ngZone.run(() => {
        const cleaned = value && value !== 'undefined' && value !== 'null' ? String(value) : '';
        if (cleaned) {
          this.email = cleaned;
          localStorage.setItem('email', cleaned);
        } else if (!this.email) {
          const fallback = this.userauth.getEmail();
          if (fallback) {
            this.email = fallback;
            localStorage.setItem('email', fallback);
          }
        }
      });
    });
    this.database.notificationsChangeSubject.subscribe((value) => {
      this.ngZone.run(() => {
        this.numberOfNotification = value ? String(value) : '';
      });
    });
    this.userauth.isLogged.subscribe((isLogged) => {
      this.ngZone.run(() => {
        this.isUserLoggedIn = Boolean(isLogged);
        if (this.isUserLoggedIn) {
          const current = this.userauth.getEmail() || localStorage.getItem('email') || '';
          if (current) {
            this.email = current;
            localStorage.setItem('email', current);
          }
          this.database.getEmail();
          this.database.fetchInterestedUsers();
        }
      });
    });
  }

  openNotificationsDialog() {
    this.numberOfNotification = '';
    const dialogRef = this.dialog.open(NotificationComponent, {
      maxWidth: '520px',
      width: 'calc(100vw - 28px)',
      panelClass: 'lp-notif-dialog',
    });
    dialogRef.afterClosed().subscribe(() => {
      this.database.seenNotificationsCount.next(
        Number(localStorage.getItem('prevNotificationCount'))
      );
    });
  }

  toggleSideNav() {
    this.opened = !this.opened;
  }

  logout() {
    localStorage.clear();
    localStorage.removeItem('uid');
    localStorage.removeItem('prevNotificationCount');
    this.userauth.logout();
  }
}
