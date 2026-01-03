import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface MenuItem {
    _id?: string;
    title: string;
    description: string;
    price: number;
    currency: string;
    imageUrl: string;
}

@Injectable({
    providedIn: 'root'
})
export class MenuService {
    private apiUrl = 'https://yumblock-menu-server.vercel.app/api/menu';

    constructor(private http: HttpClient) { }

    getMenuItems(): Observable<MenuItem[]> {
        return this.http.get<MenuItem[]>(this.apiUrl);
    }

    createMenuItem(item: MenuItem): Observable<MenuItem> {
        return this.http.post<MenuItem>(this.apiUrl, item);
    }
}
