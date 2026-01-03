import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
    providedIn: 'root'
})
export class AiService {
    private apiUrl = 'https://yumblock-menu-server.vercel.app/api/ai';

    constructor(private http: HttpClient) { }

    processText(text: string): Observable<any> {
        return this.http.post<any>(`${this.apiUrl}/process-text`, { text });
    }

    generateImage(description: string): Observable<any> {
        return this.http.post<any>(`${this.apiUrl}/generate-image`, { description });
    }
}
