
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, map, catchError, of, Observable } from 'rxjs';
import { Request } from '../Requests/models/request.model';

@Injectable({
  providedIn: 'root'
})
export class RequestService {
  private firebaseUrl = 'https://requests-a5aab-default-rtdb.firebaseio.com/requests';
  private requests: Request[] = [];

  private requestsSubject = new BehaviorSubject<Request[]>(this.requests);
  requests$ = this.requestsSubject.asObservable();

  private selectedRequest = new BehaviorSubject<Request | null>(null);
  selectedRequest$ = this.selectedRequest.asObservable();

  private actionSubject = new BehaviorSubject<string | null>(null);
  action$ = this.actionSubject.asObservable();

  constructor(private http: HttpClient) {}

  selectRequest(request: Request | null) {
    this.selectedRequest.next(request);
  }

  getSelectedRequest(): Observable<Request | null> {
    return this.selectedRequest.asObservable();
  }

  setAction(action: string) {
    this.actionSubject.next(action);
  }

  refreshRequests(): void {
    this.http.get(`${this.firebaseUrl}.json`).subscribe((data: any) => {
      if (data) {
        this.requests = Object.keys(data).map(key => ({
          id: key,
          ...data[key]
        }));
        this.requestsSubject.next(this.requests);
      } else {
        this.requests = [];
        this.requestsSubject.next([]);
      }
    });
  }

  getRequestById(id: string): Observable<Request | null> {
    return this.http.get<Request | null>(`${this.firebaseUrl}/${id}.json`).pipe(
      map(response => (response ? { id, ...response } : null)),
      catchError(error => {
        console.error(' خطأ أثناء جلب الطلب:', error);
        return of(null);
      })
    );
  }

  private getNextRequestNumber(): Observable<number> {
    return new Observable<number>(observer => {
      this.http.get(`${this.firebaseUrl}.json`).subscribe((data: any) => {
        if (data) {
          const keys = Object.keys(data);
          const numbers = keys
            .map(key => {
              const match = key.match(/request(\d+)/);
              return match ? parseInt(match[1]) : 0;
            })
            .filter(num => !isNaN(num));
          
          const maxNumber = numbers.length > 0 ? Math.max(...numbers) : 0;
          observer.next(maxNumber + 1);
        } else {
          observer.next(1); 
        }
        observer.complete();
      });
    });
  }

  saveRequestToFirebase(name: string, description: string, action: string): void {
    if (!name.trim() || !description.trim()) {
      alert('من فضلك أدخل الاسم والوصف أولاً');
      return;
    }

    this.getNextRequestNumber().subscribe(nextNumber => {
      const requestId = `request${nextNumber}`;
      const url = `${this.firebaseUrl}/${requestId}.json`;

      const newRequest: Request = {
        name: name,
        description: description,
        createdDate: new Date().toISOString().split('T')[0],
        action: action
      };

      this.http.put(url, newRequest).subscribe({
        next: (res) => {
          console.log(`طلب جديد تم حفظه بنجاح:`, res);
          alert(`تم ${action} الطلب بنجاح`);
          this.refreshRequests();
        },
        error: (err) => {
          console.error('حدث خطأ أثناء الحفظ:', err);
          alert('حدث خطأ أثناء الحفظ في Firebase');
        }
      });
    });
  }

  updateRequest(id: string, updatedData: Partial<Request>): Observable<any> {
    const url = `${this.firebaseUrl}/${id}.json`;
    return this.http.patch(url, updatedData).pipe(
      catchError(err => {
        console.error(' خطأ أثناء تعديل الطلب:', err);
        return of({ error: true, message: 'فشل في تعديل الطلب' });
      })
    );
  }
}