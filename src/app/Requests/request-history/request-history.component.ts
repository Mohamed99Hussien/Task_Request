import { Component, OnInit } from '@angular/core';
import { RequestService } from 'src/app/services/request.service';
import { Request } from '../models/request.model';

@Component({
  selector: 'app-request-history',
  templateUrl: './request-history.component.html',
  styleUrls: ['./request-history.component.css']
})
export class RequestHistoryComponent implements OnInit {
  requests: Request[] = [];

  constructor(private requestService: RequestService) {}

  ngOnInit(): void {
    this.requestService.requests$.subscribe(requests => {
      this.requests = requests;
    });

    this.requestService.refreshRequests();
  }

  openRequestDetails(request: Request): void {
    this.requestService.selectRequest(request);
  }
}