import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class JamendoService {
  private http = inject(HttpClient);

  private BASE_URL = 'https://api.jamendo.com/v3.0';
  private CLIENT_ID = environment.jamendoClientId;

  searchTracks(query: string): Observable<any>{
    return this.http.get(`${this.BASE_URL}/tracks`,{
      params: {
        client_id: this.CLIENT_ID,
        format: 'json',
        limit: '20',
        search: query,
        audioformat: 'mp32',
        include: 'musicinfo'
      }
    })
  }

  getTracksByGenre(genre: string): Observable<any>{
    return this.http.get(`${this.BASE_URL}/tracks`,{
      params: {
        client_id: this.CLIENT_ID,
        format: 'json',
        limit: '50',
        tags: genre,
        audioformat: 'mp32',
        orderBy: 'popularity_total'
      }
    })
  }
}
