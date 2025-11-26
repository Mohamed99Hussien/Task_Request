
import { Request } from 'src/app/Requests/models/request.model';
import { Component } from '@angular/core';
import { RequestService } from 'src/app/services/request.service';

@Component({
  selector: 'app-request-actions',
  templateUrl: './request-actions.component.html',
  styleUrls: ['./request-actions.component.css']
})
export class RequestActionsComponent {
  normalButtons = ['موافق', 'رفض', 'رجوع']; 
  editButtons = ['حفظ', 'إلغاء'];
  selectedRequest: Request | null = null;
  showEditButton = false;
  isEditMode = false;

  constructor(private requestService: RequestService) {}

  ngOnInit() {
    
    this.requestService.getSelectedRequest().subscribe(req => {
      this.selectedRequest = req;
      this.showEditButton = !!req;
    });

    this.requestService.action$.subscribe(action => {
      if (action === 'تعديل') {
        this.isEditMode = true;
      } else if (action === 'إلغاء' || action === 'حفظ') {
        this.isEditMode = false;
      }
    });
  }

  onButtonClick(action: string) {
    if (action === 'رجوع') {
      this.requestService.selectRequest(null);
      return;
    }

    if (action === 'موافق' || action === 'رفض') {
      this.requestService.setAction(action);
      return;
    }

    this.requestService.setAction(action);
  }

  onEditClick() {
    if (this.selectedRequest) {
      this.requestService.setAction('تعديل');
      this.isEditMode = true;
    }
  }

  onEditAction(action: string) {
    this.requestService.setAction(action);
    if (action === 'إلغاء') {
      this.isEditMode = false;
    }
  }
}