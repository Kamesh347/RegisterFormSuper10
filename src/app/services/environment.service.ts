import { Injectable } from '@angular/core';
import { environment } from '../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class EnvironmentService {
  
  public domailUrl: string = environment.domain ;
  public apiUrl: string = environment.apiUrl ;

  constructor() {}

  getDomainUrl(): string {
    return this.domailUrl;
  }
  getApiUrl(): string {
    return this.apiUrl;
  }
}
