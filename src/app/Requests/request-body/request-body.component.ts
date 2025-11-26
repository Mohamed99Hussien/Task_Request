import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { RequestService } from 'src/app/services/request.service';
import { Request } from '../models/request.model';

@Component({
  selector: 'app-request-body',
  templateUrl: './request-body.component.html',
  styleUrls: ['./request-body.component.css']
})
export class RequestBodyComponent implements OnInit {
  requestForm: FormGroup;
  isReadonly = false;
  selectedRequestId: string | null = null;
  isEditMode = false;
  originalRequestData: Request | null = null;

  constructor(private fb: FormBuilder, private requestService: RequestService) {
    this.requestForm = this.fb.group({
      name: ['', Validators.required],
      description: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.requestService.selectedRequest$.subscribe((request: Request | null) => {
      if (request) {
        this.requestForm.patchValue({
          name: request.name,
          description: request.description
        });
        this.selectedRequestId = request.id || null;
        this.isReadonly = true;
        this.isEditMode = false;
        this.originalRequestData = request; 
      } else {
        this.clearForm();
      }
    });

    this.requestService.action$.subscribe(action => {
      if (!action) return;

      switch (action) {
        case 'تعديل':
          this.enableEditMode();
          break;
        case 'حفظ':
          this.onSave('موافق');
          break;
        case 'إلغاء':
          this.cancelEdit();
          break;
        case 'موافق':
        case 'رفض':
          this.onSave(action);
          break;
        case 'رجوع':
          this.cancelEdit();
          break;
      }
    });
  }

  private enableEditMode(): void {
    if (this.selectedRequestId) {
      this.isReadonly = false;
      this.isEditMode = true;
    }
  }

  private onSave(action: string): void {
    const { name, description } = this.requestForm.value;

    if (!name.trim() || !description.trim()) {
      alert('من فضلك أدخل الاسم والوصف قبل الحفظ ');
      return;
    }

    if (this.selectedRequestId) {
      this.requestService.updateRequest(this.selectedRequestId, {
        name,
        description,
        action,
        createdDate: new Date().toISOString().split('T')[0]
      }).subscribe({
        next: () => {
          alert(`تم ${action} الطلب بنجاح`);
          this.resetToNewState();
          this.requestService.refreshRequests();
        },
        error: () => alert('حدث خطأ أثناء حفظ الطلب')
      });
    } else {
      this.requestService.saveRequestToFirebase(name, description, action);
      this.resetToNewState();
    }
  }

  private cancelEdit(): void {
    if (this.selectedRequestId && this.originalRequestData) {
      this.requestForm.patchValue({
        name: this.originalRequestData.name,
        description: this.originalRequestData.description
      });
      this.isReadonly = true;
      this.isEditMode = false;
    } else {
      this.resetToNewState();
    }
  }

  private resetToNewState(): void {
    this.requestForm.reset();
    this.selectedRequestId = null;
    this.isReadonly = false;
    this.isEditMode = false;
    this.originalRequestData = null;
    this.requestService.selectRequest(null);
  }

  private clearForm(): void {
    this.requestForm.reset();
    this.selectedRequestId = null;
    this.isReadonly = false;
    this.isEditMode = false;
    this.originalRequestData = null;
  }
}