import { Component, OnInit } from '@angular/core';
import { DatabaseService } from 'src/app/shared/database.service';

@Component({
  selector: 'app-notification',
  templateUrl: './notification.component.html',
  styleUrls: ['./notification.component.scss'],
})
export class NotificationComponent implements OnInit {
  allNotifications: any[] = [];
  noNotification: boolean = true;
  panelOpenState = false;
  activeTab: 'all' | 'requests' = 'all';

  constructor(private database: DatabaseService) {}

  ngOnInit(): void {
    this.database.allNotificationsSubject.subscribe((value) => {
      this.allNotifications = Array.isArray(value) ? value : [];
      this.noNotification = this.allNotifications.length < 1;
    });
  }
}
