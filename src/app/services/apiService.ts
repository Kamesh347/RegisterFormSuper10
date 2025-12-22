import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { EnvironmentService } from './environment.service';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ApiService {
  private baseUrl!: string;
  constructor(private http: HttpClient, private envService: EnvironmentService) {
    this.baseUrl = this.envService.getApiUrl();
    this.baseUrl = this.baseUrl ? this.baseUrl.replace(/\/$/, '') : 'domain_api_url';
  }

  // GET
  // =========================
  get<T>(endpoint: string, params?: Record<string, any>): Observable<T> {
    return this.http.get<T>(`${this.baseUrl}/${endpoint}`, { params: this.buildParams(params) });
  }

  // =========================
  // POST
  // =========================
  post<T>(endpoint: string, body: any): Observable<T> {
    return this.http.post<T>(`${this.baseUrl}/${endpoint}`, body);
  }

  // =========================
  // PUT
  // =========================
  put<T>(endpoint: string, body: any): Observable<T> {
    return this.http.put<T>(`${this.baseUrl}/${endpoint}`, body);
  }

  // =========================
  // PATCH
  // =========================
  patch<T>(endpoint: string, body: any): Observable<T> {
    return this.http.patch<T>(`${this.baseUrl}/${endpoint}`, body);
  }

  // =========================
  // DELETE
  // =========================
  delete<T>(endpoint: string, params?: Record<string, any>): Observable<T> {
    return this.http.delete<T>(`${this.baseUrl}/${endpoint}`, { params: this.buildParams(params) });
  }

  // =========================
  // Helper: build query params
  // =========================
  private buildParams(params?: Record<string, any>): HttpParams {
    let httpParams = new HttpParams();

    if (params) {
      Object.keys(params).forEach((key) => {
        if (params[key] !== null && params[key] !== undefined) {
          httpParams = httpParams.set(key, params[key]);
        }
      });
    }

    return httpParams;
  }

  // =========================
  // GET (BLOB - File Download)
  // =========================
  getBlob(endpoint: string, params?: Record<string, any>): Observable<Blob> {
    return this.http.get(`${this.baseUrl}/${endpoint}`, {
      params: this.buildParams(params),
      responseType: 'blob',
    });
  }
}
